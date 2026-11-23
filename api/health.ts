import type { IncomingMessage, ServerResponse } from 'http';
import {
  createPool,
  getDatabaseMode,
  isDatabaseConfigured,
} from '../src/db/index.ts';
import { isSmtpConfigured } from '../src/server/rewardService.ts';

interface VercelResponse extends ServerResponse {
  status(code: number): VercelResponse;
  json(body: unknown): VercelResponse;
}

export default async function handler(req: IncomingMessage, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const databaseMode = getDatabaseMode();
  const databaseConfigured = isDatabaseConfigured();
  const smtpConfigured = isSmtpConfigured();

  let databaseConnected = false;
  let winnersTableExists = false;

  if (databaseConfigured) {
    try {
      const pool = createPool();
      const result = await pool.query<{ winners_table: string | null }>(
        "SELECT to_regclass('public.winners') AS winners_table"
      );
      databaseConnected = true;
      winnersTableExists = Boolean(result.rows[0]?.winners_table);
    } catch (err) {
      console.error('Health check DB probe failed:', err);
    }
  }

  return res.status(200).json({
    ok: true,
    runtime: process.env.VERCEL ? 'vercel' : 'node',
    databaseConfigured,
    databaseMode,
    databaseConnected,
    winnersTableExists,
    smtpConfigured,
  });
}
