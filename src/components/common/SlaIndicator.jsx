import React from 'react';
import { Clock, AlertCircle, CheckCircle } from 'lucide-react';

export const SlaIndicator = ({ submittedAt, slaHours, status }) => {
  if (status === 'Resolved' || status === 'Rejected') {
    return (
      <span className="inline-flex items-center gap-1 text-xs text-slate-500 font-medium">
        <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
        Completed
      </span>
    );
  }

  const submitted = new Date(submittedAt).getTime();
  const now = new Date().getTime();
  const elapsedHours = (now - submitted) / (1000 * 60 * 60);
  const remainingHours = Math.round(slaHours - elapsedHours);
  const isOverdue = remainingHours <= 0;

  if (isOverdue) {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold bg-rose-100 text-rose-800 animate-pulse border border-rose-300">
        <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
        Overdue by {Math.abs(remainingHours)}h
      </span>
    );
  }

  if (remainingHours <= 6) {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-300">
        <Clock className="w-3.5 h-3.5 text-amber-600" />
        {remainingHours}h left (Expiring soon)
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 text-xs text-slate-600 font-medium">
      <Clock className="w-3.5 h-3.5 text-slate-400" />
      {remainingHours}h remaining (SLA: {slaHours}h)
    </span>
  );
};
