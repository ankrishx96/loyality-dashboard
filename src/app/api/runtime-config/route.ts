import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    NEXT_PUBLIC_PULSE_ASSIST_URL: process.env.NEXT_PUBLIC_PULSE_ASSIST_URL || 'https://pulse-assist.fieldassist.io',
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'https://pulse-analytics-api.fieldassist.io',
  });
}

export const dynamic = 'force-dynamic';
