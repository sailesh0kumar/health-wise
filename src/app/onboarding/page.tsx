'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Activity } from 'lucide-react';

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', age: '', city: '', allergies: '', diet_type: 'vegetarian', sleep_hours: '7', activity_level: 'moderate' });

  const submit = async () => {
    setLoading(true);
    try {
      await fetch('/api/profile', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, age: parseInt(form.age), sleep_hours: parseFloat(form.sleep_hours), allergies: form.allergies.split(',').map(a => a.trim()).filter(Boolean) }) });
      router.push('/add-prescription');
    } catch { } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen hero-bg flex flex-col items-center py-20 px-6 text-white">
      <div className="flex items-center gap-2 text-2xl font-bold tracking-tight mb-8">
        <Activity className="text-teal-400" />
        <span>Health<span className="text-teal-400">Wise</span> Profile</span>
      </div>

      <div className="w-full max-w-lg glass-card p-10">
        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map(s => <div key={s} className={`h-2 flex-1 rounded-full transition-colors ${step >= s ? 'bg-teal-400' : 'bg-slate-700'}`}></div>)}
        </div>

        {step === 1 && (
          <div className="space-y-4 animate-fade-in">
            <h2 className="text-2xl font-bold mb-6 text-slate-200">Basic Demographics</h2>
            <input className="input-dark placeholder-slate-500" placeholder="Full Name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
            <div className="flex gap-4">
              <input type="number" className="input-dark placeholder-slate-500" placeholder="Age" value={form.age} onChange={e => setForm(p => ({ ...p, age: e.target.value }))} />
              <input className="input-dark placeholder-slate-500" placeholder="City" value={form.city} onChange={e => setForm(p => ({ ...p, city: e.target.value }))} />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 animate-fade-in">
            <h2 className="text-2xl font-bold mb-6 text-slate-200">Medical Baseline</h2>
            <div>
              <label className="text-sm font-semibold text-slate-400 block mb-2">Known Allergies</label>
              <input className="input-dark placeholder-slate-500" placeholder="e.g. dust, penicillin (comma separated)" value={form.allergies} onChange={e => setForm(p => ({ ...p, allergies: e.target.value }))} />
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-400 block mb-2">Dietary Framework</label>
              <select className="input-dark" value={form.diet_type} onChange={e => setForm(p => ({ ...p, diet_type: e.target.value }))}>
                <option value="vegetarian">Vegetarian</option><option value="non-vegetarian">Non-Vegetarian</option><option value="vegan">Vegan</option><option value="eggetarian">Eggetarian</option>
              </select>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 animate-fade-in">
            <h2 className="text-2xl font-bold mb-6 text-slate-200">Lifestyle Profile</h2>
            <div>
              <label className="text-sm font-semibold text-slate-400 block mb-2">Sleep Average</label>
              <select className="input-dark" value={form.sleep_hours} onChange={e => setForm(p => ({ ...p, sleep_hours: e.target.value }))}>
                {[4,5,6,7,8,9,10].map(h => <option key={h} value={h}>{h} hours / night</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-400 block mb-2">Activity Level</label>
              <select className="input-dark" value={form.activity_level} onChange={e => setForm(p => ({ ...p, activity_level: e.target.value }))}>
                <option value="sedentary">Sedentary (desk job)</option><option value="light">Light Activity</option><option value="moderate">Moderate Exercise</option><option value="active">Highly Active</option>
              </select>
            </div>
          </div>
        )}

        <div className="flex gap-4 mt-10">
          {step > 1 && <button onClick={() => setStep(step - 1)} className="btn-secondary w-full">Back</button>}
          {step < 3 ? (
            <button onClick={() => setStep(step + 1)} className="btn-primary w-full" disabled={step===1 && (!form.name || !form.age)}>Continue</button>
          ) : (
            <button onClick={submit} className="btn-primary w-full" disabled={loading}>{loading ? 'Saving Profile...' : 'Complete Setup'}</button>
          )}
        </div>
      </div>
    </div>
  );
}
