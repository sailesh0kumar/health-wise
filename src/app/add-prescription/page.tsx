'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FileText, Type, Image as ImageIcon, CheckCircle, Upload } from 'lucide-react';

export default function AddPrescriptionPage() {
  const router = useRouter();
  const [tab, setTab] = useState<'manual'|'text'|'image'>('manual');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const [form, setForm] = useState({ date: new Date().toISOString().split('T')[0], illness_name: '', symptoms: '', medicines: '', notes: '' });
  const [textInput, setTextInput] = useState('');
  const [imageBase64, setImageBase64] = useState('');

  const submit = async () => {
    setLoading(true);
    // Simulate API delay for prototype
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => router.push('/dashboard'), 1500);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200">
      <main className="max-w-3xl mx-auto py-20 px-6">
        <h1 className="text-4xl font-extrabold text-white mb-4 text-center">Add Past Prescription</h1>
        <p className="text-slate-400 text-center mb-10 max-w-xl mx-auto">Upload a photo, paste text, or enter manually to teach the AI about your history.</p>

        {success && (
          <div className="bg-emerald-500/10 border border-emerald-500/50 text-emerald-400 p-4 rounded-xl flex items-center gap-3 mb-8">
            <CheckCircle size={20} /> Record saved successfully. Our AI engine is updating your profile...
          </div>
        )}

        <div className="glass-card mb-6">
          <div className="flex border-b border-white/10">
            {[ { id: 'manual', l: 'Manual', i: Type }, { id: 'text', l: 'Text OCR', i: FileText }, { id: 'image', l: 'Image Vision', i: ImageIcon } ].map((t) => (
              <button key={t.id} onClick={() => setTab(t.id as any)} className={`flex-1 py-4 flex justify-center gap-2 items-center font-bold transition-all ${tab === t.id ? 'text-teal-400 border-b-2 border-teal-400 bg-teal-400/5' : 'text-slate-500 hover:text-slate-300'}`}>
                <t.i size={18} /> {t.l}
              </button>
            ))}
          </div>

          <div className="p-8">
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-400 mb-2">Record Date</label>
              <input type="date" className="input-dark bg-slate-800/50 w-full sm:w-auto" value={form.date} onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))} />
            </div>

            {tab === 'manual' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-400 mb-2">Primary Diagnosis / Illness</label>
                  <input className="input-dark" placeholder="e.g. Dengue, Cold..." value={form.illness_name} onChange={(e) => setForm(p => ({ ...p, illness_name: e.target.value }))} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-400 mb-2">Symptoms (comma separated)</label>
                  <input className="input-dark" placeholder="e.g. high fever, body pain" value={form.symptoms} onChange={(e) => setForm(p => ({ ...p, symptoms: e.target.value }))} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-400 mb-2">Medicines Prescribed</label>
                  <textarea className="input-dark h-24" placeholder="Paracetamol 650mg, etc." value={form.medicines} onChange={(e) => setForm(p => ({ ...p, medicines: e.target.value }))} />
                </div>
                <button className="btn-primary w-full mt-4" onClick={submit} disabled={loading}>{loading ? 'Saving...' : 'Save Diagnosis'}</button>
              </div>
            )}

            {tab === 'text' && (
              <div className="space-y-4">
                <textarea className="input-dark h-48 font-mono text-sm" placeholder="Paste raw prescription text..." value={textInput} onChange={(e) => setTextInput(e.target.value)} />
                <button className="btn-primary w-full mt-4" onClick={submit} disabled={loading || !textInput.trim()}>{loading ? 'Extracting via AI...' : 'Extract & Save'}</button>
              </div>
            )}

            {tab === 'image' && (
              <div className="space-y-4">
                <div onDragOver={(e) => { e.preventDefault(); setDragOver(true); }} onDragLeave={() => setDragOver(false)} onDrop={(e) => { e.preventDefault(); setDragOver(false); }} className={`border-2 border-dashed rounded-xl p-16 text-center cursor-pointer transition ${dragOver ? 'border-teal-400 bg-teal-400/5' : 'border-slate-600 hover:border-slate-500 bg-slate-800/50'}`}>
                  <Upload className={`mx-auto mb-4 ${imageBase64 ? 'text-teal-400' : 'text-slate-500'}`} size={48} />
                  <h3 className="font-bold text-slate-300 mb-2">{imageBase64 ? 'Image Ready for AI Analysis' : 'Upload Prescription Scan'}</h3>
                </div>
                <button className="btn-primary w-full mt-4" onClick={submit}>{loading ? 'Running Vision Core...' : 'Analyze Image'}</button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
