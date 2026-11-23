import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool, type PoolConfig } from 'pg';
import * as schema from './schema.ts';
import {
  getSupabaseRestConfig,
  getSupabaseRestConfigIssue,
} from './supabaseRest.ts';

declare global {
  var _postgresPool: Pool | undefined;
}

export function getCleanDatabaseUrl(): string {
  const raw = process.env.DATABASE_URL?.trim() || '';
  return raw.replace(/^["']|["']$/g, '').trim();
}

export function getDatabaseMode():
  | 'cloudsql'
  | 'supabase_rest'
  | 'database_url'
  | 'none' {
  const hasCloudSqlConfig = Boolean(
    process.env.SQL_HOST?.trim() &&
      process.env.SQL_USER?.trim() &&
      process.env.SQL_DB_NAME?.trim()
  );
  if (hasCloudSqlConfig) return 'cloudsql';
  if (getSupabaseRestConfig() || getSupabaseRestConfigIssue()) {
    return 'supabase_rest';
  }
  if (getCleanDatabaseUrl()) return 'database_url';
  return 'none';
}

export function getDatabaseConfigIssue(): string | null {
  const mode = getDatabaseMode();
  if (mode === 'supabase_rest') {
    return getSupabaseRestConfigIssue();
  }
  if (mode !== 'database_url') return null;

  const databaseUrl = getCleanDatabaseUrl();
  if (!databaseUrl) return null;

  if (/^https?:\/\//i.test(databaseUrl)) {
    return 'DATABASE_URL is an HTTPS URL. Either add SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY (or SUPABASE_ANON_KEY), or set DATABASE_URL to a postgresql:// connection string.';
  }

  if (!/^postgres(ql)?:\/\//i.test(databaseUrl)) {
    return 'DATABASE_URL must start with postgresql:// or postgres://.';
  }

  return null;
}

export function isDatabaseConfigured(): boolean {
  return getDatabaseMode() !== 'none' && !getDatabaseConfigIssue();
}

function normalizeDatabaseUrl(databaseUrl: string): string {
  const schemeIdx = databaseUrl.indexOf('://');
  if (schemeIdx === -1) return databaseUrl;

  const prefix = databaseUrl.slice(0, schemeIdx + 3);
  const rest = databaseUrl.slice(schemeIdx + 3);
  const pathStart = rest.search(/[/?#]/);
  const authority = pathStart === -1 ? rest : rest.slice(0, pathStart);
  const suffix = pathStart === -1 ? '' : rest.slice(pathStart);

  const lastAt = authority.lastIndexOf('@');
  if (lastAt === -1) return databaseUrl;

  const userInfo = authority.slice(0, lastAt);
  const hostPart = authority.slice(lastAt + 1);
  const colonIdx = userInfo.indexOf(':');
  if (colonIdx === -1) return databaseUrl;

  const user = userInfo.slice(0, colonIdx);
  const password = userInfo.slice(colonIdx + 1);
  if (!password.includes('@')) return databaseUrl;

  const safePassword = password.replace(/@/g, '%40');
  return `${prefix}${user}:${safePassword}@${hostPart}${suffix}`;
}

function buildPoolConfig(): PoolConfig {
  const sqlHost = process.env.SQL_HOST?.trim();
  const sqlUser = process.env.SQL_USER?.trim();
  const sqlPassword = process.env.SQL_PASSWORD;
  const sqlDbName = process.env.SQL_DB_NAME?.trim();
  const maxConnections = process.env.VERCEL ? 3 : 10;

  if (sqlHost && sqlUser && sqlDbName) {
    return {
      host: sqlHost,
      user: sqlUser,
      password: sqlPassword,
      database: sqlDbName,
      max: maxConnections,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 15000,
    };
  }

  const databaseUrl = getCleanDatabaseUrl();
  if (databaseUrl && getDatabaseMode() === 'database_url' && !getDatabaseConfigIssue()) {
    const normalizedUrl = normalizeDatabaseUrl(databaseUrl);
    const isLocal =
      normalizedUrl.includes('localhost') ||
      normalizedUrl.includes('127.0.0.1');
    return {
      connectionString: normalizedUrl,
      ssl: isLocal ? false : { rejectUnauthorized: false },
      max: maxConnections,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 15000,
    };
  }

  return {
    max: 1,
    connectionTimeoutMillis: 5000,
  };
}

export const createPool = () => {
  if (!global._postgresPool) {
    global._postgresPool = new Pool(buildPoolConfig());

    global._postgresPool.on('error', (err) => {
      console.error('Unexpected error on idle SQL pool client:', err);
    });
  }
  return global._postgresPool;
};

const pool = createPool();

export const db = drizzle(pool, { schema });
