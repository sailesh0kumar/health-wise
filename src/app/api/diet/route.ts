import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import DietPlan from '@/models/DietPlan';

const DEMO_USER_ID = process.env.DEMO_USER_ID || 'demo_user_001';

export async function GET() {
  try {
    await dbConnect();
    const diet = await DietPlan.findOne({ userId: DEMO_USER_ID }).sort({ generated_at: -1 });
    return NextResponse.json({ diet });
  } catch (error) {
    console.error('Diet GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch diet plan' }, { status: 500 });
  }
}
