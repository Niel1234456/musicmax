import type { IncomingMessage, ServerResponse } from 'http';
import { getDatabaseMode, isDatabaseConfigured } from '../src/db/index.ts';
import {
  getSupabaseRestConfig,
  listWinnersViaSupabaseRest,
} from '../src/db/supabaseRest.ts';
import { getOrCreateUser } from '../src/db/users.ts';
import { listWinnerClaims } from '../src/db/winners.ts';
import { adminAuth } from '../src/lib/firebase-admin.ts';

interface VercelResponse extends ServerResponse {
  status(code: number): VercelResponse;
  json(body: unknown): VercelResponse;
}

export default async function handler(req: IncomingMessage, res: VercelResponse) {
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const authHeader =
    typeof req.headers.authorization === 'string'
      ? req.headers.authorization
      : '';

  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Missing token' });
  }

  try {
    const token = authHeader.split('Bearer ')[1];
    const decodedToken = await adminAuth.verifyIdToken(token);

    if (!isDatabaseConfigured()) {
      return res.status(503).json({
        error: 'Database is not configured on this server.',
      });
    }

    if (getDatabaseMode() === 'supabase_rest') {
      const restConfig = getSupabaseRestConfig();
      if (!restConfig) {
        return res.status(503).json({ error: 'Supabase REST is not configured.' });
      }
      const rows = await listWinnersViaSupabaseRest(restConfig);
      return res.status(200).json(rows);
    }

    if (decodedToken.uid) {
      await getOrCreateUser(decodedToken.uid, decodedToken.email || '');
    }

    const rows = await listWinnerClaims();
    return res.status(200).json(rows);
  } catch (error: unknown) {
    const message =
      error instanceof Error && error.message ? error.message : 'Unauthorized';
    console.error('Vercel /api/winners failed:', error);
    const status = message.toLowerCase().includes('supabase') || message.toLowerCase().includes('database') ? 500 : 401;
    return res.status(status).json({ error: message });
  }
}
