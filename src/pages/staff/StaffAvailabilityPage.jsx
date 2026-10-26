import React, { useState } from 'react';
import { Clock, CheckCircle2, AlertCircle, Save, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const StaffAvailabilityPage = () => {
  const { currentUser, staffList, updateStaffStatus } = useApp();
  const myStaffProfile = staffList.find(s => s.name === currentUser.name) || staffList[0];

  const [status, setStatus] = useState(myStaffProfile.status);
  const [note, setNote] = useState(myStaffProfile.statusNote);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const presets = [
    { label: 'Available in office until 4:00 PM', status: 'In Office' },
    { label: 'Attending Academic Council meeting until 1:00 PM', status: 'In Meeting' },
    { label: 'External examination duty today; back tomorrow morning', status: 'Away' },
    { label: 'Available for walk-in inquiries between 2:00 PM - 3:30 PM', status: 'In Office' },
  ];

  const handleSave = (e) => {
    e.preventDefault();
    updateStaffStatus(myStaffProfile.id, status, note);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          Manage Office Availability Status
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Update your real-time presence so students and fellow faculty know when to visit your cabin.
        </p>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Availability updated and broadcast to all student dashboards.
        </div>
      )}

      <form onSubmit={handleSave} className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 space-y-6">
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase mb-3">
            Current Physical Status
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: 'In Office', label: '🟢 In Office', desc: 'Available for student drop-ins' },
              { id: 'In Meeting', label: '🟡 In Meeting', desc: 'Busy with academic duties' },
              { id: 'Away', label: '🔴 Away / Leave', desc: 'Not in campus premises' },
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStatus(st.id)}
                className={`p-4 rounded-2xl border text-left transition-all ${
                  status === st.id
                    ? 'border-indigo-600 bg-indigo-50/60 ring-2 ring-indigo-500/20'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="text-sm font-bold text-slate-900">{st.label}</div>
                <div className="text-xs text-slate-500 mt-0.5">{st.desc}</div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
            Schedule Explanation / Note (Visible to Students)
          </label>
          <textarea
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-indigo-500"
            placeholder="e.g. Taking lectures from 10 AM to 12 PM, free in cabin after 2:30 PM..."
          />
        </div>

        <div>
          <span className="text-[11px] font-bold uppercase text-slate-400 block mb-2">
            Quick 1-Click Schedule Presets
          </span>
          <div className="flex flex-wrap gap-2">
            {presets.map((p, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setStatus(p.status);
                  setNote(p.label);
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 text-xs font-medium border border-slate-200/60 transition-colors"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            Publish Status Update
          </button>
        </div>
      </form>
    </div>
  );
};
