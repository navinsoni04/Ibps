import { date, index, integer, jsonb, pgTable, primaryKey, smallint, text, timestamp, uuid } from 'drizzle-orm/pg-core';

export const motivationItems = pgTable('motivation_items', {
  id: uuid().primaryKey(),
  ownerId: text('owner_id').notNull(),
  category: text({ enum: ['affirmation', 'song', 'video', 'photo'] }).notNull(),
  kind: text({ enum: ['text', 'link', 'file'] }).notNull(),
  title: text().notNull(),
  content: text(),
  mediaType: text('media_type'),
  byteSize: integer('byte_size'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [index('motivation_items_owner_created_idx').on(table.ownerId, table.createdAt)]);

export const plannerRecallChecks = pgTable('planner_recall_checks', {
  browserId: uuid('browser_id').notNull(),
  planStart: date('plan_start').notNull(),
  day: smallint().notNull(),
  item: text().notNull(),
}, (table) => [primaryKey({ columns: [table.browserId, table.planStart, table.day, table.item] })]);

export const successStories = pgTable('success_stories', {
  browserId: uuid('browser_id').notNull(),
  id: uuid().notNull(),
  name: text().notNull(),
  description: text().notNull(),
  imageType: text('image_type').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [primaryKey({ columns: [table.browserId, table.id] })]);

export const studyAreas = ['planner', 'focus', 'learn-ai', 'vocab', 'current-affairs', 'videos'] as const;

export const studyProgress = pgTable('study_progress', {
  ownerId: text('owner_id').notNull(),
  area: text({ enum: [...studyAreas, 'body-language'] }).notNull(),
  state: jsonb().$type<Record<string, unknown>>().notNull(),
  revision: integer().notNull(),
}, (table) => [primaryKey({ columns: [table.ownerId, table.area] })]);

export const accountRecallChecks = pgTable('account_recall_checks', {
  ownerId: text('owner_id').notNull(),
  planStart: date('plan_start').notNull(),
  day: smallint().notNull(),
  item: text().notNull(),
}, (table) => [primaryKey({ columns: [table.ownerId, table.planStart, table.day, table.item] })]);
