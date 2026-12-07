import React, { useState } from 'react';
import { 
  Building, 
  Clock, 
  AlertTriangle, 
  TrendingUp, 
  RefreshCw,
  ShieldAlert
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge, PriorityBadge } from '../../components/common/StatusBadge';
import { SlaIndicator } from '../../components/common/SlaIndicator';
import { Modal } from '../../components/common/Modal';

export const AdminDashboard = () => {
  const { requests, staffList, isRequestOverdue, reassignRequest } = useApp();
  const [reassignModalTicket, setReassignModalTicket] = useState(null);
  const [selectedStaff, setSelectedStaff] = useState('');

  const totalTickets = requests.length;
  const overdueTickets = requests.filter(r => isRequestOverdue(r));
  const activeCount = requests.filter(r => r.status !== 'Resolved' && r.status !== 'Rejected').length;
  const slaCompliance = Math.round(((totalTickets - overdueTickets.length) / totalTickets) * 100);

  const departments = [
    { name: 'Academic Office (PJ Block)', total: requests.filter(r => r.department.includes('Academic')).length, lead: 'Dr. B. Ravishankar' },
    { name: 'BMSCE Hostels Office', total: requests.filter(r => r.department.includes('Hostel')).length, lead: 'Prof. R. Suresh Kumar' },
    { name: 'Computer Science Dept', total: requests.filter(r => r.department.includes('Computer Science')).length, lead: 'Dr. Umadevi V.' },
    { name: 'Central Computing Facility (CCF)', total: requests.filter(r => r.department.includes('Central Computing')).length, lead: 'CCF Head' },
  ];

  const handleReassignSubmit = (e) => {
    e.preventDefault();
    if (!selectedStaff || !reassignModalTicket) return;
    const staffObj = staffList.find(s => s.name === selectedStaff);
    reassignRequest(reassignModalTicket.id, selectedStaff, staffObj ? staffObj.department : reassignModalTicket.department);
    setReassignModalTicket(null);
    setSelectedStaff('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight">
          BMSCE Administrative Command
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 mt-1">
          Campus-wide oversight of department workloads, SLA turnaround, and escalated student requests.
        </p>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white p-4 rounded-xl border border-zinc-200">
          <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider block">Total Requests</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-zinc-900">{totalTickets}</span>
            <span className="text-[11px] text-zinc-400">All Blocks</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-zinc-200">
          <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider block">Active Queue</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-amber-700">{activeCount}</span>
            <span className="text-[11px] text-zinc-400">In Progress</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-zinc-200">
          <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider block">SLA Breaches</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className={`text-2xl font-bold ${overdueTickets.length > 0 ? 'text-rose-700' : 'text-emerald-700'}`}>
              {overdueTickets.length}
            </span>
            <span className="text-[11px] text-zinc-400">Overdue</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-zinc-200">
          <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider block">SLA Compliance</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-emerald-700">{slaCompliance}%</span>
            <span className="text-[11px] text-zinc-400">Target &gt;90%</span>
          </div>
        </div>
      </div>

      {/* Grid: Watchlist and Department Load */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-zinc-200 overflow-hidden">
          <div className="px-5 py-3.5 border-b border-zinc-100 bg-zinc-50/60 flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-900">
              Escalations & Priority Tickets
            </h2>
            <span className="text-[11px] text-zinc-400">PJ Block & Hostels</span>
          </div>

          <div className="divide-y divide-zinc-100">
            {requests.slice(0, 4).map((ticket) => (
              <div key={ticket.id} className="p-4 hover:bg-zinc-50 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-[11px] font-bold text-zinc-800 bg-zinc-100 px-1.5 py-0.5 rounded border border-zinc-200">
                      {ticket.ticketNumber}
                    </span>
                    <PriorityBadge priority={ticket.priority} />
                    <span className="text-xs font-semibold text-zinc-900">
                      {ticket.title}
                    </span>
                  </div>

                  <button
                    onClick={() => setReassignModalTicket(ticket)}
                    className="px-2 py-1 rounded bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-[11px] font-medium flex items-center gap-1 self-start sm:self-auto"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Reassign
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500 mt-2">
                  <div className="flex items-center gap-3">
                    <span>🏢 {ticket.department}</span>
                    <span>👤 {ticket.assignedStaff}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <SlaIndicator submittedAt={ticket.submittedAt} slaHours={ticket.slaHours} status={ticket.status} />
                    <StatusBadge status={ticket.status} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Department Workload */}
        <div className="bg-white rounded-xl border border-zinc-200 p-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-900 mb-3 pb-2 border-b border-zinc-100">
            Department Load Distribution
          </h2>

          <div className="space-y-3.5">
            {departments.map((dept, i) => (
              <div key={i} className="p-3 rounded-lg bg-zinc-50 border border-zinc-100 text-xs">
                <div className="flex items-center justify-between font-semibold text-zinc-800 mb-1">
                  <span>{dept.name}</span>
                  <span className="text-zinc-500">{dept.total} tickets</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-zinc-200 overflow-hidden mb-1.5">
                  <div
                    className="h-full bg-zinc-900 rounded-full"
                    style={{ width: `${Math.min((dept.total / totalTickets) * 100, 100)}%` }}
                  />
                </div>
                <div className="text-[10px] text-zinc-400">
                  Head: {dept.lead}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reassign Modal */}
      {reassignModalTicket && (
        <Modal
          isOpen={Boolean(reassignModalTicket)}
          onClose={() => setReassignModalTicket(null)}
          title={`Reassign Ticket: ${reassignModalTicket.ticketNumber}`}
        >
          <form onSubmit={handleReassignSubmit} className="space-y-3 text-xs">
            <div className="p-3 rounded-lg bg-zinc-50 border border-zinc-200 text-zinc-700">
              <div><strong className="text-zinc-900">Subject:</strong> {reassignModalTicket.title}</div>
              <div><strong className="text-zinc-900">Current Assignee:</strong> {reassignModalTicket.assignedStaff} ({reassignModalTicket.department})</div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                Select New BMSCE Faculty In-Charge
              </label>
              <select
                required
                value={selectedStaff}
                onChange={(e) => setSelectedStaff(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-zinc-200 text-xs focus:ring-1 focus:ring-zinc-900"
              >
                <option value="">-- Choose Faculty Member --</option>
                {staffList.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name} — {s.department} ({s.roleTitle})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-zinc-100">
              <button
                type="button"
                onClick={() => setReassignModalTicket(null)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-600 hover:bg-zinc-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white font-medium text-xs"
              >
                Confirm Reassignment
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
