import { and, eq, gte, lte } from 'drizzle-orm';
import { db } from '@/db';
import { accessEvents, checkins, devices, members, memberships, payments } from '@/db/schema';
import { canEnter } from '@/lib/membership';
import { nowISO, todayISO } from '@/lib/dates';
export async function processScan(deviceSerial: string, biometricUserId: number, occurredAt = new Date()) {
  const device = await db.select().from(devices).where(eq(devices.serialNumber,deviceSerial)).get();
  if (!device || !device.active) return { allow:false, reason:'device_inactive' as const, memberId:null };
  await db.update(devices).set({ lastSeenAt: nowISO() }).where(eq(devices.id,device.id));
  const member = await db.select().from(members).where(eq(members.biometricUserId,biometricUserId)).get();
  const memberMemberships = member ? await db.select().from(memberships).where(eq(memberships.memberId,member.id)).all() : [];
  const today = todayISO(occurredAt);
  const eligible = [];
  for (const m of memberMemberships) {
    const paymentRows = await db.select().from(payments).where(and(eq(payments.memberId,member!.id), eq(payments.membershipId,m.id))).all();
    eligible.push({ status:m.status, startDate:m.startDate, endDate:m.endDate, paid:paymentRows.length > 0 });
  }
  const decision = canEnter(member ? { status:member.status, accessBlocked:member.accessBlocked } : null, eligible, occurredAt, 0);
  const reason = decision.reason === 'allowed' && !eligible.some(m => m.startDate <= today && m.endDate >= today && m.paid) ? 'payment_outstanding' : decision.reason;
  const allow = decision.allow && reason === 'allowed';
  await db.insert(accessEvents).values({ deviceId:device.id, memberId:member?.id ?? null, biometricUserId, occurredAt:occurredAt.toISOString(), result:allow?'allowed':'denied', reason });
  if (allow && member) {
    const since = new Date(occurredAt.getTime() - 2*60*60*1000).toISOString();
    const recent = await db.select().from(checkins).where(and(eq(checkins.memberId,member.id), gte(checkins.checkedInAt,since))).get();
    if (!recent) await db.insert(checkins).values({ memberId:member.id, checkedInAt:occurredAt.toISOString(), recordedByUserId:null });
  }
  return { allow, reason, memberId:member?.id ?? null };
}
