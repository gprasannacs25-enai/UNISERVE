import React, { useState } from 'react';
import { 
  Inbox, 
  Search, 
  FileText, 
  CheckCircle2, 
  XCircle,
  Clock,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge, PriorityBadge } from '../../components/common/StatusBadge';
import { SlaIndicator } from '../../components/common/SlaIndicator';
import { Modal } from '../../components/common/Modal';

export const StaffDashboard = () => {
  const { 
    currentUser, 
    requests, 
    staffList, 
    updateStaffStatus, 
    updateRequestStatus, 
    isRequestOverdue 
  } = useApp();

  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [activeTicket, setActiveTicket] = useState(null);
  const [remarks, setRemarks] = useState('');
  const [customNote, setCustomNote] = useState('');
  const [isEditingNote, setIsEditingNote] = useState(false);

  const myStaffProfile = staffList.find(s => s.name === currentUser.name) || staffList[0];

  const assignedRequests = requests.filter(r => 
    r.department === myStaffProfile.department || r.assignedStaff === myStaffProfile.name
  );

  const overdueCount = assignedRequests.filter(r => isRequestOverdue(r)).length;
  const pendingCount = assignedRequests.filter(r => r.status !== 'Resolved' && r.status !== 'Rejected').length;

  const filteredRequests = assignedRequests.filter(req => {
    const matchesSearch = 
      req.ticketNumber.toLowerCase().includes(search.toLowerCase()) ||
      req.title.toLowerCase().includes(search.toLowerCase()) ||
      req.studentName.toLowerCase().includes(search.toLowerCase()) ||
      req.studentId.toLowerCase().includes(search.toLowerCase());

    if (filter === 'All') return matchesSearch;
    if (filter === 'Pending') return matchesSearch && (req.status !== 'Resolved' && req.status !== 'Rejected');
    if (filter === 'Overdue') return matchesSearch && isRequestOverdue(req);
    if (filter === 'Resolved') return matchesSearch && req.status === 'Resolved';
    return matchesSearch && req.status === filter;
  });

  const handleStatusChange = (newStatus) => {
    if (!activeTicket) return;
    updateRequestStatus(activeTicket.id, newStatus, remarks);
    setRemarks('');
    setActiveTicket(null);
  };

  const handleUpdateAvailability = (status) => {
    updateStaffStatus(myStaffProfile.id, status, myStaffProfile.statusNote);
  };

  const handleSaveCustomNote = (e) => {
    e.preventDefault();
    updateStaffStatus(myStaffProfile.id, myStaffProfile.status, customNote);
    setIsEditingNote(false);
  };

  return (
    <div className="space-y-6">
      {/* Minimalist 1-Click Presence Bar */}
      <div className="bg-white p-5 rounded-2xl border border-zinc-200">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                1-Click Office Presence
              </span>
              <span className="text-[10px] text-zinc-400">• Broadcasts to BMSCE students</span>
            </div>
            <h2 className="text-base font-bold text-zinc-900 mt-0.5">
              Current Status: <span className="text-zinc-800">{myStaffProfile.status}</span>
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              "{myStaffProfile.statusNote}" <span className="text-zinc-400">({myStaffProfile.lastUpdated})</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => handleUpdateAvailability('In Office')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                myStaffProfile.status === 'In Office'
                  ? 'bg-zinc-900 text-white font-semibold'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              🟢 In Office
            </button>

            <button
              onClick={() => handleUpdateAvailability('In Meeting')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                myStaffProfile.status === 'In Meeting'
                  ? 'bg-zinc-900 text-white font-semibold'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              🟡 In Meeting
            </button>

            <button
              onClick={() => handleUpdateAvailability('Away')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                myStaffProfile.status === 'Away'
                  ? 'bg-zinc-900 text-white font-semibold'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              🔴 Away / On Leave
            </button>

            <button
              onClick={() => {
                setCustomNote(myStaffProfile.statusNote);
                setIsEditingNote(!isEditingNote);
              }}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-zinc-600 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200"
            >
              Edit Note
            </button>
          </div>
        </div>

        {isEditingNote && (
          <form onSubmit={handleSaveCustomNote} className="mt-3 pt-3 border-t border-zinc-100 flex gap-2">
            <input
              type="text"
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="e.g. Taking lectures in PJ-201, free in cabin after 2:30 PM"
              className="flex-1 px-3 py-1 rounded-lg border border-zinc-200 text-xs focus:ring-1 focus:ring-zinc-900"
            />
            <button
              type="submit"
              className="px-3 py-1 rounded-lg bg-zinc-900 text-white text-xs font-medium"
            >
              Save
            </button>
          </form>
        )}
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white p-4 rounded-xl border border-zinc-200">
          <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider block">Assigned Queue</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-zinc-900">{assignedRequests.length}</span>
            <span className="text-[11px] text-zinc-400">Total department tickets</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-zinc-200">
          <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider block">Pending Review</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-amber-700">{pendingCount}</span>
            <span className="text-[11px] text-zinc-400">Requires action</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-zinc-200">
          <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider block">Overdue SLA</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className={`text-2xl font-bold ${overdueCount > 0 ? 'text-rose-700' : 'text-emerald-700'}`}>
              {overdueCount}
            </span>
            <span className="text-[11px] text-zinc-400">Breaches</span>
          </div>
        </div>
      </div>

      {/* Queue Table */}
      <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
        <div className="p-3 border-b border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-3 bg-zinc-50/60">
          <div className="relative w-full sm:w-72">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search student USN or ticket..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-zinc-200 text-xs focus:ring-1 focus:ring-zinc-900"
            />
          </div>

          <div className="flex items-center gap-1 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            {['All', 'Pending', 'Overdue', 'In Progress', 'Resolved'].map((st) => (
              <button
                key={st}
                onClick={() => setFilter(st)}
                className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  filter === st
                    ? 'bg-zinc-900 text-white'
                    : 'bg-white text-zinc-600 border border-zinc-200 hover:bg-zinc-100'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-zinc-100">
          {filteredRequests.map((req) => (
            <div
              key={req.id}
              onClick={() => {
                setActiveTicket(req);
                setRemarks(req.staffComments || '');
              }}
              className="p-4 hover:bg-zinc-50 cursor-pointer transition-colors"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-[11px] font-bold text-zinc-800 bg-zinc-100 px-1.5 py-0.5 rounded border border-zinc-200">
                      {req.ticketNumber}
                    </span>
                    <PriorityBadge priority={req.priority} />
                    <span className="text-xs font-semibold text-zinc-900">
                      {req.isAnonymous ? '👤 Anonymous Student' : `🎓 ${req.studentName} (${req.studentId})`}
                    </span>
                  </div>

                  <h3 className="text-xs sm:text-sm font-semibold text-zinc-900">
                    {req.title}
                  </h3>
                  <p className="text-xs text-zinc-500 line-clamp-1">
                    {req.description}
                  </p>
                </div>

                <div className="flex items-center justify-between lg:justify-end gap-3 pt-2 lg:pt-0 border-t lg:border-t-0 border-zinc-100">
                  <div className="text-left lg:text-right">
                    <SlaIndicator submittedAt={req.submittedAt} slaHours={req.slaHours} status={req.status} />
                    <div className="text-[10px] text-zinc-400 mt-0.5">
                      {req.attachedFiles.length} Attachment(s)
                    </div>
                  </div>

                  <StatusBadge status={req.status} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Staff Action Modal */}
      {activeTicket && (
        <Modal
          isOpen={Boolean(activeTicket)}
          onClose={() => setActiveTicket(null)}
          title={`Process Ticket: ${activeTicket.ticketNumber}`}
        >
          <div className="space-y-4 text-xs">
            <div className="p-3 rounded-lg bg-zinc-50 border border-zinc-200 flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  Service: {activeTicket.serviceTitle}
                </span>
                <h4 className="font-bold text-zinc-900 mt-0.5">{activeTicket.title}</h4>
                <p className="text-[11px] text-zinc-500 mt-0.5">
                  Student: <strong>{activeTicket.studentName}</strong> (USN: {activeTicket.studentId})
                </p>
              </div>
              <StatusBadge status={activeTicket.status} />
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase text-zinc-400">Statement</span>
              <p className="mt-1 bg-white p-2.5 rounded-lg border border-zinc-200 text-zinc-800 leading-relaxed">
                {activeTicket.description}
              </p>
            </div>

            {/* Document Check */}
            <div>
              <span className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">
                Submitted Attachments
              </span>
              {activeTicket.attachedFiles.length > 0 ? (
                <div className="space-y-1.5">
                  {activeTicket.attachedFiles.map((file, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-2 rounded bg-zinc-50 border border-zinc-200"
                    >
                      <div className="flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5 text-zinc-600" />
                        <span className="font-medium text-zinc-900">{file.name}</span>
                        <span className="text-zinc-400 text-[10px]">({file.size})</span>
                      </div>
                      <span className="text-[10px] font-medium text-emerald-800 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
                        ✓ Verified
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-zinc-400 italic">No attachments provided.</p>
              )}
            </div>

            {/* Remarks Input */}
            <div>
              <label className="block text-[10px] font-bold uppercase text-zinc-700 mb-1">
                Faculty Remarks / Endorsement Note
              </label>
              <textarea
                rows={3}
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="e.g. Verified against autonomous attendance records. Condonation granted."
                className="w-full px-3 py-1.5 rounded-lg border border-zinc-200 text-xs focus:ring-1 focus:ring-zinc-900"
              />
            </div>

            {/* 1-Click Action Buttons */}
            <div className="pt-3 border-t border-zinc-100 flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => handleStatusChange('Under Review')}
                className="px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-medium"
              >
                Mark Under Review
              </button>

              <button
                type="button"
                onClick={() => handleStatusChange('In Progress')}
                className="px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-xs font-medium"
              >
                Set In Progress
              </button>

              <button
                type="button"
                onClick={() => handleStatusChange('Rejected')}
                className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-medium border border-rose-200"
              >
                Reject
              </button>

              <button
                type="button"
                onClick={() => handleStatusChange('Resolved')}
                className="px-4 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-medium"
              >
                Approve & Resolve
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
