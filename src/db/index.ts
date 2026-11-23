import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool, type PoolConfig } from 'pg';
import * as schema from './schema.ts';

declare global {
  var _postgresPool: Pool | undefined;
}

function getCleanDatabaseUrl(): string {
  const raw = process.env.DATABASE_URL?.trim() || '';
  return raw.replace(/^["']|["']$/g, '').trim();
}

export function getDatabaseMode(): 'cloudsql' | 'database_url' | 'none' {
  const hasCloudSqlConfig = Boolean(
    process.env.SQL_HOST?.trim() &&
      process.env.SQL_USER?.trim() &&
      process.env.SQL_DB_NAME?.trim()
  );
  if (hasCloudSqlConfig) return 'cloudsql';
  if (getCleanDatabaseUrl()) return 'database_url';
  return 'none';
}

export function isDatabaseConfigured(): boolean {
  return getDatabaseMode() !== 'none';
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
  if (databaseUrl) {
    const isLocal =
      databaseUrl.includes('localhost') || databaseUrl.includes('127.0.0.1');
    return {
      connectionString: databaseUrl,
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
