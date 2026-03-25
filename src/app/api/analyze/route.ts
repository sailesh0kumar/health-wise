import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Prescription from '@/models/Prescription';
import User from '@/models/User';
import HealthReport from '@/models/HealthReport';
import DietPlan from '@/models/DietPlan';
import { generateHealthReport, generateDietPlan } from '@/lib/gemini';

const DEMO_USER_ID = process.env.DEMO_USER_ID || 'demo_user_001';

export async function POST() {
  try {
    await dbConnect();

    const [prescriptions, user] = await Promise.all([
      Prescription.find({ userId: DEMO_USER_ID }).sort({ date: -1 }),
      User.findOne({ userId: DEMO_USER_ID }),
    ]);

    if (prescriptions.length === 0) {
      return NextResponse.json({ error: 'No prescriptions found. Please add prescriptions first.' }, { status: 400 });
    }

    const userProfile = user
      ? { name: user.name, age: user.age, city: user.city, allergies: user.allergies, diet_type: user.diet_type }
      : { name: 'User', age: 25, city: 'India', allergies: [], diet_type: 'vegetarian' };

    const prescriptionData = prescriptions.map((p) => ({
      date: p.date,
      illness_name: p.illness_name,
      symptoms: p.symptoms,
      medicines: p.medicines,
      notes: p.notes,
    }));

    const reportData = await generateHealthReport(prescriptionData, userProfile);

    const report = await HealthReport.findOneAndUpdate(
      { userId: DEMO_USER_ID },
      {
        userId: DEMO_USER_ID,
        generated_at: new Date(),
        ...reportData,
      },
      { upsert: true, new: true }
    );

    const illnessPatterns = reportData.root_causes || [];
    const dietData = await generateDietPlan(reportData.pattern_summary || '', userProfile, illnessPatterns);

    const diet = await DietPlan.findOneAndUpdate(
      { userId: DEMO_USER_ID },
      {
        userId: DEMO_USER_ID,
        generated_at: new Date(),
        ...dietData,
      },
      { upsert: true, new: true }
    );

    return NextResponse.json({ success: true, report, diet });
  } catch (error) {
    console.error('Analyze error:', error);
    return NextResponse.json({ error: 'Failed to generate analysis' }, { status: 500 });
  }
}
