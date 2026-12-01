import { relations } from 'drizzle-orm';
import {
  boolean,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const winners = pgTable('winners', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  fullName: text('full_name'),
  email: text('email').notNull(),
  contactNumber: text('contact_number'),
  privacyConsent: boolean('privacy_consent').default(false).notNull(),
  categoryKey: text('category_key').notNull(),
  weekNumber: integer('week_number').notNull(),
  weekLabel: text('week_label').notNull(),
  score: integer('score').notNull(),
  totalQuestions: integer('total_questions').notNull(),
  notificationSent: boolean('notification_sent').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const visitEvents = pgTable('visit_events', {
  id: serial('id').primaryKey(),
  visitorId: text('visitor_id').notNull(),
  pageKey: text('page_key').notNull(),
  pageLabel: text('page_label').notNull(),
  isSiteVisit: boolean('is_site_visit').default(false).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const usersRelations = relations(users, ({ many }) => ({
  winners: many(winners),
}));

export const winnersRelations = relations(winners, ({ one }) => ({
  user: one(users, {
    fields: [winners.userId],
    references: [users.id],
  }),
}));
