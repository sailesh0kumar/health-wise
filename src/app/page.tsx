import Link from 'next/link';
import { Activity, Beaker, Brain, MessageSquare, Shield, Upload } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen hero-bg">
      <nav className="flex items-center justify-between p-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2 text-2xl font-bold tracking-tight">
          <Activity className="text-teal-400" />
          <span>Health<span className="text-teal-400">Wise</span></span>
        </div>
        <div className="flex gap-4">
          <Link href="/dashboard" className="text-slate-300 hover:text-white transition py-2 font-medium">Dashboard</Link>
          <Link href="/onboarding" className="btn-primary">Get Started</Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-20 text-center">
        <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 text-teal-300 text-sm font-semibold tracking-wide">
          An AI-powered personal health companion
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          Turn Scattered Prescriptions <br /> into <span className="gradient-text">Health Intelligence</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12">
          Frequent illness sufferer? Connect the dots across your illness history, understand root causes, and get personalized immunity-boosting diet plans utilizing advanced AI.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-24">
          <Link href="/add-prescription" className="btn-primary text-lg px-8 py-4 flex items-center justify-center gap-2">
            <Upload size={20} /> Upload Prescription
          </Link>
          <Link href="/dashboard" className="btn-secondary text-lg px-8 py-4 flex items-center justify-center gap-2">
            View Live Demo
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 text-left mt-20">
          <div className="glass-card p-8">
            <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center text-teal-400 mb-6">
              <Brain size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">AI Pattern Recognition</h3>
            <p className="text-slate-400">Neither you nor doctors track subtle patterns. We detect recurring triggers, weak immunity windows, and seasonal impacts based on your exact history.</p>
          </div>
          <div className="glass-card p-8 bg-gradient-to-br from-slate-800/50 to-blue-900/20 border-blue-500/20 text-white">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 mb-6">
              <Beaker size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Smart Diet Plans</h3>
            <p className="text-slate-300">Get personalized Indian dietary changes. Connect what you eat to how often you get sick. Curated Ayurvedic remedies (kadha, tulsi) and nutritional steps.</p>
          </div>
          <div className="glass-card p-8">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400 mb-6">
              <MessageSquare size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Contextual Chat</h3>
            <p className="text-slate-400">Ask "I have a cold in summer, what should I do?". Our AI provides advice backed strictly by your own extracted medical data and past efficacious medicines.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
