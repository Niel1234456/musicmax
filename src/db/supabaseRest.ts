import type { CreateWinnerInput } from './winners.ts';

export interface SupabaseRestConfig {
  url: string;
  anonKey: string;
}

function cleanEnvValue(value: string | undefined): string {
  return (value?.trim() || '').replace(/^["']|["']$/g, '').trim();
}

export function getSupabaseRestUrl(): string {
  const explicitUrl = cleanEnvValue(process.env.SUPABASE_URL);
  if (explicitUrl) {
    return explicitUrl.replace(/\/+$/, '');
  }

  const databaseUrl = cleanEnvValue(process.env.DATABASE_URL);
  if (/^https:\/\/[a-z0-9-]+\.supabase\.co/i.test(databaseUrl)) {
    return databaseUrl.replace(/\/+$/, '');
  }

  return '';
}

export function getSupabaseRestConfig(): SupabaseRestConfig | null {
  const url = getSupabaseRestUrl();
  if (!url) return null;

  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:') return null;
  } catch {
    return null;
  }

  const anonKey = cleanEnvValue(process.env.SUPABASE_ANON_KEY);
  if (!anonKey) return null;

  return { url, anonKey };
}

export function getSupabaseRestConfigIssue(): string | null {
  const url = getSupabaseRestUrl();
  if (!url) return null;

  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:') {
      return 'SUPABASE_URL must start with https://.';
    }
  } catch {
    return 'SUPABASE_URL is not a valid URL.';
  }

  const anonKey = cleanEnvValue(process.env.SUPABASE_ANON_KEY);
  if (!anonKey) {
    return 'SUPABASE_URL is configured, but SUPABASE_ANON_KEY is missing.';
  }

  return null;
}

function buildSupabaseHeaders(
  config: SupabaseRestConfig,
  extraHeaders: Record<string, string> = {}
): Record<string, string> {
  const headers: Record<string, string> = {
    apikey: config.anonKey,
    ...extraHeaders,
  };

  // Legacy anon keys are JWTs (3 dot-separated segments) and use Bearer auth;
  // newer sb_publishable_ keys use the apikey header only.
  if (config.anonKey.split('.').length === 3) {
    headers.Authorization = `Bearer ${config.anonKey}`;
  }

  return headers;
}

function mapSupabaseRestError(status: number, bodyText: string): string {
  let code = '';
  let message = bodyText;
  let hint = '';
  try {
    const parsed = JSON.parse(bodyText) as {
      code?: string;
      message?: string;
      hint?: string;
    };
    code = parsed.code || '';
    message = parsed.message || bodyText;
    hint = parsed.hint || '';
  } catch {
    // Plain text response
  }

  const lowerMsg = message.toLowerCase();

  if (code === '42501' && lowerMsg.includes('row-level security')) {
    return 'Supabase RLS blocked saving to "winners". Run the INSERT RLS policy for anon on public.winners in Supabase SQL Editor.';
  }

  if (code === '42501' || lowerMsg.includes('permission denied')) {
    return 'Supabase permission denied on "winners". Run GRANT INSERT ON TABLE public.winners TO anon; and sequence grants in Supabase SQL Editor.';
  }

  if (
    code === '42P01' ||
    code === 'PGRST205' ||
    (lowerMsg.includes('winners') && lowerMsg.includes('not'))
  ) {
    return 'The "winners" table was not found in Supabase. Please run the CREATE TABLE SQL in Supabase SQL Editor.';
  }

  if (code === 'PGRST301' || lowerMsg.includes('jwt')) {
    return `Supabase rejected SUPABASE_ANON_KEY (${code || status}: ${message}).`;
  }

  if (
    status === 401 ||
    status === 403 ||
    lowerMsg.includes('invalid api key')
  ) {
    const detail = [code, message, hint].filter(Boolean).join(' - ');
    return detail
      ? `Supabase rejected SUPABASE_ANON_KEY (${status}: ${detail}).`
      : `Invalid SUPABASE_ANON_KEY (HTTP ${status}). Verify SUPABASE_URL and SUPABASE_ANON_KEY in Vercel.`;
  }

  return 'Unable to save winner claim to Supabase right now. Please try again.';
}

export async function insertWinnerViaSupabaseRest(
  config: SupabaseRestConfig,
  input: CreateWinnerInput
): Promise<{ id: number | null }> {
  const fullPayload = {
    user_id: input.userId ?? null,
    full_name: input.fullName,
    email: input.email,
    contact_number: input.contactNumber,
    privacy_consent: input.privacyConsent,
    category_key: input.categoryKey,
    week_number: input.weekNumber,
    week_label: input.weekLabel,
    score: input.score,
    total_questions: input.totalQuestions,
    notification_sent: false,
  };

  const response = await fetch(`${config.url}/rest/v1/winners`, {
    method: 'POST',
    headers: buildSupabaseHeaders(config, {
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    }),
    body: JSON.stringify(fullPayload),
  });

  const text = await response.text();
  if (!response.ok) {
    // If Supabase winners table doesn't yet have the new optional columns, retry with base columns
    if (
      text.includes('PGRST204') ||
      text.includes('42703') ||
      text.includes('full_name') ||
      text.includes('contact_number') ||
      text.includes('privacy_consent')
    ) {
      console.warn(
        'Supabase winners table is missing full_name/contact_number/privacy_consent columns; retrying base insert.'
      );
      const fallbackResponse = await fetch(`${config.url}/rest/v1/winners`, {
        method: 'POST',
        headers: buildSupabaseHeaders(config, {
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        }),
        body: JSON.stringify({
          user_id: input.userId ?? null,
          email: input.email,
          category_key: input.categoryKey,
          week_number: input.weekNumber,
          week_label: input.weekLabel,
          score: input.score,
          total_questions: input.totalQuestions,
          notification_sent: false,
        }),
      });
      const fallbackText = await fallbackResponse.text();
      if (fallbackResponse.ok) {
        return { id: null };
      }
      console.error('Supabase REST fallback insert failed:', fallbackResponse.status, fallbackText);
      throw new Error(mapSupabaseRestError(fallbackResponse.status, fallbackText));
    }

    console.error('Supabase REST insert failed:', response.status, text);
    throw new Error(mapSupabaseRestError(response.status, text));
  }

  return { id: null };
}

export async function probeSupabaseRestHealth(config: SupabaseRestConfig): Promise<{
  connected: boolean;
  winnersTableExists: boolean;
  errorHint: string | null;
}> {
  try {
    const response = await fetch(`${config.url}/rest/v1/`, {
      method: 'GET',
      headers: buildSupabaseHeaders(config, {
        Accept: 'application/openapi+json',
      }),
    });

    const text = await response.text();
    if (!response.ok) {
      return {
        connected: false,
        winnersTableExists: false,
        errorHint: mapSupabaseRestError(response.status, text),
      };
    }

    let winnersExposed = false;
    try {
      const spec = JSON.parse(text) as { paths?: Record<string, unknown> };
      winnersExposed = Boolean(spec.paths && spec.paths['/winners']);
    } catch {
      winnersExposed = false;
    }

    return {
      connected: true,
      winnersTableExists: winnersExposed,
      errorHint: winnersExposed
        ? null
        : 'Connected to Supabase, but anon INSERT permission on public.winners is not granted yet. Run the GRANT + RLS policy SQL in Supabase SQL Editor.',
    };
  } catch (err) {
    console.error('Supabase REST health probe failed:', err);
    return {
      connected: false,
      winnersTableExists: false,
      errorHint: 'Unable to reach Supabase HTTPS URL from server.',
    };
  }
}

export interface PageVisitStatRow {
  pageKey: string;
  pageLabel: string;
  visitCount: number;
  uniqueVisitors?: number;
  lastVisitedAt: string | null;
}

export interface DailyTrafficPoint {
  date: string;
  uniqueVisitors: number;
  totalVisits: number;
  pageViews: number;
}

export interface AdminAnalyticsSummary {
  uniqueVisitors: number;
  totalVisits: number;
  totalPageViews: number;
  recentVisitors24h: number;
  mostVisitedPage: PageVisitStatRow | null;
  pages: PageVisitStatRow[];
  dailySeries?: DailyTrafficPoint[];
  dateFilterSupported?: boolean;
}

function mapSupabaseRpcError(status: number, bodyText: string, functionName: string): string {
  let code = '';
  let message = bodyText;
  try {
    const parsed = JSON.parse(bodyText) as { code?: string; message?: string };
    code = parsed.code || '';
    message = parsed.message || bodyText;
  } catch {
    // Plain text response
  }

  const lowerMsg = message.toLowerCase();

  if (
    code === 'PGRST202' ||
    code === '42883' ||
    (lowerMsg.includes(functionName.toLowerCase()) && lowerMsg.includes('not'))
  ) {
    return `Supabase function "${functionName}" was not found. Please run the Admin & Visitor Analytics SQL query in Supabase SQL Editor.`;
  }

  if (code === '42P01' || code === 'PGRST205') {
    return 'Admin or analytics tables were not found in Supabase. Please run the SQL query in Supabase SQL Editor.';
  }

  if (code === '42501' || lowerMsg.includes('permission denied')) {
    return `Supabase permission denied for "${functionName}". Make sure GRANT EXECUTE ON FUNCTION public.${functionName} TO anon; is included in your SQL.`;
  }

  if (status === 401 || status === 403 || lowerMsg.includes('invalid api key')) {
    return `Supabase rejected SUPABASE_ANON_KEY (${code || status}). Verify your Supabase keys.`;
  }

  return message || `Supabase RPC "${functionName}" failed (HTTP ${status}).`;
}

export async function recordSiteVisitViaSupabaseRest(
  config: SupabaseRestConfig,
  input: {
    visitorId: string;
    pageKey: string;
    pageLabel: string;
    countVisitor: boolean;
  }
): Promise<void> {
  const response = await fetch(`${config.url}/rest/v1/rpc/record_site_visit`, {
    method: 'POST',
    headers: buildSupabaseHeaders(config, {
      'Content-Type': 'application/json',
    }),
    body: JSON.stringify({
      p_visitor_id: input.visitorId,
      p_page_key: input.pageKey,
      p_page_label: input.pageLabel,
      p_count_visitor: input.countVisitor,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    console.error('Supabase record_site_visit failed:', response.status, text);
    throw new Error(mapSupabaseRpcError(response.status, text, 'record_site_visit'));
  }

  // Also record timestamped event row in visit_events (if table exists) for date-filtered insights
  try {
    const eventResponse = await fetch(`${config.url}/rest/v1/visit_events`, {
      method: 'POST',
      headers: buildSupabaseHeaders(config, {
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      }),
      body: JSON.stringify({
        visitor_id: input.visitorId,
        page_key: input.pageKey,
        page_label: input.pageLabel,
        is_site_visit: input.countVisitor,
      }),
    });

    if (!eventResponse.ok) {
      const eventText = await eventResponse.text();
      const missingOrRestricted =
        eventText.includes('PGRST205') ||
        eventText.includes('42P01') ||
        eventText.includes('42501');
      if (!missingOrRestricted) {
        console.warn('Supabase visit_events insert skipped:', eventResponse.status, eventText);
      }
    }
  } catch (err) {
    console.warn('Supabase visit_events insert error:', err);
  }
}

export async function verifyAdminLoginViaSupabaseRest(
  config: SupabaseRestConfig,
  email: string,
  password: string
): Promise<{ valid: boolean; email?: string }> {
  const response = await fetch(`${config.url}/rest/v1/rpc/verify_admin_login`, {
    method: 'POST',
    headers: buildSupabaseHeaders(config, {
      'Content-Type': 'application/json',
    }),
    body: JSON.stringify({
      p_email: email,
      p_password: password,
    }),
  });

  const text = await response.text();
  if (!response.ok) {
    console.error('Supabase verify_admin_login failed:', response.status, text);
    throw new Error(mapSupabaseRpcError(response.status, text, 'verify_admin_login'));
  }

  try {
    const raw = JSON.parse(text) as unknown;
    const candidate = Array.isArray(raw) ? raw[0] : raw;
    const unwrapped =
      candidate &&
      typeof candidate === 'object' &&
      'verify_admin_login' in candidate
        ? (candidate as { verify_admin_login?: unknown }).verify_admin_login
        : candidate;

    const data = unwrapped as { valid?: boolean; email?: string } | null;
    if (data && data.valid === true && typeof data.email === 'string') {
      return { valid: true, email: data.email };
    }
    return { valid: false };
  } catch (err) {
    console.error('Supabase verify_admin_login returned unparseable JSON:', err);
    return { valid: false };
  }
}

export async function fetchAdminAnalyticsViaSupabaseRest(
  config: SupabaseRestConfig,
  adminEmail: string
): Promise<AdminAnalyticsSummary> {
  const response = await fetch(`${config.url}/rest/v1/rpc/get_admin_analytics`, {
    method: 'POST',
    headers: buildSupabaseHeaders(config, {
      'Content-Type': 'application/json',
    }),
    body: JSON.stringify({
      p_email: adminEmail,
    }),
  });

  const text = await response.text();
  if (!response.ok) {
    console.error('Supabase get_admin_analytics failed:', response.status, text);
    throw new Error(mapSupabaseRpcError(response.status, text, 'get_admin_analytics'));
  }

  const parsed = JSON.parse(text) as {
    uniqueVisitors?: number;
    totalVisits?: number;
    totalPageViews?: number;
    recentVisitors24h?: number;
    mostVisitedPage?: PageVisitStatRow | null;
    pages?: PageVisitStatRow[];
  } | null;

  return {
    uniqueVisitors: Number(parsed?.uniqueVisitors ?? 0),
    totalVisits: Number(parsed?.totalVisits ?? 0),
    totalPageViews: Number(parsed?.totalPageViews ?? 0),
    recentVisitors24h: Number(parsed?.recentVisitors24h ?? 0),
    mostVisitedPage: parsed?.mostVisitedPage ?? null,
    pages: Array.isArray(parsed?.pages) ? parsed.pages : [],
  };
}

export async function fetchAdminAnalyticsByDateViaSupabaseRest(
  config: SupabaseRestConfig,
  input: {
    adminEmail: string;
    startAtIso: string | null;
    endAtIso: string | null;
    tzOffsetMinutes: number;
  }
): Promise<{ supported: boolean; summary: AdminAnalyticsSummary | null }> {
  const response = await fetch(
    `${config.url}/rest/v1/rpc/get_admin_analytics_by_date`,
    {
      method: 'POST',
      headers: buildSupabaseHeaders(config, {
        'Content-Type': 'application/json',
      }),
      body: JSON.stringify({
        p_email: input.adminEmail,
        p_start_at: input.startAtIso,
        p_end_at: input.endAtIso,
        p_tz_offset_minutes: input.tzOffsetMinutes,
      }),
    }
  );

  const text = await response.text();
  if (!response.ok) {
    if (
      text.includes('PGRST202') ||
      text.includes('42883') ||
      text.includes('PGRST205') ||
      text.includes('42P01') ||
      text.toLowerCase().includes('get_admin_analytics_by_date')
    ) {
      return { supported: false, summary: null };
    }
    console.error(
      'Supabase get_admin_analytics_by_date failed:',
      response.status,
      text
    );
    throw new Error(
      mapSupabaseRpcError(response.status, text, 'get_admin_analytics_by_date')
    );
  }

  const parsed = JSON.parse(text) as {
    uniqueVisitors?: number;
    totalVisits?: number;
    totalPageViews?: number;
    recentVisitors24h?: number;
    pages?: PageVisitStatRow[];
    dailySeries?: DailyTrafficPoint[];
  } | null;

  const pages: PageVisitStatRow[] = Array.isArray(parsed?.pages)
    ? parsed.pages.map((p) => ({
        pageKey: String(p.pageKey || ''),
        pageLabel: String(p.pageLabel || ''),
        visitCount: Number(p.visitCount ?? 0),
        uniqueVisitors:
          p.uniqueVisitors !== undefined ? Number(p.uniqueVisitors) : undefined,
        lastVisitedAt: p.lastVisitedAt ?? null,
      }))
    : [];

  const dailySeries: DailyTrafficPoint[] = Array.isArray(parsed?.dailySeries)
    ? parsed.dailySeries.map((d) => ({
        date: String(d.date || ''),
        uniqueVisitors: Number(d.uniqueVisitors ?? 0),
        totalVisits: Number(d.totalVisits ?? 0),
        pageViews: Number(d.pageViews ?? 0),
      }))
    : [];

  return {
    supported: true,
    summary: {
      uniqueVisitors: Number(parsed?.uniqueVisitors ?? 0),
      totalVisits: Number(parsed?.totalVisits ?? 0),
      totalPageViews: Number(parsed?.totalPageViews ?? 0),
      recentVisitors24h: Number(parsed?.recentVisitors24h ?? 0),
      mostVisitedPage: pages[0] ?? null,
      pages,
      dailySeries,
      dateFilterSupported: true,
    },
  };
}

