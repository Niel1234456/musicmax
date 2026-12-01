import type { IncomingMessage, ServerResponse } from 'http';
import { processGetAdminAnalytics } from '../../src/server/analyticsService.ts';

interface VercelResponse extends ServerResponse {
  status(code: number): VercelResponse;
  json(body: unknown): VercelResponse;
}

export default async function handler(req: IncomingMessage, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const authHeader =
      typeof req.headers.authorization === 'string'
        ? req.headers.authorization
        : undefined;
    const parsedUrl = new URL(req.url || '/', 'http://localhost');
    const result = await processGetAdminAnalytics(authHeader, {
      startDate: parsedUrl.searchParams.get('startDate') ?? undefined,
      endDate: parsedUrl.searchParams.get('endDate') ?? undefined,
      tzOffset: parsedUrl.searchParams.get('tzOffset') ?? undefined,
    });
    return res.status(result.status).json(result.body);
  } catch (error: unknown) {
    const message =
      error instanceof Error && error.message
        ? error.message
        : 'Unable to load analytics right now.';
    console.error('Vercel /api/admin/analytics failed:', error);
    return res.status(500).json({ error: message });
  }
}
