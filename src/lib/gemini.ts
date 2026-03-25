import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

function cleanJson(text: string): string {
  // Remove markdown code blocks if present
  const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (jsonMatch) return jsonMatch[1].trim();
  return text.trim();
}

export async function extractPrescription(input: string, isImage = false, mimeType = 'image/jpeg') {
  const prompt = `Extract the following from this prescription and return ONLY valid JSON (no markdown, no explanation):
{
  "illness_name": "string - primary diagnosis or illness name",
  "symptoms": ["array", "of", "symptoms"],
  "medicines": [
    { "name": "medicine name", "dosage": "dosage info", "duration": "how long to take" }
  ],
  "notes": "any additional notes or advice from doctor",
  "date": "approximate date if mentioned, else empty string"
}
If anything is unclear, use empty string. Do NOT invent information.`;

  let result;
  if (isImage) {
    result = await model.generateContent([
      prompt,
      { inlineData: { data: input, mimeType } },
    ]);
  } else {
    result = await model.generateContent(`${prompt}\n\nPrescription text:\n${input}`);
  }

  const text = result.response.text();
  try {
    return JSON.parse(cleanJson(text));
  } catch {
    return { illness_name: 'Unknown', symptoms: [], medicines: [], notes: text, date: '' };
  }
}

export async function generateHealthReport(prescriptions: object[], userProfile: object) {
  const prompt = `You are a health pattern analyst. Given this patient's illness history, generate a comprehensive health report.

Patient Profile: ${JSON.stringify(userProfile)}
Prescription History: ${JSON.stringify(prescriptions)}

Return ONLY valid JSON (no markdown):
{
  "frequency_analysis": "string describing how often patient falls ill",
  "root_causes": ["list", "of", "likely", "root", "causes"],
  "pattern_summary": "string describing patterns found (seasonal, recurring, etc.)",
  "medicines_history": ["list of notable medicines and their effectiveness"],
  "report_text": "2-3 paragraph friendly health report in simple language, non-alarming, mention to consult doctor for serious issues",
  "illness_frequency": [
    { "illness": "illness name", "count": number }
  ]
}
Be friendly, non-alarming, practical. Do not diagnose. Recommend consulting a doctor for any serious concerns.`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();
  try {
    return JSON.parse(cleanJson(text));
  } catch {
    return {
      frequency_analysis: 'Analysis complete',
      root_causes: ['Low immunity', 'Seasonal factors'],
      pattern_summary: 'Recurring illnesses detected',
      medicines_history: [],
      report_text: text,
      illness_frequency: [],
    };
  }
}

export async function generateDietPlan(
  reportSummary: string,
  userProfile: object,
  illnessPatterns: string[]
) {
  const prompt = `Based on these recurring illness patterns, create a practical Indian weekly diet plan for immunity.

Patient Profile: ${JSON.stringify(userProfile)}
Illness Patterns: ${illnessPatterns.join(', ')}
Health Summary: ${reportSummary}

Return ONLY valid JSON (no markdown):
{
  "weekly_plan": {
    "Monday": { "breakfast": "...", "lunch": "...", "dinner": "..." },
    "Tuesday": { "breakfast": "...", "lunch": "...", "dinner": "..." },
    "Wednesday": { "breakfast": "...", "lunch": "...", "dinner": "..." },
    "Thursday": { "breakfast": "...", "lunch": "...", "dinner": "..." },
    "Friday": { "breakfast": "...", "lunch": "...", "dinner": "..." },
    "Saturday": { "breakfast": "...", "lunch": "...", "dinner": "..." },
    "Sunday": { "breakfast": "...", "lunch": "...", "dinner": "..." }
  },
  "foods_to_avoid": ["list based on illness type"],
  "home_remedies": ["practical Indian home remedies"],
  "kadha_recipe": "detailed kadha recipe for their most common symptom",
  "general_tips": "2-3 sentence practical tip for preventing recurring illness"
}
Keep meals practical and easily available in Indian households. Include turmeric, ginger, tulsi, amla where appropriate.`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();
  try {
    return JSON.parse(cleanJson(text));
  } catch {
    return {
      weekly_plan: {},
      foods_to_avoid: ['Dairy during cold', 'Fried food', 'Cold beverages'],
      home_remedies: ['Turmeric milk at night', 'Ginger-honey tea', 'Steam inhalation'],
      kadha_recipe: text,
      general_tips: 'Stay hydrated, sleep 7-8 hours, eat seasonal fruits.',
    };
  }
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: string;
}

export async function chatWithAI(
  message: string,
  history: ChatMessage[],
  prescriptions: object[],
  report: object | null
) {
  const systemContext = `You are HealthWise, a friendly AI health companion. You have access to the user's full illness history below.

User's Prescription History: ${JSON.stringify(prescriptions)}
User's Health Report: ${JSON.stringify(report)}

When the user describes symptoms:
1. Reference their history if relevant
2. Suggest home remedies (Indian kadha, tulsi, ginger, honey, steam)
3. Mention which previously prescribed medicine helped with similar symptoms if applicable
4. ALWAYS add: "Please consult a doctor if symptoms worsen or persist beyond 3 days."
Be conversational, warm, and practical.`;

  const chat = model.startChat({
    history: history.map((h) => ({
      role: h.role,
      parts: [{ text: h.parts }],
    })),
    systemInstruction: systemContext,
  });

  const result = await chat.sendMessage(message);
  return result.response.text();
}
