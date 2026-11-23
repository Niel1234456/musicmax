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
  const response = await fetch(`${config.url}/rest/v1/winners`, {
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

  const text = await response.text();
  if (!response.ok) {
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
