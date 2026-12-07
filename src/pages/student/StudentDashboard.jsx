import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  Clock, 
  CheckCircle2, 
  PlusCircle, 
  ArrowRight, 
  UserCheck, 
  Building2,
  CalendarCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge, PriorityBadge } from '../../components/common/StatusBadge';
import { SlaIndicator } from '../../components/common/SlaIndicator';
import { Modal } from '../../components/common/Modal';

export const StudentDashboard = () => {
  const { currentUser, requests, staffList } = useApp();
  const [selectedRequest, setSelectedRequest] = useState(null);

  const myRequests = requests.filter(r => !r.isAnonymous || r.studentId === currentUser.studentId);
  const activeRequests = myRequests.filter(r => r.status !== 'Resolved' && r.status !== 'Rejected');
  const resolvedRequests = myRequests.filter(r => r.status === 'Resolved');

  return (
    <div className="space-y-6">
      {/* Minimalist BMSCE Header */}
      <div className="p-6 rounded-2xl bg-white border border-zinc-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-xs font-bold text-zinc-900 bg-zinc-100 px-2 py-0.5 rounded border border-zinc-200">
                {currentUser?.studentId || '1BM22CS042'}
              </span>
              <span className="text-xs text-zinc-500">•</span>
              <span className="text-xs text-zinc-600 font-medium">{currentUser?.department}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900">
              Welcome, {currentUser?.name}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500 mt-1 max-w-2xl leading-relaxed">
              BMSCE UniServe portal connects you directly with PJ Block Academic Counter, HOD office, Hostels, and CCF without visiting in person.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to="/student/services"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white font-medium text-xs shadow-xs transition-colors"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              New Application
            </Link>
            <Link
              to="/student/availability"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-800 font-medium text-xs border border-zinc-200 transition-colors"
            >
              <UserCheck className="w-3.5 h-3.5 text-zinc-500" />
              PJ Block / Deans
            </Link>
          </div>
        </div>
      </div>

      {/* Minimalist Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white p-4 rounded-xl border border-zinc-200">
          <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider block">Active Requests</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-zinc-900">{activeRequests.length}</span>
            <span className="text-[11px] text-zinc-400">Processing</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-zinc-200">
          <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider block">Resolved</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-emerald-700">{resolvedRequests.length}</span>
            <span className="text-[11px] text-zinc-400">Completed</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-zinc-200">
          <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider block">Avg Turnaround</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-zinc-900">24h</span>
            <span className="text-[11px] text-emerald-600 font-medium">96% On Time</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-zinc-200">
          <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider block">Campus UniHelp</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-zinc-900">3 Topics</span>
            <Link to="/student/unihelp" className="text-[11px] text-zinc-600 hover:text-zinc-900 font-medium underline">
              Browse
            </Link>
          </div>
        </div>
      </div>

      {/* Two Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Active Request Tracker */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-zinc-200 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-100 bg-zinc-50/60">
            <div>
              <h2 className="text-sm font-bold text-zinc-900">Active Requests & Status</h2>
              <p className="text-[11px] text-zinc-500">Live progress tracking across BMSCE departments</p>
            </div>
            <Link
              to="/student/my-requests"
              className="text-xs font-semibold text-zinc-700 hover:text-zinc-900 flex items-center gap-1"
            >
              All ({myRequests.length})
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="divide-y divide-zinc-100">
            {myRequests.slice(0, 3).map((req) => (
              <div
                key={req.id}
                onClick={() => setSelectedRequest(req)}
                className="p-4 hover:bg-zinc-50/80 cursor-pointer transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-[11px] font-bold text-zinc-800 bg-zinc-100 px-1.5 py-0.5 rounded border border-zinc-200">
                      {req.ticketNumber}
                    </span>
                    <h3 className="text-xs sm:text-sm font-semibold text-zinc-900 hover:text-zinc-700">
                      {req.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <PriorityBadge priority={req.priority} />
                    <StatusBadge status={req.status} />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500 mt-2">
                  <div className="flex items-center gap-3">
                    <span>🏢 {req.department}</span>
                    <span>👤 {req.assignedStaff}</span>
                  </div>
                  <SlaIndicator submittedAt={req.submittedAt} slaHours={req.slaHours} status={req.status} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Live PJ Block & Faculty Presence */}
        <div className="bg-white rounded-2xl border border-zinc-200 p-5">
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-zinc-100">
            <div className="flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-zinc-700" />
              <h2 className="text-xs font-bold text-zinc-900 uppercase tracking-wide">
                Faculty & Dean Status
              </h2>
            </div>
            <Link
              to="/student/availability"
              className="text-[11px] font-medium text-zinc-500 hover:text-zinc-900"
            >
              Directory
            </Link>
          </div>

          <div className="space-y-3">
            {staffList.slice(0, 3).map((staff) => {
              const isAvailable = staff.status === 'In Office';
              const isMeeting = staff.status === 'In Meeting';

              return (
                <div
                  key={staff.id}
                  className="p-3 rounded-xl border border-zinc-200/80 bg-zinc-50/40 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-zinc-900">{staff.name}</p>
                      <p className="text-[11px] text-zinc-500">{staff.roleTitle}</p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${
                        isAvailable
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : isMeeting
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-rose-50 text-rose-800 border border-rose-200'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isAvailable ? 'bg-emerald-500' : isMeeting ? 'bg-amber-500' : 'bg-rose-500'}`} />
                      {staff.status}
                    </span>
                  </div>

                  <p className="text-[11px] text-zinc-600 mt-2 italic bg-white p-2 rounded border border-zinc-100">
                    "{staff.statusNote}"
                  </p>
                  <div className="mt-2 text-[10px] text-zinc-400 flex items-center justify-between">
                    <span>📍 {staff.location}</span>
                    <span>{staff.lastUpdated}</span>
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
          title={`Ticket Audit: ${selectedRequest.ticketNumber}`}
        >
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-zinc-100">
              <div>
                <h4 className="text-sm font-bold text-zinc-900">{selectedRequest.title}</h4>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Department: {selectedRequest.department} | Assigned: {selectedRequest.assignedStaff}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <PriorityBadge priority={selectedRequest.priority} />
                <StatusBadge status={selectedRequest.status} />
              </div>
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase text-zinc-400">Statement</span>
              <p className="text-xs text-zinc-700 mt-1 bg-zinc-50 p-3 rounded-lg border border-zinc-200">
                {selectedRequest.description}
              </p>
            </div>

            {selectedRequest.staffComments && (
              <div className="bg-emerald-50/70 border border-emerald-200 p-3 rounded-lg text-xs">
                <span className="font-bold text-emerald-900">BMSCE Official Feedback</span>
                <p className="text-emerald-800 mt-0.5">{selectedRequest.staffComments}</p>
              </div>
            )}

            <div>
              <span className="text-[10px] font-bold uppercase text-zinc-400 block mb-2">Live Timeline</span>
              <div className="relative pl-5 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-zinc-200">
                {selectedRequest.timeline.map((step, idx) => (
                  <div key={idx} className="relative text-xs">
                    <div className="absolute -left-5 top-0.5 w-4 h-4 rounded-full bg-zinc-900 text-white flex items-center justify-center ring-4 ring-white">
                      <CheckCircle2 className="w-2.5 h-2.5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-zinc-800">{step.status}</span>
                        <span className="text-[10px] text-zinc-400">{step.time}</span>
                      </div>
                      <p className="text-zinc-600 mt-0.5 text-[11px]">{step.note}</p>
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
