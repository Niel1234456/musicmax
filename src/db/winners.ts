import { desc, eq } from 'drizzle-orm';
import { db } from './index.ts';
import { winners } from './schema.ts';

export interface CreateWinnerInput {
  userId?: number | null;
  email: string;
  categoryKey: string;
  weekNumber: number;
  weekLabel: string;
  score: number;
  totalQuestions: number;
}

export async function recordWinnerClaim(input: CreateWinnerInput) {
  try {
    const [inserted] = await db
      .insert(winners)
      .values({
        userId: input.userId ?? null,
        email: input.email,
        categoryKey: input.categoryKey,
        weekNumber: input.weekNumber,
        weekLabel: input.weekLabel,
        score: input.score,
        totalQuestions: input.totalQuestions,
        notificationSent: false,
      })
      .returning();

    return inserted;
  } catch (error) {
    console.error('Database insert winner failed:', error);
    throw new Error('Unable to record winner claim right now. Please try again later.', {
      cause: error,
    });
  }
}

export async function markWinnerNotificationSent(winnerId: number) {
  try {
    const [updated] = await db
      .update(winners)
      .set({ notificationSent: true })
      .where(eq(winners.id, winnerId))
      .returning();

    return updated;
  } catch (error) {
    console.error('Database update notification status failed:', error);
    throw new Error('Database update failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function listWinnerClaims() {
  try {
    return await db
      .select()
      .from(winners)
      .orderBy(desc(winners.createdAt));
  } catch (error) {
    console.error('Database list winners failed:', error);
    throw new Error('Database query failed. Please try again later.', {
      cause: error,
    });
  }
}
