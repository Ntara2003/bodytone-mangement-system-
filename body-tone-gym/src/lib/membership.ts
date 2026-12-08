import { todayISO } from './dates';
export type MemberStatus = 'active'|'frozen'|'cancelled';
export type Membership = { status: 'active'|'expired'|'cancelled'; startDate: string; endDate: string; paid?: boolean };
export type AccessReason = 'allowed'|'unknown_user'|'member_frozen'|'member_cancelled'|'no_membership'|'membership_expired'|'payment_outstanding'|'device_inactive'|'access_blocked';
export function canEnter(member: { status: MemberStatus; accessBlocked?: boolean } | null, memberships: Membership[], now = new Date(), graceDays = 0): { allow: boolean; reason: AccessReason } {
  if (!member) return { allow: false, reason: 'unknown_user' };
  if (member.status === 'frozen') return { allow: false, reason: 'member_frozen' };
  if (member.status === 'cancelled') return { allow: false, reason: 'member_cancelled' };
  if (member.accessBlocked) return { allow: false, reason: 'access_blocked' };
  const today = todayISO(now);
  const current = memberships.find(m => m.status === 'active' && m.startDate <= today && addGrace(m.endDate, graceDays) >= today);
  if (!current) return { allow: false, reason: memberships.some(m => m.status === 'active' || m.status === 'expired') ? 'membership_expired' : 'no_membership' };
  if (current.paid === false) return { allow: false, reason: 'payment_outstanding' };
  return { allow: true, reason: 'allowed' };
}
function addGrace(date: string, days: number): string { const d = new Date(`${date}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + Math.max(0, days)); return d.toISOString().slice(0,10); }
export function displayMembershipStatus(endDate: string, status: string, today = todayISO()): 'Active'|'Expiring'|'Overdue'|'Cancelled' { if (status === 'cancelled') return 'Cancelled'; if (endDate < today) return 'Overdue'; const days = Math.ceil((new Date(`${endDate}T12:00:00Z`).getTime() - new Date(`${today}T12:00:00Z`).getTime()) / 86400000); return days <= 7 ? 'Expiring' : 'Active'; }
