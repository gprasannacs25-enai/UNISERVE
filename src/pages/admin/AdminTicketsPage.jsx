import React, { useState } from 'react';
import { Search, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge, PriorityBadge } from '../../components/common/StatusBadge';
import { SlaIndicator } from '../../components/common/SlaIndicator';
import { Modal } from '../../components/common/Modal';

export const AdminTicketsPage = () => {
  const { requests, staffList, reassignRequest } = useApp();
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [reassignModalTicket, setReassignModalTicket] = useState(null);
  const [selectedStaff, setSelectedStaff] = useState('');

  const filteredTickets = requests.filter(req => {
    const matchesSearch = 
      req.ticketNumber.toLowerCase().includes(search.toLowerCase()) ||
      req.title.toLowerCase().includes(search.toLowerCase()) ||
      req.studentName.toLowerCase().includes(search.toLowerCase()) ||
      req.studentId.toLowerCase().includes(search.toLowerCase()) ||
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
        <h1 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight">
          BMSCE Campus Ticket Registry
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 mt-1">
          Complete audit registry of all requests filed across PJ Block, Hostels, CCF, and Department HODs.
        </p>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-3 rounded-xl border border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search USN, ticket #, or faculty..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-zinc-200 text-xs focus:ring-1 focus:ring-zinc-900"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="w-full sm:w-auto px-3 py-1.5 rounded-lg border border-zinc-200 text-xs font-medium focus:ring-1 focus:ring-zinc-900"
          >
            <option value="All">All BMSCE Offices</option>
            <option value="Academic Office (PJ Block)">Academic Office (PJ Block)</option>
            <option value="BMSCE Hostels Office">BMSCE Hostels Office</option>
            <option value="Dept of Computer Science & Engineering">Dept of Computer Science</option>
            <option value="Central Computing Facility (CCF)">Central Computing Facility (CCF)</option>
            <option value="Proctorial Cell & Grievance Committee">Proctorial Cell</option>
          </select>
        </div>
      </div>

      {/* Registry Table */}
      <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
        <div className="divide-y divide-zinc-100">
          {filteredTickets.map((ticket) => (
            <div key={ticket.id} className="p-4 hover:bg-zinc-50 transition-colors">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-[11px] font-bold text-zinc-800 bg-zinc-100 px-1.5 py-0.5 rounded border border-zinc-200">
                      {ticket.ticketNumber}
                    </span>
                    <PriorityBadge priority={ticket.priority} />
                    <span className="text-xs font-semibold text-zinc-900">
                      {ticket.title}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-500 line-clamp-1">
                    Student: <strong>{ticket.studentName}</strong> (USN: {ticket.studentId}) | Statement: {ticket.description}
                  </p>
                </div>

                <div className="flex items-center justify-between lg:justify-end gap-3 pt-2 lg:pt-0 border-t lg:border-t-0 border-zinc-100">
                  <div className="text-left lg:text-right">
                    <div className="text-xs font-medium text-zinc-700">{ticket.department}</div>
                    <div className="text-[10px] text-zinc-400">Assigned: {ticket.assignedStaff}</div>
                  </div>

                  <SlaIndicator submittedAt={ticket.submittedAt} slaHours={ticket.slaHours} status={ticket.status} />
                  <StatusBadge status={ticket.status} />

                  <button
                    onClick={() => setReassignModalTicket(ticket)}
                    className="p-1 rounded text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 transition-colors"
                    title="Reassign ticket"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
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
          <form onSubmit={handleReassignSubmit} className="space-y-3 text-xs">
            <div className="p-3 rounded-lg bg-zinc-50 border border-zinc-200 text-zinc-700">
              <div><strong className="text-zinc-900">Subject:</strong> {reassignModalTicket.title}</div>
              <div><strong className="text-zinc-900">Current Assignee:</strong> {reassignModalTicket.assignedStaff}</div>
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
