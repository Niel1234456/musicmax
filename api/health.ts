import type { IncomingMessage, ServerResponse } from 'http';
import {
  createPool,
  getDatabaseConfigIssue,
  getDatabaseMode,
  isDatabaseConfigured,
} from '../src/db/index.ts';
import {
  getSupabaseRestConfig,
  probeSupabaseRestHealth,
} from '../src/db/supabaseRest.ts';
import {
  describeDatabaseError,
  isSmtpConfigured,
} from '../src/server/rewardService.ts';

interface VercelResponse extends ServerResponse {
  status(code: number): VercelResponse;
  json(body: unknown): VercelResponse;
}

export default async function handler(req: IncomingMessage, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const databaseMode = getDatabaseMode();
  const databaseConfigIssue = getDatabaseConfigIssue();
  const databaseConfigured = isDatabaseConfigured();
  const smtpConfigured = isSmtpConfigured();

  let databaseConnected = false;
  let winnersTableExists = false;
  let databaseErrorHint: string | null = databaseConfigIssue;

  if (databaseConfigured) {
    if (databaseMode === 'supabase_rest') {
      const restConfig = getSupabaseRestConfig();
      if (restConfig) {
        const probe = await probeSupabaseRestHealth(restConfig);
        databaseConnected = probe.connected;
        winnersTableExists = probe.winnersTableExists;
        databaseErrorHint = probe.errorHint;
      }
    } else {
      try {
        const pool = createPool();
        const result = await pool.query<{ winners_table: string | null }>(
          "SELECT to_regclass('public.winners') AS winners_table"
        );
        databaseConnected = true;
        winnersTableExists = Boolean(result.rows[0]?.winners_table);
        if (!winnersTableExists) {
          databaseErrorHint =
            'Connected to Supabase, but the "winners" table does not exist yet. Run the CREATE TABLE SQL in Supabase SQL Editor.';
        }
      } catch (err) {
        console.error('Health check DB probe failed:', err);
        databaseErrorHint = describeDatabaseError(err);
      }
    }
  }

  return res.status(200).json({
    ok: true,
    runtime: process.env.VERCEL ? 'vercel' : 'node',
    databaseConfigured,
    databaseMode,
    databaseConnected,
    winnersTableExists,
    databaseErrorHint,
    smtpConfigured,
  });
}
