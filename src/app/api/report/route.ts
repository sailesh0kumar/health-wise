import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import HealthReport from '@/models/HealthReport';

const DEMO_USER_ID = process.env.DEMO_USER_ID || 'demo_user_001';

export async function GET() {
  try {
    await dbConnect();
    const report = await HealthReport.findOne({ userId: DEMO_USER_ID }).sort({ generated_at: -1 });
    return NextResponse.json({ report });
  } catch (error) {
    console.error('Report GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch report' }, { status: 500 });
  }
}
