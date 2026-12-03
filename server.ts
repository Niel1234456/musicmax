import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  createPool,
  getDatabaseConfigIssue,
  getDatabaseMode,
  isDatabaseConfigured,
} from './src/db/index.ts';
import {
  getSupabaseRestConfig,
  probeSupabaseRestHealth,
} from './src/db/supabaseRest.ts';
import { getOrCreateUser } from './src/db/users.ts';
import { listWinnerClaims } from './src/db/winners.ts';
import { requireAuth, type AuthRequest } from './src/middleware/auth.ts';
import {
  describeDatabaseError,
  isSmtpConfigured,
  processWinnerClaim,
} from './src/server/rewardService.ts';
import {
  processAdminLogin,
  processGetAdminAnalytics,
  processTrackVisit,
} from './src/server/analyticsService.ts';

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json());

  app.get('/api/health', async (_req, res) => {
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
              'Connected to database, but the "winners" table does not exist yet.';
          }
        } catch (err) {
          console.error('Health check DB probe failed:', err);
          databaseErrorHint = describeDatabaseError(err);
        }
      }
    }

    return res.status(200).json({
      ok: true,
      runtime: 'node',
      databaseConfigured,
      databaseMode,
      databaseConnected,
      winnersTableExists,
      databaseErrorHint,
      smtpConfigured,
    });
  });

  app.post('/api/claim-reward', async (req, res) => {
    try {
      const authHeader =
        typeof req.headers.authorization === 'string'
          ? req.headers.authorization
          : undefined;
      const result = await processWinnerClaim(req.body ?? {}, authHeader);
      return res.status(result.status).json(result.body);
    } catch (error: unknown) {
      const message =
        error instanceof Error && error.message
          ? error.message
          : 'Unable to submit your reward claim right now. Please try again.';
      console.error('Claim reward request failed:', error);
      return res.status(500).json({ error: message });
    }
  });

  app.get('/api/winners', requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!isDatabaseConfigured()) {
        return res.status(503).json({
          error: 'Database is not configured on this server.',
        });
      }
      if (getDatabaseMode() === 'supabase_rest') {
        return res.status(501).json({
          error:
            'Listing winners via REST is disabled when using SUPABASE_ANON_KEY with RLS. View recorded winners in Supabase Table Editor.',
        });
      }
      if (req.user?.uid) {
        await getOrCreateUser(req.user.uid, req.user.email || '');
      }
      const rows = await listWinnerClaims();
      return res.json(rows);
    } catch (error: unknown) {
      const message =
        error instanceof Error && error.message
          ? error.message
          : 'Failed to fetch winners';
      console.error('Failed to fetch winners:', error);
      return res.status(500).json({ error: message });
    }
  });

  app.post('/api/track-visit', async (req, res) => {
    try {
      const result = await processTrackVisit(req.body ?? {});
      return res.status(result.status).json(result.body);
    } catch (error: unknown) {
      const message =
        error instanceof Error && error.message
          ? error.message
          : 'Unable to record site visit.';
      console.error('Track visit request failed:', error);
      return res.status(500).json({ error: message });
    }
  });

  app.post('/api/admin/login', async (req, res) => {
    try {
      const forwardedFor = req.headers['x-forwarded-for'];
      const clientIp =
        typeof forwardedFor === 'string'
          ? forwardedFor.split(',')[0]?.trim() || 'node'
          : req.ip || 'node';
      const result = await processAdminLogin(req.body ?? {}, clientIp);
      return res.status(result.status).json(result.body);
    } catch (error: unknown) {
      const message =
        error instanceof Error && error.message
          ? error.message
          : 'Unable to sign in right now.';
      console.error('Admin login request failed:', error);
      return res.status(500).json({ error: message });
    }
  });

  app.get('/api/admin/analytics', async (req, res) => {
    try {
      const authHeader =
        typeof req.headers.authorization === 'string'
          ? req.headers.authorization
          : undefined;
      const result = await processGetAdminAnalytics(authHeader, {
        startDate: req.query.startDate,
        endDate: req.query.endDate,
        tzOffset: req.query.tzOffset,
      });
      return res.status(result.status).json(result.body);
    } catch (error: unknown) {
      const message =
        error instanceof Error && error.message
          ? error.message
          : 'Unable to load analytics right now.';
      console.error('Admin analytics request failed:', error);
      return res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const distPath = path.join(__dirname, 'dist');
    app.use(
      express.static(distPath, {
        setHeaders: (res, filePath) => {
          const normalized = filePath.replace(/\\/g, '/');
          if (normalized.includes('/assets/aistudio/') || normalized.includes('/assets/')) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
        },
      })
    );
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
