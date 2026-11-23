import type { CreateWinnerInput } from './winners.ts';

export interface SupabaseRestConfig {
  url: string;
  key: string;
  keyRole: 'service_role' | 'anon';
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

  const serviceRoleKey = cleanEnvValue(process.env.SUPABASE_SERVICE_ROLE_KEY);
  if (serviceRoleKey) {
    return { url, key: serviceRoleKey, keyRole: 'service_role' };
  }

  const anonKey = cleanEnvValue(process.env.SUPABASE_ANON_KEY);
  if (anonKey) {
    return { url, key: anonKey, keyRole: 'anon' };
  }

  return null;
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

  const serviceRoleKey = cleanEnvValue(process.env.SUPABASE_SERVICE_ROLE_KEY);
  const anonKey = cleanEnvValue(process.env.SUPABASE_ANON_KEY);
  if (!serviceRoleKey && !anonKey) {
    return 'SUPABASE_URL is configured, but neither SUPABASE_SERVICE_ROLE_KEY nor SUPABASE_ANON_KEY is set.';
  }

  return null;
}

function mapSupabaseRestError(status: number, bodyText: string): string {
  let code = '';
  let message = bodyText;
  try {
    const parsed = JSON.parse(bodyText) as { code?: string; message?: string };
    code = parsed.code || '';
    message = parsed.message || bodyText;
  } catch {
    // Plain text response
  }

  if (status === 401 || status === 403 || message.toLowerCase().includes('invalid api key')) {
    return 'Invalid Supabase API key. Please check SUPABASE_SERVICE_ROLE_KEY or SUPABASE_ANON_KEY.';
  }
  if (code === '42501' || message.toLowerCase().includes('row-level security')) {
    return 'Supabase RLS blocked saving to "winners". Use SUPABASE_SERVICE_ROLE_KEY on the server, or add an INSERT RLS policy for anon on public.winners.';
  }
  if (
    code === '42P01' ||
    code === 'PGRST205' ||
    message.includes('winners') && message.toLowerCase().includes('not')
  ) {
    return 'The "winners" table was not found in Supabase. Please run the CREATE TABLE SQL in Supabase SQL Editor.';
  }

  return 'Unable to save winner claim to Supabase right now. Please try again.';
}

function buildSupabaseHeaders(
  config: SupabaseRestConfig,
  extraHeaders: Record<string, string> = {}
): Record<string, string> {
  const headers: Record<string, string> = {
    apikey: config.key,
    ...extraHeaders,
  };

  // Legacy anon/service_role keys are JWTs (3 dot-separated segments) and use Bearer auth;
  // newer sb_secret_/sb_publishable_ keys use the apikey header only.
  if (config.key.split('.').length === 3) {
    headers.Authorization = `Bearer ${config.key}`;
  }

  return headers;
}

export async function insertWinnerViaSupabaseRest(
  config: SupabaseRestConfig,
  input: CreateWinnerInput
): Promise<{ id: number | null }> {
  const prefer =
    config.keyRole === 'service_role' ? 'return=representation' : 'return=minimal';

  const response = await fetch(`${config.url}/rest/v1/winners`, {
    method: 'POST',
    headers: buildSupabaseHeaders(config, {
      'Content-Type': 'application/json',
      Prefer: prefer,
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

  const text = await response.text();
  if (!response.ok) {
    console.error('Supabase REST insert failed:', response.status, text);
    throw new Error(mapSupabaseRestError(response.status, text));
  }

  if (config.keyRole === 'service_role' && text) {
    try {
      const rows = JSON.parse(text) as Array<{ id?: number }>;
      return { id: rows[0]?.id ?? null };
    } catch {
      return { id: null };
    }
  }

  return { id: null };
}

export async function markWinnerNotificationSentViaSupabaseRest(
  config: SupabaseRestConfig,
  winnerId: number
): Promise<void> {
  if (config.keyRole !== 'service_role') return;

  const response = await fetch(
    `${config.url}/rest/v1/winners?id=eq.${encodeURIComponent(String(winnerId))}`,
    {
      method: 'PATCH',
      headers: buildSupabaseHeaders(config, {
        'Content-Type': 'application/json',
      }),
      body: JSON.stringify({ notification_sent: true }),
    }
  );

  if (!response.ok) {
    const text = await response.text();
    console.error('Supabase REST update notification_sent failed:', response.status, text);
  }
}

export async function listWinnersViaSupabaseRest(config: SupabaseRestConfig) {
  if (config.keyRole !== 'service_role') {
    throw new Error(
      'Reading recorded winners requires SUPABASE_SERVICE_ROLE_KEY (when RLS is enabled).'
    );
  }

  const response = await fetch(
    `${config.url}/rest/v1/winners?select=*&order=created_at.desc`,
    {
      method: 'GET',
      headers: buildSupabaseHeaders(config),
    }
  );

  const text = await response.text();
  if (!response.ok) {
    console.error('Supabase REST list winners failed:', response.status, text);
    throw new Error(mapSupabaseRestError(response.status, text));
  }

  const rows = JSON.parse(text) as Array<{
    id: number;
    user_id: number | null;
    email: string;
    category_key: string;
    week_number: number;
    week_label: string;
    score: number;
    total_questions: number;
    notification_sent: boolean;
    created_at: string;
  }>;

  return rows.map((row) => ({
    id: row.id,
    userId: row.user_id,
    email: row.email,
    categoryKey: row.category_key,
    weekNumber: row.week_number,
    weekLabel: row.week_label,
    score: row.score,
    totalQuestions: row.total_questions,
    notificationSent: row.notification_sent,
    createdAt: row.created_at,
  }));
}

export async function probeSupabaseRestHealth(config: SupabaseRestConfig): Promise<{
  connected: boolean;
  winnersTableExists: boolean;
  errorHint: string | null;
}> {
  try {
    const response = await fetch(
      `${config.url}/rest/v1/winners?select=id&limit=1`,
      {
        method: 'GET',
        headers: buildSupabaseHeaders(config),
      }
    );

    const text = await response.text();
    if (response.ok) {
      return { connected: true, winnersTableExists: true, errorHint: null };
    }

    const hint = mapSupabaseRestError(response.status, text);
    const missingTable = hint.includes('was not found');
    return {
      connected: response.status !== 401 && response.status !== 403,
      winnersTableExists: !missingTable,
      errorHint: hint,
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
