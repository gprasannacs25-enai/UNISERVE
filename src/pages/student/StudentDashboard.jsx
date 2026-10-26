import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  PlusCircle, 
  ArrowRight, 
  UserCheck, 
  HelpCircle,
  ShieldAlert,
  Wrench,
  FileBadge,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge, PriorityBadge } from '../../components/common/StatusBadge';
import { SlaIndicator } from '../../components/common/SlaIndicator';
import { Modal } from '../../components/common/Modal';

export const StudentDashboard = () => {
  const { currentUser, requests, staffList } = useApp();
  const [selectedRequest, setSelectedRequest] = useState(null);

  // Student specific requests
  const myRequests = requests.filter(r => !r.isAnonymous || r.studentId === currentUser.studentId);
  const activeRequests = myRequests.filter(r => r.status !== 'Resolved' && r.status !== 'Rejected');
  const resolvedRequests = myRequests.filter(r => r.status === 'Resolved');

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white p-6 sm:p-8 shadow-xl">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/30 text-indigo-200 border border-indigo-400/30 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
            UniServe Campus Operating System
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Welcome back, {currentUser?.name}!
          </h1>
          <p className="mt-2 text-indigo-100 text-sm leading-relaxed">
            Need a bonafide certificate, OD approval, or room repair? Submit once, track the timeline in real time, and skip the office queue.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              to="/student/services"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-indigo-950 font-bold text-xs sm:text-sm shadow-md hover:bg-indigo-50 transition-all"
            >
              <PlusCircle className="w-4 h-4 text-indigo-600" />
              Apply for a Service
            </Link>
            <Link
              to="/student/availability"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-700/60 hover:bg-indigo-700/90 text-white font-semibold text-xs sm:text-sm border border-indigo-500/40 transition-all"
            >
              <UserCheck className="w-4 h-4 text-indigo-300" />
              Check Staff Availability
            </Link>
          </div>
        </div>

        {/* Subtle decorative background circles */}
        <div className="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-indigo-500/10 blur-2xl" />
        <div className="absolute right-32 -top-12 w-48 h-48 rounded-full bg-violet-500/10 blur-xl" />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Requests</span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">{activeRequests.length}</span>
            <span className="text-xs text-slate-500">In processing</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Resolved</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">{resolvedRequests.length}</span>
            <span className="text-xs text-slate-500">Completed</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Avg Turnaround</span>
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">&lt; 24h</span>
            <span className="text-xs text-emerald-600 font-semibold">98% SLA Met</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Community Help</span>
            <div className="p-2 rounded-xl bg-violet-50 text-violet-600">
              <HelpCircle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">3 Posts</span>
            <span className="text-xs text-indigo-600 font-semibold hover:underline">
              <Link to="/student/unihelp">Open UniHelp</Link>
            </span>
          </div>
        </div>
      </div>

      {/* Grid: Live Staff Status Widget & Quick Action Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Recent Applications & Live Tracking */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <div>
              <h2 className="text-base font-bold text-slate-900">Live Request Tracking</h2>
              <p className="text-xs text-slate-500">Click any ticket to inspect the approval timeline</p>
            </div>
            <Link
              to="/student/my-requests"
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
            >
              View all ({myRequests.length})
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {myRequests.slice(0, 3).map((req) => (
              <div
                key={req.id}
                onClick={() => setSelectedRequest(req)}
                className="p-4 sm:p-5 hover:bg-slate-50/80 cursor-pointer transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                      {req.ticketNumber}
                    </span>
                    <h3 className="text-sm font-bold text-slate-800 hover:text-indigo-600 transition-colors">
                      {req.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <PriorityBadge priority={req.priority} />
                    <StatusBadge status={req.status} />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mt-2">
                  <div className="flex items-center gap-4">
                    <span>🏢 {req.department}</span>
                    <span>👤 {req.assignedStaff}</span>
                  </div>
                  <SlaIndicator submittedAt={req.submittedAt} slaHours={req.slaHours} status={req.status} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Col: Live Staff & Dean Availability Snapshot */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-indigo-600" />
              <h2 className="text-sm font-bold text-slate-900">Dean & Staff In-Office</h2>
            </div>
            <Link
              to="/student/availability"
              className="text-xs font-semibold text-indigo-600 hover:underline"
            >
              Full List
            </Link>
          </div>

          <div className="space-y-3">
            {staffList.slice(0, 3).map((staff) => {
              const isAvailable = staff.status === 'In Office';
              const isMeeting = staff.status === 'In Meeting';

              return (
                <div
                  key={staff.id}
                  className="p-3 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-slate-800">{staff.name}</p>
                      <p className="text-[11px] text-slate-500">{staff.roleTitle}</p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        isAvailable
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          : isMeeting
                          ? 'bg-amber-100 text-amber-800 border border-amber-200'
                          : 'bg-rose-100 text-rose-800 border border-rose-200'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isAvailable ? 'bg-emerald-600' : isMeeting ? 'bg-amber-600' : 'bg-rose-600'}`} />
                      {staff.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-2 italic bg-white p-1.5 rounded border border-slate-100">
                    "{staff.statusNote}"
                  </p>
                  <div className="mt-2 text-[10px] text-slate-400 flex items-center justify-between">
                    <span>📍 {staff.location}</span>
                    <span>Updated {staff.lastUpdated}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Ticket Details & Timeline Modal */}
      {selectedRequest && (
        <Modal
          isOpen={Boolean(selectedRequest)}
          onClose={() => setSelectedRequest(null)}
          title={`Ticket Details — ${selectedRequest.ticketNumber}`}
        >
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h4 className="text-base font-bold text-slate-900">{selectedRequest.title}</h4>
                <p className="text-xs text-slate-500 mt-0.5">Department: {selectedRequest.department} | Assigned to: {selectedRequest.assignedStaff}</p>
              </div>
              <div className="flex items-center gap-2">
                <PriorityBadge priority={selectedRequest.priority} />
                <StatusBadge status={selectedRequest.status} />
              </div>
            </div>

            {/* Description */}
            <div>
              <span className="text-xs font-bold uppercase text-slate-400">Request Reason</span>
              <p className="text-sm text-slate-700 mt-1 bg-slate-50 p-3 rounded-xl border border-slate-100">
                {selectedRequest.description}
              </p>
            </div>

            {/* Attached Files */}
            {selectedRequest.attachedFiles && selectedRequest.attachedFiles.length > 0 && (
              <div>
                <span className="text-xs font-bold uppercase text-slate-400">Attached Documents</span>
                <div className="mt-1 flex flex-wrap gap-2">
                  {selectedRequest.attachedFiles.map((file, idx) => (
                    <div key={idx} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-medium">
                      <FileText className="w-3.5 h-3.5" />
                      <span>{file.name}</span>
                      <span className="text-indigo-400 text-[10px]">({file.size})</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Staff Comments */}
            {selectedRequest.staffComments && (
              <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl">
                <span className="text-xs font-bold text-emerald-800">Official Staff Remarks</span>
                <p className="text-xs text-emerald-700 mt-0.5">{selectedRequest.staffComments}</p>
              </div>
            )}

            {/* Stepper Timeline */}
            <div>
              <span className="text-xs font-bold uppercase text-slate-400 block mb-3">Live Progress Timeline</span>
              <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-indigo-100">
                {selectedRequest.timeline.map((step, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-6 top-0.5 w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center ring-4 ring-white shadow-xs">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-800">{step.status}</span>
                        <span className="text-[10px] text-slate-400">{step.time}</span>
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5">{step.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
