import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireUser } from '@/lib/auth';
import { processScan } from '@/lib/access/service';
const schema=z.object({deviceSerial:z.string().min(1),biometricUserId:z.coerce.number().int().positive()});
export async function POST(req:NextRequest){try{await requireUser();const body=schema.safeParse(await req.json());if(!body.success)return NextResponse.json({error:'Enter a valid biometric user ID.'},{status:400});const result=await processScan(body.data.deviceSerial,body.data.biometricUserId);return NextResponse.json(result);}catch{return NextResponse.json({error:'Could not process scan.'},{status:401});}}
