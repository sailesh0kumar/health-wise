import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Prescription from '@/models/Prescription';
import { extractPrescription } from '@/lib/gemini';

const DEMO_USER_ID = process.env.DEMO_USER_ID || 'demo_user_001';

export async function GET() {
  try {
    await dbConnect();
    const prescriptions = await Prescription.find({ userId: DEMO_USER_ID }).sort({ created_at: -1 });
    return NextResponse.json({ prescriptions });
  } catch (error) {
    console.error('Prescriptions GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch prescriptions' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();
    const { type, text, imageBase64, mimeType, date } = body;

    let extracted: {
      illness_name?: string;
      symptoms?: string[];
      medicines?: { name: string; dosage: string; duration: string }[];
      notes?: string;
    } = {};

    if (type === 'image' && imageBase64) {
      extracted = await extractPrescription(imageBase64, true, mimeType || 'image/jpeg');
    } else if (type === 'text' && text) {
      extracted = await extractPrescription(text, false);
    } else if (type === 'manual') {
      extracted = {
        illness_name: body.illness_name,
        symptoms: body.symptoms || [],
        medicines: body.medicines || [],
        notes: body.notes || '',
      };
    }

    const prescription = await Prescription.create({
      userId: DEMO_USER_ID,
      date: date || new Date().toISOString().split('T')[0],
      illness_name: extracted.illness_name || 'Unknown',
      symptoms: extracted.symptoms || [],
      medicines: extracted.medicines || [],
      notes: extracted.notes || '',
    });

    return NextResponse.json({ success: true, prescription });
  } catch (error) {
    console.error('Prescriptions POST error:', error);
    return NextResponse.json({ error: 'Failed to add prescription' }, { status: 500 });
  }
}
