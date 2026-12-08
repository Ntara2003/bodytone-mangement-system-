import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createHash, timingSafeEqual } from 'node:crypto';
import { db } from '@/db';
import { devices } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { processScan } from '@/lib/access/service';
const schema = z.object({ deviceSerial:z.string().min(1).max(100), biometricUserId:z.number().int().positive() });
export async function POST(req: NextRequest) { const parsed = schema.safeParse(await req.json().catch(()=>null)); if (!parsed.success) return NextResponse.json({allow:false,reason:'invalid_request'},{status:400}); const device = await db.select().from(devices).where(eq(devices.serialNumber,parsed.data.deviceSerial)).get(); const provided = req.headers.get('x-device-secret') ?? ''; if (!device || !device.active) return NextResponse.json({allow:false,reason:'device_inactive'},{status:401}); const a=Buffer.from(createHash('sha256').update(provided).digest('hex')); const b=Buffer.from(device.secretHash); if (a.length!==b.length || !timingSafeEqual(a,b)) return NextResponse.json({allow:false,reason:'unauthorised_device'},{status:401}); const result = await processScan(parsed.data.deviceSerial,parsed.data.biometricUserId); return NextResponse.json({allow:result.allow,reason:result.reason}); }
