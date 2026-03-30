'use client';

import { useState } from 'react';

const ACCENT = 'from-lime-500 to-lime-700';
const BG = 'bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900';
const ACCENT_TEXT = 'text-lime-400';
const ACCENT_BORDER = 'border-lime-500/30';
const ACCENT_BG = 'bg-lime-500/10';

interface FormState {
  roomType: string;
  dimensions: string;
  furniture: string;
  activities: string;
  priorities: string;
}

export default function FurnitureLayoutPage() {
  const [form, setForm] = useState<FormState>({ roomType: '', dimensions: '', furniture: '', activities: '', priorities: '' });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    setError('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `You are a professional interior designer and space planner. Generate an optimized furniture layout and arrangement plan based on:

**Room Type:** ${form.roomType || 'Not specified'}
**Room Dimensions:** ${form.dimensions || 'Not specified'}
**Existing Furniture:** ${form.furniture || 'Not specified'}
**Primary Activities:** ${form.activities || 'Not specified'}
**Priority Concerns:** ${form.priorities || 'Not specified'}

Please provide:
1. A text-based furniture layout with suggested placement for each piece
2. Traffic flow analysis showing how people move through the room
3. Focal point identification and anchoring strategies
4. Scale considerations (are pieces too big/small for the space?)
5. Zone suggestions for multi-functional spaces
6. Storage optimization tips
7. Lighting placement relative to furniture
8. Things to avoid in this arrangement
9. Budget-friendly alternatives if applicable

Use ASCII floor plan diagrams where helpful to illustrate the layout. Format with clear markdown sections.`,
        }),
      });
      const data = await res.json();
      if (data.error) { setError(data.error); return; }
      setOutput(data.result || 'No output generated.');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const update = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }));

  return (
    <div className={`min-h-screen ${BG} text-gray-100`}>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className={`inline-block p-3 rounded-2xl ${ACCENT_BG} border ${ACCENT_BORDER} mb-4`}>
            <svg className={`w-10 h-10 ${ACCENT_TEXT}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8 4-8-4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Furniture Layout Planner</h1>
          <p className="text-gray-400 text-sm">AI-powered space planning with traffic flow optimization</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className={`rounded-xl p-6 ${ACCENT_BG} border ${ACCENT_BORDER} space-y-4`}>
            <h2 className={`font-semibold ${ACCENT_TEXT} text-sm uppercase tracking-wider`}>Space Details</h2>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Room Type</label>
              <select value={form.roomType} onChange={update('roomType')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-lime-500/60">
                <option value="">Select room...</option>
                {['Living Room', 'Bedroom', 'Home Office', 'Dining Room', 'Kitchen', 'Family Room', 'Studio Apartment', 'Basement', 'Attic', 'Other'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Room Dimensions (L x W)</label>
              <input value={form.dimensions} onChange={update('dimensions')} placeholder="e.g., 16x14 ft, or 200 sq ft" className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-lime-500/60 placeholder-gray-600" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Existing Furniture (list what you have)</label>
              <textarea value={form.furniture} onChange={update('furniture')} rows={3} placeholder="e.g., 3-seater sofa, coffee table 48x24, TV stand, 2 armchairs, bookshelf..." className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-lime-500/60 placeholder-gray-600 resize-none" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Primary Activities in This Room</label>
              <textarea value={form.activities} onChange={update('activities')} rows={2} placeholder="e.g., TV watching, reading, entertaining guests, work-from-home, kids playing..." className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-lime-500/60 placeholder-gray-600 resize-none" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Priority Concerns</label>
              <textarea value={form.priorities} onChange={update('priorities')} rows={2} placeholder="e.g., Maximize seating, keep clear path to kitchen, need storage, natural light priority..." className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-lime-500/60 placeholder-gray-600 resize-none" />
            </div>
          </div>

          <button type="submit" disabled={loading} className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${loading ? 'bg-gray-700 text-gray-400 cursor-not-allowed' : `bg-gradient-to-r ${ACCENT} text-gray-900 hover:opacity-90 shadow-lg`}`}>
            {loading ? 'Planning Layout...' : 'Generate Furniture Layout'}
          </button>

          {error && <div className="rounded-lg p-4 bg-red-900/20 border border-red-500/30 text-red-400 text-sm">{error}</div>}

          {output && (
            <div className="rounded-xl border border-gray-700 bg-gray-900/80 p-6">
              <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{output}</div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
