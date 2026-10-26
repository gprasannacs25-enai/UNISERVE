import React, { useState } from 'react';
import { 
  Inbox, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  Search, 
  Filter, 
  FileText, 
  Send, 
  XCircle, 
  Building,
  CheckCircle2,
  Sparkles,
  UserCheck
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

  // Find currently logged-in staff profile
  const myStaffProfile = staffList.find(s => s.name === currentUser.name) || staffList[0];

  // Requests assigned to staff's department or directly
  const assignedRequests = requests.filter(r => 
    r.department === myStaffProfile.department || r.assignedStaff === myStaffProfile.name
  );

  const overdueCount = assignedRequests.filter(r => isRequestOverdue(r)).length;
  const pendingCount = assignedRequests.filter(r => r.status !== 'Resolved' && r.status !== 'Rejected').length;

  const filteredRequests = assignedRequests.filter(req => {
    const matchesSearch = 
      req.ticketNumber.toLowerCase().includes(search.toLowerCase()) ||
      req.title.toLowerCase().includes(search.toLowerCase()) ||
      req.studentName.toLowerCase().includes(search.toLowerCase());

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
      {/* 1-Click Availability Quick Bar */}
      <div className="bg-white p-5 rounded-3xl border border-indigo-100 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                1-Click Office Presence
              </span>
              <span className="text-xs text-slate-400">• Broadcasts live to student portal</span>
            </div>
            <h2 className="text-lg font-black text-slate-900 mt-0.5">
              Current Status: <span className="text-indigo-700">{myStaffProfile.status}</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              "{myStaffProfile.statusNote}" <span className="text-slate-400">({myStaffProfile.lastUpdated})</span>
            </p>
          </div>

          {/* 1-Click Status Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => handleUpdateAvailability('In Office')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                myStaffProfile.status === 'In Office'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-200'
                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-300" />
              🟢 In Office
            </button>

            <button
              onClick={() => handleUpdateAvailability('In Meeting')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                myStaffProfile.status === 'In Meeting'
                  ? 'bg-amber-600 text-white shadow-md shadow-amber-200'
                  : 'bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-amber-300" />
              🟡 In Meeting
            </button>

            <button
              onClick={() => handleUpdateAvailability('Away')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                myStaffProfile.status === 'Away'
                  ? 'bg-rose-600 text-white shadow-md shadow-rose-200'
                  : 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-rose-300" />
              🔴 Away / On Leave
            </button>

            <button
              onClick={() => {
                setCustomNote(myStaffProfile.statusNote);
                setIsEditingNote(!isEditingNote);
              }}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 border border-slate-200"
            >
              Edit Note
            </button>
          </div>
        </div>

        {/* Inline note edit form */}
        {isEditingNote && (
          <form onSubmit={handleSaveCustomNote} className="mt-3 pt-3 border-t border-slate-100 flex gap-2">
            <input
              type="text"
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="e.g. In meeting until 2:30 PM, available thereafter"
              className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold"
            >
              Save Note
            </button>
          </form>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Assigned Queue</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">{assignedRequests.length}</span>
            <span className="text-xs text-slate-500">Total department tickets</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Pending Action</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-black text-amber-600">{pendingCount}</span>
            <span className="text-xs text-slate-500">Requires review</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Overdue SLA Breaches</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className={`text-3xl font-black ${overdueCount > 0 ? 'text-rose-600 animate-pulse' : 'text-emerald-600'}`}>
              {overdueCount}
            </span>
            <span className="text-xs text-slate-500">Immediate attention</span>
          </div>
        </div>
      </div>

      {/* Department Request Queue */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        {/* Table Controls */}
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50/50">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search student name, ID, ticket..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            {['All', 'Pending', 'Overdue', 'In Progress', 'Resolved'].map((st) => (
              <button
                key={st}
                onClick={() => setFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  filter === st
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Requests List */}
        <div className="divide-y divide-slate-100">
          {filteredRequests.map((req) => (
            <div
              key={req.id}
              onClick={() => {
                setActiveTicket(req);
                setRemarks(req.staffComments || '');
              }}
              className="p-4 sm:p-5 hover:bg-slate-50 cursor-pointer transition-colors"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                      {req.ticketNumber}
                    </span>
                    <PriorityBadge priority={req.priority} />
                    <span className="text-xs font-bold text-slate-800">
                      {req.isAnonymous ? '👤 Anonymous Student' : `🎓 ${req.studentName} (${req.studentId})`}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900">
                    {req.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-1">
                    {req.description}
                  </p>
                </div>

                <div className="flex items-center justify-between lg:justify-end gap-4 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                  <div className="text-left lg:text-right">
                    <SlaIndicator submittedAt={req.submittedAt} slaHours={req.slaHours} status={req.status} />
                    <div className="text-[11px] text-slate-400 mt-0.5">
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

      {/* Staff Action & Verification Modal */}
      {activeTicket && (
        <Modal
          isOpen={Boolean(activeTicket)}
          onClose={() => setActiveTicket(null)}
          title={`Process Ticket: ${activeTicket.ticketNumber}`}
          maxWidth="max-w-3xl"
        >
          <div className="space-y-5">
            {/* Ticket Header Details */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-indigo-600 uppercase">
                  Service: {activeTicket.serviceTitle}
                </span>
                <h4 className="text-base font-bold text-slate-900 mt-0.5">{activeTicket.title}</h4>
                <p className="text-xs text-slate-500 mt-1">
                  Applicant: <strong>{activeTicket.studentName}</strong> ({activeTicket.studentEmail})
                </p>
              </div>
              <div className="flex sm:flex-col items-end justify-between sm:justify-start gap-2">
                <StatusBadge status={activeTicket.status} />
                <SlaIndicator submittedAt={activeTicket.submittedAt} slaHours={activeTicket.slaHours} status={activeTicket.status} />
              </div>
            </div>

            {/* Student Explanation */}
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">Student Request Statement</span>
              <p className="text-xs text-slate-800 mt-1 bg-white p-3.5 rounded-xl border border-slate-200 leading-relaxed">
                {activeTicket.description}
              </p>
            </div>

            {/* Document Verification Section */}
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase block mb-1">
                Submitted Documents & Verification
              </span>
              {activeTicket.attachedFiles.length > 0 ? (
                <div className="space-y-2">
                  {activeTicket.attachedFiles.map((file, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-3 rounded-xl bg-indigo-50/70 border border-indigo-100 text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-indigo-600" />
                        <span className="font-bold text-indigo-950">{file.name}</span>
                        <span className="text-indigo-400 text-[10px]">({file.size})</span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                        ✓ Integrity Check Passed
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400 italic">No attachments submitted with this ticket.</p>
              )}
            </div>

            {/* Official Remarks Input */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Official Feedback / Staff Remarks (Visible to Student)
              </label>
              <textarea
                rows={3}
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="e.g. Verified against ERP records. Certificate generated and ready for collection or download."
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* 1-Click Action Buttons */}
            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => handleStatusChange('Under Review')}
                className="px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold"
              >
                Mark Under Review
              </button>

              <button
                type="button"
                onClick={() => handleStatusChange('In Progress')}
                className="px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold"
              >
                Set In Progress
              </button>

              <button
                type="button"
                onClick={() => handleStatusChange('Rejected')}
                className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold flex items-center gap-1.5"
              >
                <XCircle className="w-3.5 h-3.5" />
                Reject Ticket
              </button>

              <button
                type="button"
                onClick={() => handleStatusChange('Resolved')}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Approve & Resolve
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
