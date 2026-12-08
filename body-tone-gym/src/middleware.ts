import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
const secret = new TextEncoder().encode(process.env.SESSION_SECRET ?? 'development-only-change-this-secret-32-chars');
export async function middleware(req: NextRequest) { if (req.nextUrl.pathname.startsWith('/login') || req.nextUrl.pathname.startsWith('/api/access/')) return NextResponse.next(); const token = req.cookies.get('btg_session')?.value; if (!token) return NextResponse.redirect(new URL('/login',req.url)); try { await jwtVerify(token,secret); return NextResponse.next(); } catch { return NextResponse.redirect(new URL('/login',req.url)); } }
export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] };
