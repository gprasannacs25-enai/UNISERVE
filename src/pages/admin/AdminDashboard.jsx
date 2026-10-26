import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Clock, 
  CheckCircle2, 
  Users, 
  Building, 
  AlertTriangle, 
  ArrowRight,
  TrendingUp,
  UserPlus,
  RefreshCw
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
  const resolvedCount = requests.filter(r => r.status === 'Resolved').length;
  const overdueTickets = requests.filter(r => isRequestOverdue(r));
  const activeCount = requests.filter(r => r.status !== 'Resolved' && r.status !== 'Rejected').length;
  const slaCompliance = Math.round(((totalTickets - overdueTickets.length) / totalTickets) * 100);

  const departments = [
    { name: 'Academic Office', total: requests.filter(r => r.department === 'Academic Office').length, lead: 'Dr. Meenakshi Sundaram' },
    { name: 'Hostel & Estate Office', total: requests.filter(r => r.department === 'Hostel & Estate Office').length, lead: 'Mr. R. Rajesh Kumar' },
    { name: 'Computer Science Dept', total: requests.filter(r => r.department === 'Computer Science Dept').length, lead: 'Prof. K. Venkatesh' },
    { name: 'Central Admin & Grievance', total: requests.filter(r => r.department === 'Central Admin').length, lead: 'Admin Controller' },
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
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Central Administrative Command
          </h1>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800">
            Campus Oversight
          </span>
        </div>
        <p className="text-sm text-slate-500 mt-1">
          Monitor service ticket turnaround times, department backlogs, and SLA escalations.
        </p>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Campus Requests</span>
            <Building className="w-5 h-5 text-indigo-600" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">{totalTickets}</span>
            <span className="text-xs text-slate-500">Across 6 services</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Backlog</span>
            <Clock className="w-5 h-5 text-amber-600" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black text-amber-600">{activeCount}</span>
            <span className="text-xs text-slate-500">In review or progress</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">SLA Breaches</span>
            <AlertTriangle className="w-5 h-5 text-rose-600" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className={`text-3xl font-black ${overdueTickets.length > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
              {overdueTickets.length}
            </span>
            <span className="text-xs text-slate-500">Tickets overdue</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">SLA Compliance Rate</span>
            <TrendingUp className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black text-emerald-600">{slaCompliance}%</span>
            <span className="text-xs text-emerald-600 font-bold">Target &gt;90%</span>
          </div>
        </div>
      </div>

      {/* Grid: Overdue Escalations Watchlist & Department Workload */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Overdue / High Priority Watchlist */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-rose-50/30">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                Escalation Watchlist
              </h2>
              <p className="text-xs text-slate-500">
                Tickets flagged for urgent resolution or administrative reassignment
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {requests.slice(0, 4).map((ticket) => {
              const isOverdue = isRequestOverdue(ticket);
              return (
                <div key={ticket.id} className="p-4 sm:p-5 hover:bg-slate-50 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                        {ticket.ticketNumber}
                      </span>
                      <PriorityBadge priority={ticket.priority} />
                      <span className="text-xs font-bold text-slate-800">
                        {ticket.title}
                      </span>
                    </div>

                    <button
                      onClick={() => setReassignModalTicket(ticket)}
                      className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center gap-1 self-start sm:self-auto"
                    >
                      <RefreshCw className="w-3 h-3" />
                      Reassign
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mt-2">
                    <div className="flex items-center gap-3">
                      <span>🏢 {ticket.department}</span>
                      <span>👤 Assigned: {ticket.assignedStaff}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <SlaIndicator submittedAt={ticket.submittedAt} slaHours={ticket.slaHours} status={ticket.status} />
                      <StatusBadge status={ticket.status} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Department Workload Summary */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <h2 className="text-sm font-bold text-slate-900 mb-3 pb-2 border-b border-slate-100">
            Department Load Distribution
          </h2>

          <div className="space-y-4">
            {departments.map((dept, i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-1">
                  <span>{dept.name}</span>
                  <span className="text-indigo-600">{dept.total} tickets</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden mb-2">
                  <div
                    className="h-full bg-indigo-600 rounded-full"
                    style={{ width: `${Math.min((dept.total / totalTickets) * 100, 100)}%` }}
                  />
                </div>
                <div className="text-[11px] text-slate-500">
                  Department Head: {dept.lead}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reassign Ticket Modal */}
      {reassignModalTicket && (
        <Modal
          isOpen={Boolean(reassignModalTicket)}
          onClose={() => setReassignModalTicket(null)}
          title={`Reassign Ticket: ${reassignModalTicket.ticketNumber}`}
        >
          <form onSubmit={handleReassignSubmit} className="space-y-4">
            <div className="p-3.5 rounded-xl bg-slate-50 text-xs text-slate-700">
              <div><strong className="text-slate-900">Subject:</strong> {reassignModalTicket.title}</div>
              <div><strong className="text-slate-900">Current Assignee:</strong> {reassignModalTicket.assignedStaff} ({reassignModalTicket.department})</div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Select New In-Charge Staff / Department
              </label>
              <select
                required
                value={selectedStaff}
                onChange={(e) => setSelectedStaff(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">-- Choose Staff Member --</option>
                {staffList.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name} — {s.department} ({s.roleTitle})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setReassignModalTicket(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-xs"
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
