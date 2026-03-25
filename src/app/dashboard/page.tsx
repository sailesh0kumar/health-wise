'use client';

import { useState, useEffect, useRef } from 'react';
import { Activity, Shield, Droplet, Salad, MessageSquare, AlertTriangle, Send } from 'lucide-react';
import Link from 'next/link';

// Hackathon Demo Data
const DEMO_PRESCRIPTIONS = [
  { id: 1, illness: 'Viral Fever', date: 'Oct 2023', severity: 'Medium' },
  { id: 2, illness: 'Common Cold', date: 'Jan 2024', severity: 'Low' },
  { id: 3, illness: 'Allergic Cough', date: 'Mar 2024', severity: 'Low' },
  { id: 4, illness: 'Viral Fever', date: 'Jul 2024', severity: 'Medium' }
];

const DEMO_REPORT = {
  pattern_summary: "AI has detected a recurring vulnerability to upper respiratory tract infections, particularly during seasonal transitions (March, July, October). Your immune system shows lowered resistance to viral strains when environmental temperature fluctuates rapidly.\n\nMedicine Efficacy: Historical data shows Azithromycin 500mg resolved symptoms in 3 days, while Cetrizine was highly effective for the allergic cough.",
  root_causes: ["Low Immunity", "Vitamin D Deficiency", "Seasonal Allergy"],
  illness_frequency: [
    { illness: 'Viral Fever', count: 2 },
    { illness: 'Common Cold', count: 1 },
    { illness: 'Allergic Cough', count: 1 }
  ]
};

const DEMO_DIET = {
  weekly_plan: {
    'Daily Foundation': {
      breakfast: 'Warm oatmeal with almonds and half teaspoon turmeric powder.',
      lunch: 'Dal tadka with double garlic, spinach roti, and fresh yogurt.',
      dinner: 'Light vegetable dalia/khichdi with ginger-infused water.'
    }
  },
  foods_to_avoid: ['Cold dairy products (ice cream, cold milk)', 'Deep fried items during season change', 'Refined sugar which lowers immune response'],
  home_remedies: ['Tulsi, Ginger, and Black Pepper Kadha', 'Warm turmeric milk before bed', 'Steam inhalation with eucalyptus oil']
};

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  
  const [chatMessages, setChatMessages] = useState<{role:string, content:string}[]>([
    { role: 'assistant', content: "Hi! I'm your personalized HealthWise AI assistant. I have access to your full prescription history. How can I help?" }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simulate initial loading for effect
    setTimeout(() => setLoading(false), 800);
  }, []);

  const sendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || chatLoading) return;
    
    const msg = chatInput;
    setChatMessages((prev) => [...prev, { role: 'user', content: msg }]);
    setChatInput('');
    setChatLoading(true);

    // Mock contextual response
    setTimeout(() => {
      let reply = "I've analyzed your medical history. Considering your frequent viral fevers, I recommend strictly adhering to the Indian Kadha remedy in your diet plan and ensuring 8 hours of sleep.";
      if (msg.toLowerCase().includes('cold') || msg.toLowerCase().includes('summer')) {
        reply = "You had similar symptoms in April last year. Cetrizine + rest helped you recover quickly. However, since it's summer, avoid cold water and try warm turmeric milk tonight. Consult your doctor if symptoms persist for 3 days.";
      }
      setChatMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
      setChatLoading(false);
    }, 1200);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  if (loading) {
    return (
      <div className="min-h-screen hero-bg flex flex-col items-center justify-center text-white">
        <Activity size={48} className="text-teal-400 animate-pulse mb-6" />
        <h2 className="text-2xl font-bold">AI Brain Processing Records...</h2>
        <p className="text-slate-400 mt-2">Connecting dots between your previous prescriptions.</p>
      </div>
    );
  }

  const report = DEMO_REPORT;
  const diet = DEMO_DIET;
  const prescriptions = DEMO_PRESCRIPTIONS;
  const freq = report.illness_frequency;

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200">
      {/* Header */}
      <header className="bg-[#1e293b]/50 border-b border-white/5 py-4 px-8 sticky top-0 z-50 backdrop-blur-md flex justify-between items-center">
        <div className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <Activity className="text-teal-400" />
          <span>Health<span className="text-teal-400">Wise</span> Memory</span>
        </div>
        <Link href="/add-prescription" className="btn-secondary py-2 text-sm">Add New Entry</Link>
      </header>

      <div className="max-w-7xl mx-auto p-6 md:p-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Column (Main Report & Frequency) */}
        <div className="lg:col-span-3 space-y-8">
          
          <div className="flex flex-col md:flex-row gap-6 mb-8">
            <div className="glass-card p-6 flex-1 border-teal-500/20 shadow-lg shadow-teal-500/5">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2"><Shield size={16} className="text-teal-400"/> AI Health Report</h3>
              <p className="text-3xl font-extrabold mb-4">{prescriptions.length} Records Analyzed</p>
              <div className="text-slate-300 leading-relaxed max-w-2xl whitespace-pre-wrap">
                {report.pattern_summary}
              </div>
            </div>

            <div className="glass-card p-6 md:w-64 border-blue-500/20 shadow-lg shadow-blue-500/5">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2"><AlertTriangle size={16} className="text-blue-400"/> Frequency Chart</h3>
              <div className="space-y-5">
                {freq.map((f, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-bold text-slate-200">{f.illness}</span>
                      <span className="text-teal-400 font-bold">{f.count}x</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden shadow-inner">
                      <div className="bg-gradient-to-r from-teal-400 to-blue-500 h-2 rounded-full" style={{width: `${Math.min((f.count / prescriptions.length)*100, 100)}%`}}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-card p-6 border-amber-500/20 shadow-lg shadow-amber-500/5">
            <h3 className="text-amber-400 font-bold tracking-widest uppercase text-xs mb-4">Hypothesized Root Causes</h3>
            <div className="flex flex-wrap gap-3">
              {report.root_causes.map((c, i) => (
                <span key={i} className="bg-amber-400/10 text-amber-300 border border-amber-400/20 px-4 py-1.5 rounded-full text-sm font-bold shadow-sm">{c}</span>
              ))}
            </div>
          </div>

          {/* AI Chat Interface */}
          <div className="glass-card p-0 overflow-hidden flex flex-col h-[500px]">
            <div className="bg-slate-800/80 p-5 border-b border-white/5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center"><MessageSquare size={18} /></div>
              <h3 className="font-bold text-lg">Contextual AI Chat</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {chatMessages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-2xl p-4 text-[15px] shadow-md ${m.role === 'user' ? 'bg-gradient-to-br from-teal-500 to-blue-600 text-white rounded-br-sm' : 'bg-slate-800 text-slate-200 border border-white/5 leading-relaxed rounded-bl-sm'}`}>
                    {m.content}
                  </div>
                </div>
              ))}
              {chatLoading && (
                <div className="flex justify-start">
                  <div className="bg-slate-800 border border-white/5 px-5 py-4 rounded-2xl rounded-bl-sm shadow-md flex gap-1.5 items-center">
                    <span className="w-2.5 h-2.5 rounded-full bg-teal-500/50 animate-bounce"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-teal-500/50 animate-bounce delay-100"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-teal-500/50 animate-bounce delay-200"></span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
            <form onSubmit={sendChat} className="p-4 bg-slate-800/80 border-t border-white/5 flex gap-3 items-center">
              <input type="text" className="input-dark flex-1 border-white/10 text-[15px]" placeholder="e.g. I have a cold in summer, what should I do?" value={chatInput} onChange={e => setChatInput(e.target.value)} disabled={chatLoading} />
              <button type="submit" disabled={chatLoading} className="bg-teal-500 hover:bg-teal-400 disabled:bg-teal-500/50 text-slate-900 rounded-xl px-6 py-3 font-bold transition flex items-center gap-2 shadow-lg shadow-teal-500/20">
                <Send size={18} />
              </button>
            </form>
          </div>

        </div>

        {/* Right Sidebar (Diet Plan) */}
        <div className="space-y-6 lg:col-span-1">
          <div className="glass-card p-6 bg-gradient-to-b from-slate-800/80 to-slate-900 border-purple-500/20 shadow-xl shadow-purple-500/5">
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2 mb-8">
              <Salad className="text-purple-400" /> Smart Diet Plan
            </h2>
            
            <div className="space-y-4 mb-8">
              {Object.keys(diet.weekly_plan).map((day) => (
                <div key={day} className="bg-slate-800/50 p-5 rounded-xl border border-white/5 shadow-inner">
                  <h4 className="font-bold text-teal-400 text-xs uppercase tracking-widest mb-4 border-b border-white/5 pb-2">{day}</h4>
                  <div className="space-y-4 text-[13px]">
                    <div><strong className="text-slate-400 block text-xs uppercase tracking-wider mb-1">Breakfast</strong><span className="text-slate-200 block font-medium leading-relaxed">{diet.weekly_plan[day as 'Daily Foundation'].breakfast}</span></div>
                    <div><strong className="text-slate-400 block text-xs uppercase tracking-wider mb-1">Lunch</strong><span className="text-slate-200 block font-medium leading-relaxed">{diet.weekly_plan[day as 'Daily Foundation'].lunch}</span></div>
                    <div><strong className="text-slate-400 block text-xs uppercase tracking-wider mb-1">Dinner</strong><span className="text-slate-200 block font-medium leading-relaxed">{diet.weekly_plan[day as 'Daily Foundation'].dinner}</span></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mb-8">
              <h4 className="text-red-400 font-bold uppercase tracking-widest text-[11px] mb-3 px-1 flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-400"></div> Foods to Avoid</h4>
              <ul className="space-y-2">
                {diet.foods_to_avoid.map((f, i) => (
                  <li key={i} className="bg-red-500/10 text-red-200 px-4 py-2.5 rounded-xl text-xs font-medium border border-red-500/10 shadow-sm leading-relaxed">{f}</li>
                ))}
              </ul>
            </div>

            <div className="mb-6">
              <h4 className="text-emerald-400 font-bold uppercase tracking-widest text-[11px] mb-3 px-1 flex items-center gap-2"><Droplet size={14} className="text-emerald-400"/> Ayurvedic Remedies</h4>
              <ul className="space-y-2">
                {diet.home_remedies.map((f, i) => (
                  <li key={i} className="bg-emerald-500/10 text-emerald-200 px-4 py-2.5 rounded-xl text-xs font-medium border border-emerald-500/10 shadow-sm leading-relaxed">{f}</li>
                ))}
              </ul>
            </div>

            <div className="text-[11px] text-slate-500 border-t border-white/5 pt-5 mt-6 leading-relaxed italic text-center">
              "Diet derived entirely from recurring symptom triggers in your medical history."
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
