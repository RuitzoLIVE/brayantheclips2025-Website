import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// TODO: Add your tables here

/**
 * Comments table for native community interaction.
 * Supports public comments linked to authenticated users.
 */
export const comments = mysqlTable("comments", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  userName: varchar("userName", { length: 255 }).notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Comment = typeof comments.$inferSelect;
export type InsertComment = typeof comments.$inferInsert;

/**
 * Custom clips managed exclusively through the Admin Suite.
 */
export const customClips = mysqlTable("custom_clips", {
  id: int("id").autoincrement().primaryKey(),
  platform: varchar("platform", { length: 32 }).notNull(),
  title: text("title").notNull(),
  url: text("url").notNull(),
  thumbnail: text("thumbnail"),
  duration: varchar("duration", { length: 16 }),
  date: varchar("date", { length: 64 }).notNull(),
  category: varchar("category", { length: 32 }),
  description: text("description"),
  metricLabel: varchar("metricLabel", { length: 32 }).notNull(),
  metricValue: int("metricValue").notNull(),
  createdBy: varchar("createdBy", { length: 255 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type CustomClip = typeof customClips.$inferSelect;
export type InsertCustomClip = typeof customClips.$inferInsert;

/**
 * Authorized collaborators who can access the admin suite alongside the owner.
 */
export const adminCollaborators = mysqlTable("admin_collaborators", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  addedBy: varchar("addedBy", { length: 255 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type AdminCollaborator = typeof adminCollaborators.$inferSelect;
export type InsertAdminCollaborator = typeof adminCollaborators.$inferInsert;

/**
 * Static clips hidden/deleted by admin suite.
 */
export const hiddenClips = mysqlTable("hidden_clips", {
  id: int("id").autoincrement().primaryKey(),
  clipId: varchar("clipId", { length: 128 }).notNull().unique(),
  title: text("title").notNull(),
  platform: varchar("platform", { length: 32 }).notNull(),
  hiddenBy: varchar("hiddenBy", { length: 255 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type HiddenClip = typeof hiddenClips.$inferSelect;
export type InsertHiddenClip = typeof hiddenClips.$inferInsert;

/**
 * Global audit log for administrative actions (deletions and restorations).
 */
export const adminAuditLogs = mysqlTable("admin_audit_logs", {
  id: int("id").autoincrement().primaryKey(),
  action: varchar("action", { length: 32 }).notNull(), // "added" | "deleted" | "restored"
  clipTitle: text("clipTitle").notNull(),
  platform: varchar("platform", { length: 32 }).notNull(),
  adminName: varchar("adminName", { length: 255 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type AdminAuditLog = typeof adminAuditLogs.$inferSelect;
export type InsertAdminAuditLog = typeof adminAuditLogs.$inferInsert;
