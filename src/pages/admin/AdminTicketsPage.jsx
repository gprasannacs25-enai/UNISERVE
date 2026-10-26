import React, { useState } from 'react';
import { 
  Search, 
  ShieldAlert, 
  Filter, 
  RefreshCw, 
  Clock, 
  CheckCircle2, 
  AlertTriangle 
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge, PriorityBadge } from '../../components/common/StatusBadge';
import { SlaIndicator } from '../../components/common/SlaIndicator';
import { Modal } from '../../components/common/Modal';

export const AdminTicketsPage = () => {
  const { requests, staffList, isRequestOverdue, reassignRequest } = useApp();
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [reassignModalTicket, setReassignModalTicket] = useState(null);
  const [selectedStaff, setSelectedStaff] = useState('');

  const filteredTickets = requests.filter(req => {
    const matchesSearch = 
      req.ticketNumber.toLowerCase().includes(search.toLowerCase()) ||
      req.title.toLowerCase().includes(search.toLowerCase()) ||
      req.studentName.toLowerCase().includes(search.toLowerCase()) ||
      req.assignedStaff.toLowerCase().includes(search.toLowerCase());

    if (deptFilter === 'All') return matchesSearch;
    return matchesSearch && req.department === deptFilter;
  });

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
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          Campus SLA & Ticket Registry
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Full centralized audit of every student service request, approval state, and SLA compliance.
        </p>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search tickets, staff, students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="w-full sm:w-auto px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:ring-2 focus:ring-indigo-500"
          >
            <option value="All">All Departments</option>
            <option value="Academic Office">Academic Office</option>
            <option value="Hostel & Estate Office">Hostel & Estate Office</option>
            <option value="Computer Science Dept">Computer Science Dept</option>
            <option value="Central Admin">Central Admin</option>
            <option value="IT Helpdesk">IT Helpdesk</option>
          </select>
        </div>
      </div>

      {/* Registry Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="divide-y divide-slate-100">
          {filteredTickets.map((ticket) => (
            <div key={ticket.id} className="p-4 sm:p-5 hover:bg-slate-50 transition-colors">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                      {ticket.ticketNumber}
                    </span>
                    <PriorityBadge priority={ticket.priority} />
                    <span className="text-xs font-bold text-slate-800">
                      {ticket.title}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 line-clamp-1">
                    Student: <strong>{ticket.studentName}</strong> | Reason: {ticket.description}
                  </p>
                </div>

                <div className="flex items-center justify-between lg:justify-end gap-4 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                  <div className="text-left lg:text-right">
                    <div className="text-xs font-bold text-slate-700">{ticket.department}</div>
                    <div className="text-[11px] text-slate-400">Assigned: {ticket.assignedStaff}</div>
                  </div>

                  <SlaIndicator submittedAt={ticket.submittedAt} slaHours={ticket.slaHours} status={ticket.status} />
                  <StatusBadge status={ticket.status} />

                  <button
                    onClick={() => setReassignModalTicket(ticket)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                    title="Reassign ticket"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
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
