import nodemailer from 'nodemailer';
import {
  getDatabaseConfigIssue,
  getDatabaseMode,
  isDatabaseConfigured,
} from '../db/index.ts';
import {
  getSupabaseRestConfig,
  insertWinnerViaSupabaseRest,
} from '../db/supabaseRest.ts';
import {
  markWinnerNotificationSent,
  recordWinnerClaim,
} from '../db/winners.ts';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface ClaimRewardPayload {
  fullName?: unknown;
  email?: unknown;
  contactNumber?: unknown;
  privacyConsent?: unknown;
  categoryKey?: unknown;
  weekNumber?: unknown;
  weekLabel?: unknown;
  score?: unknown;
  totalQuestions?: unknown;
}

export interface ClaimRewardResult {
  status: number;
  body: Record<string, unknown>;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_USER?.trim() && process.env.SMTP_APP_PASSWORD?.trim()
  );
}

export function describeDatabaseError(err: unknown): string {
  const root =
    err && typeof err === 'object' && 'cause' in err && (err as { cause?: unknown }).cause
      ? (err as { cause: unknown }).cause
      : err;
  const code =
    root && typeof root === 'object' && 'code' in root
      ? String((root as { code?: unknown }).code || '')
      : '';
  const message =
    root && typeof root === 'object' && 'message' in root
      ? String((root as { message?: unknown }).message || '')
      : '';

  if (
    message.includes('Supabase') ||
    message.includes('was not found in Supabase')
  ) {
    return message;
  }
  if (code === '42P01' || message.includes('relation "winners" does not exist')) {
    return 'The "winners" table was not found in Supabase. Please run the CREATE TABLE SQL in Supabase SQL Editor.';
  }
  if (code === '28P01' || message.toLowerCase().includes('password authentication failed')) {
    return 'Database authentication failed. Please check your database credentials.';
  }
  if (code === 'ENETUNREACH' || code === 'EHOSTUNREACH') {
    return 'Could not reach the database host.';
  }
  if (code === 'ENOTFOUND') {
    return 'Database hostname could not be resolved.';
  }
  if (code === 'ETIMEDOUT' || message.toLowerCase().includes('timeout')) {
    return 'Timed out connecting to the database.';
  }
  if (message.toLowerCase().includes('certificate')) {
    return 'Database SSL handshake failed.';
  }
  return 'Unable to record winner claim in the database right now. Please try again.';
}

export async function sendWinnerNotifications(params: {
  winnerId: number | null;
  fullName: string;
  winnerEmail: string;
  contactNumber: string;
  privacyConsent: boolean;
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

  const safeFullName = escapeHtml(params.fullName);
  const safeWinnerEmail = escapeHtml(params.winnerEmail);
  const safeContactNumber = escapeHtml(params.contactNumber);
  const safeWeekLabel = escapeHtml(params.weekLabel);
  const safeCategoryKey = escapeHtml(params.categoryKey);
  const refLabel = params.winnerId !== null ? `#${params.winnerId}` : 'Email Entry';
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
      subject: `OPM Quiz Entry Submitted — ${params.weekLabel} (${params.fullName})`,
      text: [
        'New OPM Mini Games Entry Submitted!',
        '',
        `Name: ${params.fullName}`,
        `Email: ${params.winnerEmail}`,
        `Contact Number: ${params.contactNumber}`,
        `Data Privacy Act of 2012 (RA 10173) Consent: ${params.privacyConsent ? 'Accepted' : 'Not accepted'}`,
        `Challenge: ${params.weekLabel} (${params.categoryKey})`,
        `Score: ${params.score} / ${params.totalQuestions}`,
        `Entry Reference: ${refLabel}`,
        `Submitted: ${claimedAt}`,
      ].join('\n'),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #fed7aa; border-radius: 16px; overflow: hidden; background: #ffffff;">
          <div style="background: linear-gradient(135deg, #f47c4b, #ff6b00); padding: 20px 24px; color: #ffffff;">
            <p style="margin: 0; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;">Music Max · OPM Quiz Challenge</p>
            <h2 style="margin: 6px 0 0; font-size: 22px; font-weight: 800;">New Weekly Entry Submitted!</h2>
          </div>
          <div style="padding: 24px; color: #1e293b; font-size: 14px; line-height: 1.6;">
            <p style="margin-top: 0;">A player completed all quiz questions and submitted their entry details for the weekly draw:</p>
            <table style="width: 100%; border-collapse: collapse; margin: 16px 0; background: #fff7ed; border-radius: 10px; overflow: hidden;">
              <tr>
                <td style="padding: 10px 14px; font-weight: 700; color: #9a3412; border-bottom: 1px solid #ffedd5;">Full Name</td>
                <td style="padding: 10px 14px; font-weight: 700; border-bottom: 1px solid #ffedd5;">${safeFullName}</td>
              </tr>
              <tr>
                <td style="padding: 10px 14px; font-weight: 700; color: #9a3412; border-bottom: 1px solid #ffedd5;">Email Address</td>
                <td style="padding: 10px 14px; font-weight: 700; border-bottom: 1px solid #ffedd5;">${safeWinnerEmail}</td>
              </tr>
              <tr>
                <td style="padding: 10px 14px; font-weight: 700; color: #9a3412; border-bottom: 1px solid #ffedd5;">Contact Number</td>
                <td style="padding: 10px 14px; font-weight: 700; border-bottom: 1px solid #ffedd5;">${safeContactNumber}</td>
              </tr>
              <tr>
                <td style="padding: 10px 14px; font-weight: 700; color: #9a3412; border-bottom: 1px solid #ffedd5;">Privacy Consent (RA 10173)</td>
                <td style="padding: 10px 14px; border-bottom: 1px solid #ffedd5;">${params.privacyConsent ? 'Accepted' : 'Not accepted'}</td>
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
                <td style="padding: 10px 14px;">${escapeHtml(claimedAt)} (Ref ${escapeHtml(refLabel)})</td>
              </tr>
            </table>
            <p style="margin-bottom: 0; font-size: 12px; color: #64748b;">Reply directly to this email or call ${safeContactNumber} to contact ${safeFullName} if selected as a winner.</p>
          </div>
        </div>
      `,
    });
    adminNotified = true;
  } catch (err) {
    console.error('Failed to send Music Max winner notification email:', err);
  }

  try {
    const { existsSync, readFileSync } = await import('fs');
    const path = await import('path');

    const socialItems = [
      {
        name: 'Facebook',
        href: 'https://www.facebook.com/musicmax.ph',
        cid: 'social-facebook',
        file: 'facebook.png',
      },
      {
        name: 'TikTok',
        href: 'https://www.tiktok.com/@musicmaxph',
        cid: 'social-tiktok',
        file: 'tiktok.png',
      },
      {
        name: 'YouTube',
        href: 'https://www.youtube.com/@MusicMax-PH/shorts',
        cid: 'social-youtube',
        file: 'youtube.png',
      },
    ];

    const attachments: Array<{
      filename: string;
      content: Buffer;
      cid: string;
      contentDisposition: 'inline';
    }> = [];

    const attachedCids = new Set<string>();
    for (const item of socialItems) {
      const iconPath = path.resolve(
        process.cwd(),
        'src',
        'assets',
        'images',
        item.file
      );
      if (existsSync(iconPath)) {
        attachments.push({
          filename: item.file,
          content: readFileSync(iconPath),
          cid: item.cid,
          contentDisposition: 'inline',
        });
        attachedCids.add(item.cid);
      }
    }

    const socialLinksHtml = socialItems
      .map((item) => {
        if (attachedCids.has(item.cid)) {
          return `<a href="${item.href}" target="_blank" rel="noopener noreferrer" style="display: inline-block; margin: 0 8px; text-decoration: none;" title="${item.name}"><img src="cid:${item.cid}" alt="${item.name}" width="32" height="32" style="width: 32px; height: 32px; border-radius: 50%; display: block; border: 0;" /></a>`;
        }
        return `<a href="${item.href}" target="_blank" rel="noopener noreferrer" style="display: inline-block; margin: 0 6px; padding: 6px 12px; border-radius: 999px; background: #fff7ed; border: 1px solid #fed7aa; color: #c2410c; font-size: 12px; font-weight: 700; text-decoration: none;">${item.name}</a>`;
      })
      .join('');

    await transporter.sendMail({
      from: `"Music Max OPM Quiz" <${smtpUser}>`,
      to: params.winnerEmail,
      replyTo: recipient,
      subject: `Entry Submitted! Music Max OPM Quiz (${params.weekLabel})`,
      attachments,
      text: [
        'Entry Submitted!',
        '',
        `Hi ${params.fullName},`,
        '',
        `Your entry for the ${params.weekLabel} OPM Music Challenge (${params.score}/${params.totalQuestions}) has been submitted!`,
        `Recorded Contact Number: ${params.contactNumber}`,
        '',
        'Thank you for submitting your details for a chance to get rewarded! Follow our social media pages for weekly winner announcements, and please wait for the admin to reach out via email or phone if your entry is selected.',
        '',
        'Follow Music Max:',
        'Facebook: https://www.facebook.com/musicmax.ph',
        'TikTok: https://www.tiktok.com/@musicmaxph',
        'YouTube: https://www.youtube.com/@MusicMax-PH/shorts',
        '',
        '— Music Max',
      ].join('\n'),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; border: 1px solid #fed7aa; border-radius: 16px; overflow: hidden; background: #ffffff;">
          <div style="background: linear-gradient(135deg, #f47c4b, #ff6b00); padding: 20px 24px; color: #ffffff;">
            <p style="margin: 0; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;">Music Max · OPM Quiz Challenge</p>
            <h2 style="margin: 6px 0 0; font-size: 22px; font-weight: 800;">Entry Submitted!</h2>
          </div>
          <div style="padding: 24px; color: #1e293b; font-size: 14px; line-height: 1.6;">
            <p style="margin-top: 0;">Hi <strong>${safeFullName}</strong>,</p>
            <p>Your entry for <strong>${safeWeekLabel}</strong> (${params.score}/${params.totalQuestions}) has been submitted!</p>
            <p style="margin-bottom: 12px;">Thank you for submitting your details for a chance to get rewarded! <strong>Follow our social media pages for weekly winner announcements.</strong></p>
            <p style="margin-bottom: 18px;">Please wait for the admin to contact you via email or your contact number (<strong>${safeContactNumber}</strong>) with further details if your entry is selected.</p>
            <div style="text-align: center; padding: 14px 12px; margin-bottom: 16px; background: #fff7ed; border: 1px solid #ffedd5; border-radius: 12px;">
              <p style="margin: 0 0 10px; font-size: 12px; font-weight: 700; color: #9a3412; text-transform: uppercase; letter-spacing: 0.05em;">Follow Music Max</p>
              <div>${socialLinksHtml}</div>
            </div>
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

export async function processWinnerClaim(
  payload: ClaimRewardPayload,
  _authHeader?: string
): Promise<ClaimRewardResult> {
  const fullName =
    typeof payload?.fullName === 'string' ? payload.fullName.trim() : '';
  const rawEmail =
    typeof payload?.email === 'string' ? payload.email.trim() : '';
  const contactNumber =
    typeof payload?.contactNumber === 'string'
      ? payload.contactNumber.trim()
      : '';
  const privacyConsent = payload?.privacyConsent === true;
  const categoryKey =
    typeof payload?.categoryKey === 'string'
      ? payload.categoryKey.trim().toLowerCase()
      : '';
  const weekNumber = Number(payload?.weekNumber);
  const weekLabel =
    typeof payload?.weekLabel === 'string' && payload.weekLabel.trim()
      ? payload.weekLabel.trim()
      : `Week ${weekNumber || 1}`;
  const score = Number(payload?.score);
  const totalQuestions = Number(payload?.totalQuestions);

  if (fullName.length < 2 || fullName.length > 120) {
    return {
      status: 400,
      body: { error: 'Please enter your full name.' },
    };
  }

  if (!rawEmail || !EMAIL_REGEX.test(rawEmail)) {
    return {
      status: 400,
      body: { error: 'Please enter a valid email address.' },
    };
  }

  const contactDigits = contactNumber.replace(/\D/g, '');
  if (
    !/^[\d\s+\-().]{7,24}$/.test(contactNumber) ||
    contactDigits.length < 7 ||
    contactDigits.length > 15
  ) {
    return {
      status: 400,
      body: { error: 'Please enter a valid contact number.' },
    };
  }

  if (!privacyConsent) {
    return {
      status: 400,
      body: {
        error:
          'Please agree to the Data Privacy Act of 2012 consent before submitting.',
      },
    };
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
    return {
      status: 400,
      body: { error: 'Invalid quiz reward claim submission.' },
    };
  }

  const dbConfigIssue = getDatabaseConfigIssue();
  if (dbConfigIssue) {
    return {
      status: 500,
      body: { error: dbConfigIssue },
    };
  }

  const dbMode = getDatabaseMode();
  const dbConfigured = isDatabaseConfigured();
  const smtpConfigured = isSmtpConfigured();

  if (!dbConfigured && !smtpConfigured) {
    console.error(
      'Reward claim rejected: neither database nor SMTP is configured.'
    );
    return {
      status: 503,
      body: {
        error:
          'Reward claims are not configured on this server yet. Set SUPABASE_URL, SUPABASE_ANON_KEY, and SMTP settings in environment variables.',
      },
    };
  }

  let winnerId: number | null = null;
  let storedInDatabase = false;
  const supabaseRestConfig =
    dbMode === 'supabase_rest' ? getSupabaseRestConfig() : null;

  if (dbConfigured) {
    try {
      if (supabaseRestConfig) {
        const inserted = await insertWinnerViaSupabaseRest(supabaseRestConfig, {
          userId: null,
          fullName,
          email: rawEmail,
          contactNumber,
          privacyConsent,
          categoryKey,
          weekNumber,
          weekLabel,
          score,
          totalQuestions,
        });
        winnerId = inserted.id;
        storedInDatabase = true;
      } else {
        const winnerRecord = await recordWinnerClaim({
          userId: null,
          fullName,
          email: rawEmail,
          contactNumber,
          privacyConsent,
          categoryKey,
          weekNumber,
          weekLabel,
          score,
          totalQuestions,
        });
        winnerId = winnerRecord.id;
        storedInDatabase = true;
      }
    } catch (dbErr) {
      return {
        status: 500,
        body: { error: describeDatabaseError(dbErr) },
      };
    }
  }

  let notificationSent = false;
  let winnerAutoReplied = false;

  if (smtpConfigured) {
    try {
      const emailResult = await sendWinnerNotifications({
        winnerId,
        fullName,
        winnerEmail: rawEmail,
        contactNumber,
        privacyConsent,
        weekLabel,
        weekNumber,
        categoryKey,
        score,
        totalQuestions,
      });
      notificationSent = emailResult.adminNotified;
      winnerAutoReplied = emailResult.winnerAutoReplied;

      if (notificationSent && winnerId !== null && !supabaseRestConfig) {
        try {
          await markWinnerNotificationSent(winnerId);
        } catch (markErr) {
          console.error('Failed to mark winner notification sent:', markErr);
        }
      }
    } catch (emailErr) {
      console.error('Failed to process winner emails:', emailErr);
    }
  }

  if (!storedInDatabase && !notificationSent && !winnerAutoReplied) {
    return {
      status: 502,
      body: {
        error:
          'Unable to deliver your reward claim right now. Please check your database and email settings.',
      },
    };
  }

  return {
    status: 201,
    body: {
      success: true,
      winnerId,
      email: rawEmail,
      storedInDatabase,
      notificationSent,
      winnerAutoReplied,
    },
  };
}
