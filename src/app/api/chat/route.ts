import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import ChatMessage from '@/models/ChatMessage';
import Prescription from '@/models/Prescription';
import HealthReport from '@/models/HealthReport';
import { chatWithAI } from '@/lib/gemini';

const DEMO_USER_ID = process.env.DEMO_USER_ID || 'demo_user_001';

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const { message } = await req.json();

    const [prescriptions, report, recentMessages] = await Promise.all([
      Prescription.find({ userId: DEMO_USER_ID }).sort({ date: -1 }).limit(10),
      HealthReport.findOne({ userId: DEMO_USER_ID }),
      ChatMessage.find({ userId: DEMO_USER_ID }).sort({ timestamp: -1 }).limit(10),
    ]);

    const history = recentMessages
      .reverse()
      .map((m) => ({ role: m.role as 'user' | 'model', parts: m.content }));

    const prescriptionData = prescriptions.map((p) => ({
      date: p.date,
      illness_name: p.illness_name,
      symptoms: p.symptoms,
      medicines: p.medicines,
    }));

    const aiResponse = await chatWithAI(
      message,
      history,
      prescriptionData,
      report ? report.toObject() : null
    );

    await ChatMessage.insertMany([
      { userId: DEMO_USER_ID, role: 'user', content: message },
      { userId: DEMO_USER_ID, role: 'assistant', content: aiResponse },
    ]);

    return NextResponse.json({ response: aiResponse });
  } catch (error) {
    console.error('Chat error:', error);
    return NextResponse.json({ error: 'Failed to get AI response' }, { status: 500 });
  }
}

export async function GET() {
  try {
    await dbConnect();
    const messages = await ChatMessage.find({ userId: DEMO_USER_ID })
      .sort({ timestamp: 1 })
      .limit(50);
    return NextResponse.json({ messages });
  } catch (error) {
    console.error('Chat GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch chat history' }, { status: 500 });
  }
}
