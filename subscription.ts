import { db, tgUsersTable, tgUsageTable } from "../db/index.js";
import { eq, and, sql } from "drizzle-orm";
import { logger } from "./logger.js";

export const FREE_DAILY_LIMIT = 15;
const OWNER_TG_ID = Number(process.env["OWNER_TG_ID"] ?? "0");

export const PLANS = {
  "1m": { label: "1 oy", months: 1, stars: 250, usd: 5 },
  "3m": { label: "3 oy", months: 3, stars: 750, usd: 15 },
  "12m": { label: "1 yil", months: 12, stars: 1750, usd: 35 },
} as const;

export type PlanKey = keyof typeof PLANS;

export async function upsertUser(tgId: number, firstName?: string, username?: string) {
  await db
    .insert(tgUsersTable)
    .values({ tgId, firstName: firstName ?? null, username: username ?? null })
    .onConflictDoNothing();
}

export async function getUserStatus(tgId: number) {
  if (tgId === OWNER_TG_ID) {
    return { isPro: true, isOwner: true, proUntil: null, planType: "owner", usedToday: 0, remaining: 9999 };
  }

  const [user] = await db.select().from(tgUsersTable).where(eq(tgUsersTable.tgId, tgId));
  const today = new Date().toISOString().slice(0, 10);
  const [usage] = await db.select().from(tgUsageTable)
    .where(and(eq(tgUsageTable.tgId, tgId), eq(tgUsageTable.date, today)));

  const usedToday = usage?.count ?? 0;
  const isPro = !!user?.isPro && !!user.proUntil && user.proUntil > new Date();

  return {
    isPro,
    isOwner: false,
    proUntil: user?.proUntil ?? null,
    planType: user?.planType ?? null,
    usedToday,
    remaining: isPro ? 9999 : Math.max(0, FREE_DAILY_LIMIT - usedToday),
  };
}

export async function consumeTranslation(tgId: number) {
  const status = await getUserStatus(tgId);
  if (status.isOwner || status.isPro) return { allowed: true, remaining: 9999, isPro: true };
  if (status.usedToday >= FREE_DAILY_LIMIT) return { allowed: false, remaining: 0, isPro: false };

  const today = new Date().toISOString().slice(0, 10);
  await db
    .insert(tgUsageTable)
    .values({ tgId, date: today, count: 1 })
    .onConflictDoUpdate({
      target: [tgUsageTable.tgId, tgUsageTable.date],
      set: { count: sql`${tgUsageTable.count} + 1` },
    });

  const newUsed = status.usedToday + 1;
  return { allowed: true, remaining: Math.max(0, FREE_DAILY_LIMIT - newUsed), isPro: false };
}

export async function grantPro(tgId: number, plan: PlanKey) {
  const months = PLANS[plan].months;
  const proUntil = new Date();
  proUntil.setMonth(proUntil.getMonth() + months);

  await db
    .insert(tgUsersTable)
    .values({ tgId, isPro: true, proUntil, planType: plan })
    .onConflictDoUpdate({
      target: tgUsersTable.tgId,
      set: { isPro: true, proUntil, planType: plan },
    });

  logger.info({ tgId, plan, proUntil }, "Pro granted");
}
