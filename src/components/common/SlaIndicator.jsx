import React from 'react';
import { Clock, CheckCircle } from 'lucide-react';

export const SlaIndicator = ({ submittedAt, slaHours, status }) => {
  if (status === 'Resolved' || status === 'Rejected') {
    return (
      <span className="inline-flex items-center gap-1 text-[11px] text-zinc-500 font-medium">
        <CheckCircle className="w-3 h-3 text-emerald-600" />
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
      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-200">
        <Clock className="w-3 h-3 text-rose-500" />
        Overdue by {Math.abs(remainingHours)}h
      </span>
    );
  }

  if (remainingHours <= 6) {
    return (
      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-medium bg-amber-50 text-amber-800 border border-amber-200">
        <Clock className="w-3 h-3 text-amber-600" />
        {remainingHours}h left
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 text-[11px] text-zinc-500 font-medium">
      <Clock className="w-3 h-3 text-zinc-400" />
      {remainingHours}h remaining
    </span>
  );
};
