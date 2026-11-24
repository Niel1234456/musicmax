import crypto from 'crypto';
import {
  createPool,
  getDatabaseConfigIssue,
  getDatabaseMode,
  isDatabaseConfigured,
} from '../db/index.ts';
import {
  fetchAdminAnalyticsViaSupabaseRest,
  getSupabaseRestConfig,
  recordSiteVisitViaSupabaseRest,
  verifyAdminLoginViaSupabaseRest,
  type AdminAnalyticsSummary,
  type PageVisitStatRow,
} from '../db/supabaseRest.ts';

declare global {
  var _musicmaxAdminSessionKey: Buffer | undefined;
}

const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 10;

const loginAttemptMap = new Map<string, { count: number; resetAt: number }>();

const KNOWN_SITE_PAGES: Record<string, string> = {
  home: 'Home',
  'opm-encore': 'OPM Encore',
  'opm-map': 'OPM Map',
  'mini-games': 'Mini Games',
};

const VISITOR_ID_REGEX = /^[a-zA-Z0-9_-]{8,64}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface ServiceResponse {
  status: number;
  body: Record<string, unknown>;
}

interface AdminTokenPayload {
  email: string;
  exp: number;
  nonce: string;
}

function getSessionSigningKey(): Buffer {
  const configuredSecret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (configuredSecret) {
    return crypto.createHash('sha256').update(configuredSecret).digest();
  }

  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY?.trim();
  if (supabaseAnonKey) {
    return crypto
      .createHmac('sha256', supabaseAnonKey)
      .update('musicmax-admin-session-v1')
      .digest();
  }

  if (!global._musicmaxAdminSessionKey) {
    global._musicmaxAdminSessionKey = crypto.randomBytes(32);
  }
  return global._musicmaxAdminSessionKey;
}

function signAdminToken(email: string): { token: string; expiresAt: string } {
  const exp = Date.now() + SESSION_TTL_MS;
  const payload: AdminTokenPayload = {
    email,
    exp,
    nonce: crypto.randomBytes(8).toString('hex'),
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString(
    'base64url'
  );
  const signature = crypto
    .createHmac('sha256', getSessionSigningKey())
    .update(encodedPayload)
    .digest('base64url');

  return {
    token: `${encodedPayload}.${signature}`,
    expiresAt: new Date(exp).toISOString(),
  };
}

export function verifyAdminBearerToken(
  authHeader: string | undefined
): AdminTokenPayload | null {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0 || dotIdx >= token.length - 1) {
    return null;
  }

  const encodedPayload = token.slice(0, dotIdx);
  const providedSig = token.slice(dotIdx + 1);

  const expectedSig = crypto
    .createHmac('sha256', getSessionSigningKey())
    .update(encodedPayload)
    .digest('base64url');

  const providedBuf = Buffer.from(providedSig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (
    providedBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(providedBuf, expectedBuf)
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8')
    ) as Partial<AdminTokenPayload>;

    if (
      !parsed ||
      typeof parsed.email !== 'string' ||
      typeof parsed.exp !== 'number' ||
      parsed.exp <= Date.now()
    ) {
      return null;
    }

    return {
      email: parsed.email,
      exp: parsed.exp,
      nonce: typeof parsed.nonce === 'string' ? parsed.nonce : '',
    };
  } catch {
    return null;
  }
}

function isLoginRateLimited(rateKey: string): boolean {
  const now = Date.now();
  const existing = loginAttemptMap.get(rateKey);
  if (!existing || now > existing.resetAt) {
    return false;
  }
  return existing.count >= MAX_LOGIN_ATTEMPTS;
}

function recordFailedLoginAttempt(rateKey: string): void {
  const now = Date.now();
  const existing = loginAttemptMap.get(rateKey);
  if (!existing || now > existing.resetAt) {
    loginAttemptMap.set(rateKey, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
    return;
  }
  existing.count += 1;
}

function clearLoginAttempts(rateKey: string): void {
  loginAttemptMap.delete(rateKey);
}

function normalizeTrackedPage(rawKey: unknown): {
  pageKey: string;
  pageLabel: string;
} | null {
  if (typeof rawKey !== 'string') return null;
  const key = rawKey.trim().toLowerCase();
  if (KNOWN_SITE_PAGES[key]) {
    return { pageKey: key, pageLabel: KNOWN_SITE_PAGES[key] };
  }
  return null;
}

function isMissingRelationOrFunctionError(err: unknown): {
  missingTable: boolean;
  missingFunction: boolean;
  message: string;
} {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code || '')
      : '';
  const message =
    err instanceof Error ? err.message : typeof err === 'string' ? err : '';
  const lowerMsg = message.toLowerCase();

  return {
    missingTable:
      code === '42P01' ||
      code === 'PGRST205' ||
      lowerMsg.includes('does not exist') ||
      lowerMsg.includes('was not found'),
    missingFunction:
      code === '42883' ||
      code === 'PGRST202' ||
      (lowerMsg.includes('function') && lowerMsg.includes('not')),
    message,
  };
}

async function ensurePgVisitorTables(pool: ReturnType<typeof createPool>): Promise<void> {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS public.site_visitors (
      id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      visitor_id TEXT NOT NULL UNIQUE,
      visit_count INTEGER NOT NULL DEFAULT 1,
      first_visited_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      last_visited_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS public.page_visits (
      id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      page_key TEXT NOT NULL UNIQUE,
      page_label TEXT NOT NULL,
      visit_count BIGINT NOT NULL DEFAULT 0,
      last_visited_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
}

export async function processTrackVisit(
  payload: Record<string, unknown>
): Promise<ServiceResponse> {
  const rawVisitorId =
    typeof payload.visitorId === 'string' ? payload.visitorId.trim() : '';
  const pageInfo = normalizeTrackedPage(payload.pageKey);
  const countVisitor = Boolean(payload.countVisitor);

  if (!VISITOR_ID_REGEX.test(rawVisitorId) || !pageInfo) {
    return {
      status: 400,
      body: { error: 'Invalid visitor tracking payload.' },
    };
  }

  if (!isDatabaseConfigured()) {
    return {
      status: 202,
      body: {
        tracked: false,
        reason: getDatabaseConfigIssue() || 'Database not configured.',
      },
    };
  }

  const dbMode = getDatabaseMode();

  if (dbMode === 'supabase_rest') {
    const restConfig = getSupabaseRestConfig();
    if (!restConfig) {
      return {
        status: 503,
        body: { error: 'Supabase configuration is incomplete.' },
      };
    }

    try {
      await recordSiteVisitViaSupabaseRest(restConfig, {
        visitorId: rawVisitorId,
        pageKey: pageInfo.pageKey,
        pageLabel: pageInfo.pageLabel,
        countVisitor,
      });
      return {
        status: 200,
        body: { tracked: true, pageKey: pageInfo.pageKey },
      };
    } catch (err) {
      const info = isMissingRelationOrFunctionError(err);
      if (info.missingFunction || info.missingTable) {
        return {
          status: 202,
          body: {
            tracked: false,
            pendingSetup: true,
            reason: info.message,
          },
        };
      }
      throw err;
    }
  }

  const pool = createPool();
  const runInsert = async () => {
    if (countVisitor) {
      await pool.query(
        `INSERT INTO public.site_visitors (visitor_id, visit_count, first_visited_at, last_visited_at)
         VALUES ($1, 1, NOW(), NOW())
         ON CONFLICT (visitor_id) DO UPDATE
         SET visit_count = public.site_visitors.visit_count + 1,
             last_visited_at = NOW()`,
        [rawVisitorId]
      );
    }

    await pool.query(
      `INSERT INTO public.page_visits (page_key, page_label, visit_count, last_visited_at)
       VALUES ($1, $2, 1, NOW())
       ON CONFLICT (page_key) DO UPDATE
       SET page_label = EXCLUDED.page_label,
           visit_count = public.page_visits.visit_count + 1,
           last_visited_at = NOW()`,
      [pageInfo.pageKey, pageInfo.pageLabel]
    );
  };

  try {
    await runInsert();
  } catch (err) {
    const info = isMissingRelationOrFunctionError(err);
    if (!info.missingTable) {
      throw err;
    }

    try {
      await ensurePgVisitorTables(pool);
      await runInsert();
    } catch {
      return {
        status: 202,
        body: {
          tracked: false,
          pendingSetup: true,
          reason:
            'Analytics tables are not created yet. Run the Supabase SQL setup query.',
        },
      };
    }
  }

  return {
    status: 200,
    body: { tracked: true, pageKey: pageInfo.pageKey },
  };
}

export async function processAdminLogin(
  payload: Record<string, unknown>,
  clientKey = 'global'
): Promise<ServiceResponse> {
  const email =
    typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
  const password =
    typeof payload.password === 'string' ? payload.password : '';

  if (!EMAIL_REGEX.test(email) || !password || password.length > 256) {
    return {
      status: 400,
      body: { error: 'Please enter a valid email address and password.' },
    };
  }

  const rateKey = `${clientKey}:${email}`;
  if (isLoginRateLimited(rateKey)) {
    return {
      status: 429,
      body: {
        error: 'Too many sign-in attempts. Please wait a few minutes and try again.',
      },
    };
  }

  if (!isDatabaseConfigured()) {
    return {
      status: 503,
      body: {
        error:
          getDatabaseConfigIssue() ||
          'Database is not configured on this server.',
      },
    };
  }

  const dbMode = getDatabaseMode();

  if (dbMode === 'supabase_rest') {
    const restConfig = getSupabaseRestConfig();
    if (!restConfig) {
      return {
        status: 503,
        body: { error: 'Supabase configuration is incomplete.' },
      };
    }

    const verification = await verifyAdminLoginViaSupabaseRest(
      restConfig,
      email,
      password
    );
    if (!verification.valid || !verification.email) {
      recordFailedLoginAttempt(rateKey);
      return {
        status: 401,
        body: { error: 'Invalid email or password.' },
      };
    }

    clearLoginAttempts(rateKey);
    const session = signAdminToken(verification.email);
    return {
      status: 200,
      body: {
        authenticated: true,
        email: verification.email,
        token: session.token,
        expiresAt: session.expiresAt,
      },
    };
  }

  const pool = createPool();
  let verifiedEmail: string | null = null;

  try {
    const rpcRes = await pool.query<{
      result: { valid?: boolean; email?: string } | null;
    }>(`SELECT public.verify_admin_login($1, $2) AS result`, [email, password]);
    const payloadRow = rpcRes.rows[0]?.result;
    if (payloadRow?.valid === true && typeof payloadRow.email === 'string') {
      verifiedEmail = payloadRow.email;
    }
  } catch (err) {
    const info = isMissingRelationOrFunctionError(err);
    if (info.missingTable && !info.missingFunction) {
      return {
        status: 503,
        body: {
          error:
            'Admin table "public.admin_users" was not found. Please run the Supabase SQL query in SQL Editor.',
        },
      };
    }
    if (!info.missingFunction) {
      throw err;
    }

    try {
      const directRes = await pool.query<{ email: string }>(
        `SELECT email
         FROM public.admin_users
         WHERE lower(email) = lower($1)
           AND password_hash = crypt($2, password_hash)
         LIMIT 1`,
        [email, password]
      );
      verifiedEmail = directRes.rows[0]?.email ?? null;
    } catch (fallbackErr) {
      const fallbackInfo = isMissingRelationOrFunctionError(fallbackErr);
      if (fallbackInfo.missingTable) {
        return {
          status: 503,
          body: {
            error:
              'Admin table "public.admin_users" was not found. Please run the Supabase SQL query in SQL Editor.',
          },
        };
      }
      throw fallbackErr;
    }
  }

  if (!verifiedEmail) {
    recordFailedLoginAttempt(rateKey);
    return {
      status: 401,
      body: { error: 'Invalid email or password.' },
    };
  }

  clearLoginAttempts(rateKey);
  const session = signAdminToken(verifiedEmail);
  return {
    status: 200,
    body: {
      authenticated: true,
      email: verifiedEmail,
      token: session.token,
      expiresAt: session.expiresAt,
    },
  };
}

function mergeKnownPages(summary: AdminAnalyticsSummary): AdminAnalyticsSummary {
  const byKey = new Map<string, PageVisitStatRow>();
  for (const row of summary.pages) {
    byKey.set(row.pageKey, {
      pageKey: row.pageKey,
      pageLabel: KNOWN_SITE_PAGES[row.pageKey] || row.pageLabel,
      visitCount: Number(row.visitCount) || 0,
      lastVisitedAt: row.lastVisitedAt ?? null,
    });
  }

  for (const [key, label] of Object.entries(KNOWN_SITE_PAGES)) {
    if (!byKey.has(key)) {
      byKey.set(key, {
        pageKey: key,
        pageLabel: label,
        visitCount: 0,
        lastVisitedAt: null,
      });
    }
  }

  const orderedPages = Array.from(byKey.values()).sort(
    (a, b) => b.visitCount - a.visitCount || a.pageLabel.localeCompare(b.pageLabel)
  );
  const topPage =
    orderedPages.length > 0 && orderedPages[0].visitCount > 0
      ? orderedPages[0]
      : null;

  return {
    uniqueVisitors: summary.uniqueVisitors,
    totalVisits: summary.totalVisits,
    totalPageViews: summary.totalPageViews,
    recentVisitors24h: summary.recentVisitors24h,
    mostVisitedPage: topPage,
    pages: orderedPages,
  };
}

export async function processGetAdminAnalytics(
  authHeader: string | undefined
): Promise<ServiceResponse> {
  const verifiedAdmin = verifyAdminBearerToken(authHeader);
  if (!verifiedAdmin) {
    return {
      status: 401,
      body: { error: 'Admin sign-in required.' },
    };
  }

  if (!isDatabaseConfigured()) {
    return {
      status: 503,
      body: {
        error:
          getDatabaseConfigIssue() ||
          'Database is not configured on this server.',
      },
    };
  }

  const dbMode = getDatabaseMode();

  if (dbMode === 'supabase_rest') {
    const restConfig = getSupabaseRestConfig();
    if (!restConfig) {
      return {
        status: 503,
        body: { error: 'Supabase configuration is incomplete.' },
      };
    }

    const summary = await fetchAdminAnalyticsViaSupabaseRest(
      restConfig,
      verifiedAdmin.email
    );
    return {
      status: 200,
      body: {
        adminEmail: verifiedAdmin.email,
        ...mergeKnownPages(summary),
      },
    };
  }

  const pool = createPool();
  try {
    const adminCheck = await pool.query<{ email: string }>(
      `SELECT email FROM public.admin_users WHERE lower(email) = lower($1) LIMIT 1`,
      [verifiedAdmin.email]
    );
    if (!adminCheck.rows[0]) {
      return {
        status: 401,
        body: { error: 'Admin account not recognized.' },
      };
    }

    const [visitorTotalsRes, pageRowsRes] = await Promise.all([
      pool.query<{
        unique_visitors: string;
        total_visits: string;
        recent_visitors_24h: string;
      }>(
        `SELECT
           COUNT(*)::text AS unique_visitors,
           COALESCE(SUM(visit_count), 0)::text AS total_visits,
           COUNT(*) FILTER (WHERE last_visited_at >= NOW() - INTERVAL '24 hours')::text AS recent_visitors_24h
         FROM public.site_visitors`
      ),
      pool.query<{
        page_key: string;
        page_label: string;
        visit_count: string;
        last_visited_at: Date | null;
      }>(
        `SELECT page_key, page_label, visit_count::text, last_visited_at
         FROM public.page_visits
         ORDER BY visit_count DESC, last_visited_at DESC`
      ),
    ]);

    const visitorTotals = visitorTotalsRes.rows[0];
    const pages: PageVisitStatRow[] = pageRowsRes.rows.map((row) => ({
      pageKey: row.page_key,
      pageLabel: row.page_label,
      visitCount: Number(row.visit_count) || 0,
      lastVisitedAt: row.last_visited_at
        ? new Date(row.last_visited_at).toISOString()
        : null,
    }));

    const totalPageViews = pages.reduce((sum, item) => sum + item.visitCount, 0);

    return {
      status: 200,
      body: {
        adminEmail: adminCheck.rows[0].email,
        ...mergeKnownPages({
          uniqueVisitors: Number(visitorTotals?.unique_visitors ?? 0),
          totalVisits: Number(visitorTotals?.total_visits ?? 0),
          totalPageViews,
          recentVisitors24h: Number(visitorTotals?.recent_visitors_24h ?? 0),
          mostVisitedPage: pages[0] ?? null,
          pages,
        }),
      },
    };
  } catch (err) {
    const info = isMissingRelationOrFunctionError(err);
    if (info.missingTable) {
      return {
        status: 503,
        body: {
          error:
            'Visitor analytics tables were not found. Please run the Supabase SQL query in SQL Editor.',
        },
      };
    }
    throw err;
  }
}
