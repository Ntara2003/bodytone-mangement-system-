import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { db } from '@/db';
import { users } from '@/db/schema';
import { eq } from 'drizzle-orm';
const secret = new TextEncoder().encode(process.env.SESSION_SECRET ?? 'development-only-change-this-secret-32-chars');
export type SessionUser = { id: number; name: string; email: string; role: 'owner'|'staff' };
export async function createSession(user: SessionUser) { const token = await new SignJWT(user).setProtectedHeader({ alg:'HS256' }).setIssuedAt().setExpirationTime('12h').sign(secret); (await cookies()).set('btg_session', token, { httpOnly:true, secure:process.env.NODE_ENV === 'production', sameSite:'lax', path:'/', maxAge:43200 }); }
export async function getSession(): Promise<SessionUser|null> { const token = (await cookies()).get('btg_session')?.value; if (!token) return null; try { const { payload } = await jwtVerify(token, secret); return payload as unknown as SessionUser; } catch { return null; } }
export async function requireUser(role?: 'owner'|'staff') { const user = await getSession(); if (!user || (role === 'owner' && user.role !== 'owner')) throw new Error('Unauthorised'); return user; }
export async function verifyPassword(email: string, password: string) { const user = await db.select().from(users).where(eq(users.email,email)).get(); if (!user || !user.active) return null; const bcrypt = await import('bcryptjs'); if (!await bcrypt.compare(password,user.passwordHash)) return null; return { id:user.id,name:user.name,email:user.email,role:user.role } as SessionUser; }
