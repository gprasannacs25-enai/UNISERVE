import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StatusBadge, PriorityBadge } from '../../components/common/StatusBadge';
import { SlaIndicator } from '../../components/common/SlaIndicator';
import { Modal } from '../../components/common/Modal';

export const MyRequestsPage = () => {
  const { requests, currentUser } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedRequest, setSelectedRequest] = useState(null);

  // Filter student requests
  const myRequests = requests.filter(r => !r.isAnonymous || r.studentId === currentUser.studentId);

  const filteredRequests = myRequests.filter(req => {
    const matchesSearch = 
      req.ticketNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.department.toLowerCase().includes(searchTerm.toLowerCase());

    if (statusFilter === 'All') return matchesSearch;
    if (statusFilter === 'Active') return matchesSearch && (req.status !== 'Resolved' && req.status !== 'Rejected');
    if (statusFilter === 'Resolved') return matchesSearch && req.status === 'Resolved';
    if (statusFilter === 'Rejected') return matchesSearch && req.status === 'Rejected';
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          My Requests & Approvals
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Monitor real-time progress, staff feedback, and verification stamps across all campus offices.
        </p>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search ticket # or keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {['All', 'Active', 'Resolved', 'Rejected'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                statusFilter === status
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Requests Table / Cards */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        {filteredRequests.length === 0 ? (
          <div className="p-12 text-center">
            <Clock className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-bold text-slate-700">No requests found</p>
            <p className="text-xs text-slate-400 mt-1">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredRequests.map((req) => (
              <div
                key={req.id}
                onClick={() => setSelectedRequest(req)}
                className="p-4 sm:p-5 hover:bg-slate-50 cursor-pointer transition-colors"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                        {req.ticketNumber}
                      </span>
                      <PriorityBadge priority={req.priority} />
                      <span className="text-xs text-slate-400">
                        Submitted: {new Date(req.submittedAt).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 hover:text-indigo-600 transition-colors">
                      {req.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-1">
                      {req.description}
                    </p>
                  </div>

                  {/* Right: Department, SLA & Status */}
                  <div className="flex items-center justify-between lg:justify-end gap-4 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                    <div className="text-left lg:text-right">
                      <div className="text-xs font-bold text-slate-700">{req.department}</div>
                      <SlaIndicator submittedAt={req.submittedAt} slaHours={req.slaHours} status={req.status} />
                    </div>

                    <div className="flex items-center gap-3">
                      <StatusBadge status={req.status} />
                      <ArrowRight className="w-4 h-4 text-slate-400" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Ticket Details & Timeline Modal */}
      {selectedRequest && (
        <Modal
          isOpen={Boolean(selectedRequest)}
          onClose={() => setSelectedRequest(null)}
          title={`Ticket Audit: ${selectedRequest.ticketNumber}`}
        >
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h4 className="text-base font-bold text-slate-900">{selectedRequest.title}</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Department: <strong className="text-slate-700">{selectedRequest.department}</strong> | In-Charge:{' '}
                  <strong className="text-slate-700">{selectedRequest.assignedStaff}</strong>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <PriorityBadge priority={selectedRequest.priority} />
                <StatusBadge status={selectedRequest.status} />
              </div>
            </div>

            {/* Description */}
            <div>
              <span className="text-xs font-bold uppercase text-slate-400">Submitted Statement</span>
              <p className="text-xs text-slate-700 mt-1 bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed">
                {selectedRequest.description}
              </p>
            </div>

            {/* Attached Documents */}
            {selectedRequest.attachedFiles && selectedRequest.attachedFiles.length > 0 && (
              <div>
                <span className="text-xs font-bold uppercase text-slate-400">Supporting Attachments</span>
                <div className="mt-1 flex flex-wrap gap-2">
                  {selectedRequest.attachedFiles.map((file, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-medium"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>{file.name}</span>
                      <span className="text-indigo-400 text-[10px]">({file.size})</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Staff Remarks */}
            {selectedRequest.staffComments && (
              <div className="bg-emerald-50 border border-emerald-100 p-3.5 rounded-xl">
                <span className="text-xs font-bold text-emerald-800">Department Remark / Resolution Note</span>
                <p className="text-xs text-emerald-700 mt-1 leading-relaxed">{selectedRequest.staffComments}</p>
              </div>
            )}

            {/* Full Stepper Timeline */}
            <div>
              <span className="text-xs font-bold uppercase text-slate-400 block mb-3">Audit Trail & Timeline</span>
              <div className="relative pl-6 space-y-5 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-indigo-100">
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
