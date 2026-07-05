import { pgTable, bigint, text, boolean, timestamp, serial, date, integer, unique } from "drizzle-orm/pg-core";

export const tgUsersTable = pgTable("tg_users", {
  tgId: bigint("tg_id", { mode: "number" }).primaryKey(),
  username: text("username"),
  firstName: text("first_name"),
  isPro: boolean("is_pro").notNull().default(false),
  proUntil: timestamp("pro_until", { withTimezone: true }),
  planType: text("plan_type"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const tgUsageTable = pgTable("tg_usage", {
  id: serial("id").primaryKey(),
  tgId: bigint("tg_id", { mode: "number" }).notNull(),
  date: date("date").notNull(),
  count: integer("count").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [unique("tg_usage_tg_id_date_unique").on(t.tgId, t.date)]);

export const tgPaymentsTable = pgTable("tg_payments", {
  id: serial("id").primaryKey(),
  tgId: bigint("tg_id", { mode: "number" }).notNull(),
  planType: text("plan_type").notNull(),
  currency: text("currency").notNull(),
  amount: integer("amount").notNull(),
  provider: text("provider").notNull(),
  status: text("status").notNull().default("pending"),
  providerPaymentId: text("provider_payment_id"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
