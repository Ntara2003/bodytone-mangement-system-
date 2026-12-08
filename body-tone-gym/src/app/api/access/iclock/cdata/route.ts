import { NextRequest, NextResponse } from 'next/server';
import { ZktecoPushAdapter } from '@/lib/access/zkteco-push-adapter';
import { db } from '@/db'; import { devices } from '@/db/schema'; import { eq } from 'drizzle-orm'; import { processScan } from '@/lib/access/service';
export async function POST(req:NextRequest){try{const event=await new ZktecoPushAdapter().parseEvent(req);const device=await db.select().from(devices).where(eq(devices.serialNumber,event.deviceSerial)).get();if(!device||!device.active)return new NextResponse('ERROR: device inactive',{status:401});const result=await processScan(event.deviceSerial,event.biometricUserId,event.occurredAt);return new NextResponse(result.allow?'OK':'DENIED',{status:200});}catch{return new NextResponse('ERROR',{status:400});}}
export async function GET(){return new NextResponse('OK');}
