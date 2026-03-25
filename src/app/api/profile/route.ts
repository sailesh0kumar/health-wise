import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

const DEMO_USER_ID = process.env.DEMO_USER_ID || 'demo_user_001';

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();
    const { name, age, city, allergies, diet_type, sleep_hours, activity_level } = body;

    const user = await User.findOneAndUpdate(
      { userId: DEMO_USER_ID },
      { userId: DEMO_USER_ID, name, age, city, allergies, diet_type, sleep_hours, activity_level },
      { upsert: true, new: true }
    );

    return NextResponse.json({ success: true, user });
  } catch (error) {
    console.error('Profile error:', error);
    return NextResponse.json({ error: 'Failed to save profile' }, { status: 500 });
  }
}

export async function GET() {
  try {
    await dbConnect();
    const user = await User.findOne({ userId: DEMO_USER_ID });
    return NextResponse.json({ user });
  } catch (error) {
    console.error('Profile error:', error);
    return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 });
  }
}
