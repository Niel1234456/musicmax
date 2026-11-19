import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';
import { adminAuth } from './src/lib/firebase-admin.ts';
import { requireAuth, type AuthRequest } from './src/middleware/auth.ts';
import { getOrCreateUser } from './src/db/users.ts';
import {
  listWinnerClaims,
  markWinnerNotificationSent,
  recordWinnerClaim,
} from './src/db/winners.ts';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function sendWinnerNotifications(params: {
  winnerId: number;
  winnerEmail: string;
  weekLabel: string;
  weekNumber: number;
  categoryKey: string;
  score: number;
  totalQuestions: number;
}): Promise<{ adminNotified: boolean; winnerAutoReplied: boolean }> {
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_APP_PASSWORD?.trim();
  const recipient =
    process.env.MUSIC_MAX_EMAIL?.trim() ||
    smtpUser ||
    'Nieljosephsamar0608@gmail.com';

  if (!smtpUser || !smtpPass) {
    console.warn(
      'Email notifications skipped: SMTP_USER or SMTP_APP_PASSWORD is not configured.'
    );
    return { adminNotified: false, winnerAutoReplied: false };
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const safeWinnerEmail = escapeHtml(params.winnerEmail);
  const safeWeekLabel = escapeHtml(params.weekLabel);
  const safeCategoryKey = escapeHtml(params.categoryKey);
  const claimedAt = new Date().toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  let adminNotified = false;
  let winnerAutoReplied = false;

  try {
    await transporter.sendMail({
      from: `"Music Max OPM Quiz" <${smtpUser}>`,
      to: recipient,
      replyTo: params.winnerEmail,
      subject: `OPM Quiz Winner Claim — ${params.weekLabel} (${params.winnerEmail})`,
      text: [
        'New OPM Mini Games Winner Claim!',
        '',
        `Winner Email: ${params.winnerEmail}`,
        `Challenge: ${params.weekLabel} (${params.categoryKey})`,
        `Score: ${params.score} / ${params.totalQuestions}`,
        `Claim Reference: #${params.winnerId}`,
        `Submitted: ${claimedAt}`,
      ].join('\n'),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #fed7aa; border-radius: 16px; overflow: hidden; background: #ffffff;">
          <div style="background: linear-gradient(135deg, #f47c4b, #ff6b00); padding: 20px 24px; color: #ffffff;">
            <p style="margin: 0; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;">Music Max · OPM Quiz Challenge</p>
            <h2 style="margin: 6px 0 0; font-size: 22px; font-weight: 800;">New Weekly Winner Claim!</h2>
          </div>
          <div style="padding: 24px; color: #1e293b; font-size: 14px; line-height: 1.6;">
            <p style="margin-top: 0;">A player completed all quiz questions and submitted their email to claim their prize:</p>
            <table style="width: 100%; border-collapse: collapse; margin: 16px 0; background: #fff7ed; border-radius: 10px; overflow: hidden;">
              <tr>
                <td style="padding: 10px 14px; font-weight: 700; color: #9a3412; border-bottom: 1px solid #ffedd5;">Winner Email</td>
                <td style="padding: 10px 14px; font-weight: 700; border-bottom: 1px solid #ffedd5;">${safeWinnerEmail}</td>
              </tr>
              <tr>
                <td style="padding: 10px 14px; font-weight: 700; color: #9a3412; border-bottom: 1px solid #ffedd5;">Weekly Challenge</td>
                <td style="padding: 10px 14px; border-bottom: 1px solid #ffedd5;">${safeWeekLabel} (${safeCategoryKey})</td>
              </tr>
              <tr>
                <td style="padding: 10px 14px; font-weight: 700; color: #9a3412; border-bottom: 1px solid #ffedd5;">Score</td>
                <td style="padding: 10px 14px; border-bottom: 1px solid #ffedd5;">${params.score} / ${params.totalQuestions}</td>
              </tr>
              <tr>
                <td style="padding: 10px 14px; font-weight: 700; color: #9a3412;">Submitted</td>
                <td style="padding: 10px 14px;">${escapeHtml(claimedAt)} (Ref #${params.winnerId})</td>
              </tr>
            </table>
            <p style="margin-bottom: 0; font-size: 12px; color: #64748b;">Reply directly to this email to reach the winner at ${safeWinnerEmail}.</p>
          </div>
        </div>
      `,
    });
    adminNotified = true;
  } catch (err) {
    console.error('Failed to send Music Max winner notification email:', err);
  }

  try {
    await transporter.sendMail({
      from: `"Music Max OPM Quiz" <${smtpUser}>`,
      to: params.winnerEmail,
      replyTo: recipient,
      subject: `Congratulations! Music Max OPM Quiz (${params.weekLabel})`,
      text: [
        `Congratulations on completing the ${params.weekLabel} OPM Music Challenge with a perfect score of ${params.score}/${params.totalQuestions}!`,
        '',
        'We have received your email entry. Please wait for the admin to email you the other details on how to claim your reward.',
        '',
        '— Music Max',
      ].join('\n'),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; border: 1px solid #fed7aa; border-radius: 16px; overflow: hidden; background: #ffffff;">
          <div style="background: linear-gradient(135deg, #f47c4b, #ff6b00); padding: 20px 24px; color: #ffffff;">
            <p style="margin: 0; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;">Music Max · OPM Quiz Challenge</p>
            <h2 style="margin: 6px 0 0; font-size: 22px; font-weight: 800;">Congratulations!</h2>
          </div>
          <div style="padding: 24px; color: #1e293b; font-size: 14px; line-height: 1.6;">
            <p style="margin-top: 0;">Awesome job on completing <strong>${safeWeekLabel}</strong> with a perfect score of <strong>${params.score}/${params.totalQuestions}</strong>!</p>
            <p style="margin-bottom: 16px;">We have received your email entry. <strong>Please wait for the admin to email you the other details on how to claim your reward.</strong></p>
            <p style="margin-bottom: 0; font-size: 13px; color: #64748b;">— Music Max Team</p>
          </div>
        </div>
      `,
    });
    winnerAutoReplied = true;
  } catch (err) {
    console.error('Failed to send winner auto-reply email:', err);
  }

  return { adminNotified, winnerAutoReplied };
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json());

  app.post('/api/claim-reward', async (req, res) => {
    try {
      const rawEmail =
        typeof req.body?.email === 'string' ? req.body.email.trim() : '';
      const categoryKey =
        typeof req.body?.categoryKey === 'string'
          ? req.body.categoryKey.trim().toLowerCase()
          : '';
      const weekNumber = Number(req.body?.weekNumber);
      const weekLabel =
        typeof req.body?.weekLabel === 'string'
          ? req.body.weekLabel.trim()
          : `Week ${weekNumber || 1}`;
      const score = Number(req.body?.score);
      const totalQuestions = Number(req.body?.totalQuestions);

      if (!rawEmail || !EMAIL_REGEX.test(rawEmail)) {
        return res
          .status(400)
          .json({ error: 'Please enter a valid email address.' });
      }

      if (
        !categoryKey ||
        !Number.isInteger(weekNumber) ||
        weekNumber < 1 ||
        weekNumber > 4 ||
        !Number.isInteger(score) ||
        !Number.isInteger(totalQuestions) ||
        totalQuestions <= 0 ||
        score < totalQuestions
      ) {
        return res.status(400).json({
          error: 'Invalid quiz reward claim submission.',
        });
      }

      let linkedUserId: number | null = null;
      const authHeader = req.headers.authorization;
      if (authHeader && authHeader.startsWith('Bearer ')) {
        try {
          const decoded = await adminAuth.verifyIdToken(
            authHeader.split('Bearer ')[1]
          );
          const dbUser = await getOrCreateUser(
            decoded.uid,
            decoded.email || rawEmail
          );
          linkedUserId = dbUser?.id ?? null;
        } catch {
          // Proceed as guest winner claim if optional token is absent or invalid
        }
      }

      const winnerRecord = await recordWinnerClaim({
        userId: linkedUserId,
        email: rawEmail,
        categoryKey,
        weekNumber,
        weekLabel,
        score,
        totalQuestions,
      });

      let notificationSent = false;
      let winnerAutoReplied = false;
      try {
        const emailResult = await sendWinnerNotifications({
          winnerId: winnerRecord.id,
          winnerEmail: rawEmail,
          weekLabel,
          weekNumber,
          categoryKey,
          score,
          totalQuestions,
        });
        notificationSent = emailResult.adminNotified;
        winnerAutoReplied = emailResult.winnerAutoReplied;

        if (notificationSent) {
          await markWinnerNotificationSent(winnerRecord.id);
        }
      } catch (emailErr) {
        console.error('Failed to process winner emails:', emailErr);
      }

      return res.status(201).json({
        success: true,
        winnerId: winnerRecord.id,
        email: winnerRecord.email,
        notificationSent,
        winnerAutoReplied,
      });
    } catch (error: any) {
      console.error('Claim reward request failed:', error);
      return res.status(500).json({
        error:
          error?.message ||
          'Unable to submit your reward claim right now. Please try again.',
      });
    }
  });

  app.get('/api/winners', requireAuth, async (req: AuthRequest, res) => {
    try {
      if (req.user?.uid) {
        await getOrCreateUser(req.user.uid, req.user.email || '');
      }
      const rows = await listWinnerClaims();
      return res.json(rows);
    } catch (error: any) {
      console.error('Failed to fetch winners:', error);
      return res
        .status(500)
        .json({ error: error?.message || 'Failed to fetch winners' });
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
    app.use(express.static(distPath));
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
