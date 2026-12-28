// src/components/ContactSection.tsx
// Editorial contact / service inquiry section targeting jdutechlabs@gmail.com

import { useState } from 'react';
import { useToast } from '../hooks/useToast';
import { Mail, Copy, Send } from 'lucide-react';

const SERVICE_TYPES = [
  'Bulk Tech Order',
  'Custom PC/Solar Setup',
  'Pi Payment Inquiry',
  'Repair/Warranty',
] as const;

type ServiceType = typeof SERVICE_TYPES[number];

export default function ContactSection() {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<ServiceType>('Bulk Tech Order');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');

  const summary = `Name: ${name || '(not provided)'}\nPhone/Pi Username: ${phone || '(not provided)'}\nService: ${service}\nPreferred Date: ${date || '(flexible)'}\nNotes: ${notes || '(none)'}`;

  const mailtoHref = `mailto:jdutechlabs@gmail.com?subject=${encodeURIComponent(`JDU Tech Hall – ${service}`)}&body=${encodeURIComponent(summary)}`;

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      showToast('Summary copied to clipboard', 'success');
    } catch {
      showToast('Copy failed — select manually', 'error');
    }
  };

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mt-8" id="contact">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Value strip */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-lg font-bold text-white">Why Reach Out?</h3>
          {[
            { title: 'Bulk Discounts', desc: 'Orders of 5+ units unlock negotiated pricing.' },
            { title: 'Custom Builds', desc: 'Spec out your ideal rig or solar setup.' },
            { title: 'Warranty Support', desc: 'Fast-track repairs for sealed-carton items.' },
          ].map((v) => (
            <div key={v.title} className="p-4 rounded-lg bg-slate-800/40 backdrop-blur-md border border-slate-600/40">
              <p className="font-semibold text-orange-400 text-sm">{v.title}</p>
              <p className="text-xs text-slate-400 mt-1">{v.desc}</p>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="lg:col-span-1">
          <form onSubmit={(e) => { e.preventDefault(); window.location.href = mailtoHref; }} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Full Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 rounded-lg bg-slate-800/60 border border-slate-600/40 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/50" placeholder="Your name" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Phone / Pi Username</label>
              <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3 py-2 rounded-lg bg-slate-800/60 border border-slate-600/40 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/50" placeholder="+234… or pi_user" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Service Type</label>
              <select value={service} onChange={(e) => setService(e.target.value as ServiceType)} className="w-full px-3 py-2 rounded-lg bg-slate-800/60 border border-slate-600/40 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/50">
                {SERVICE_TYPES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Preferred Date</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-3 py-2 rounded-lg bg-slate-800/60 border border-slate-600/40 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/50" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Notes</label>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} className="w-full px-3 py-2 rounded-lg bg-slate-800/60 border border-slate-600/40 text-white text-sm resize-none focus:outline-none focus:ring-2 focus:ring-orange-500/50" placeholder="Anything else?" />
            </div>
            <button type="submit" className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium transition-all">
              <Send size={16} /> Send via Email
            </button>
          </form>
        </div>

        {/* Live summary card */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 p-5 rounded-xl bg-slate-800/50 backdrop-blur-md border border-slate-600/40 space-y-4">
            <h4 className="text-sm font-semibold text-white flex items-center gap-2"><Mail size={16} className="text-orange-400" /> Inquiry Summary</h4>
            <pre className="text-xs text-slate-300 whitespace-pre-wrap font-mono leading-relaxed bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">{summary}</pre>
            <button onClick={copySummary} className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-slate-700/60 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-all border border-slate-600/40">
              <Copy size={14} /> Copy Summary
            </button>
            <p className="text-[10px] text-slate-500 text-center">Sends to jdutechlabs@gmail.com</p>
          </div>
        </div>
      </div>
    </section>
  );
}