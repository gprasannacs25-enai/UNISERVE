import React, { useState } from 'react';
import { 
  Search, 
  Clock, 
  CheckCircle2, 
  FileText, 
  ArrowRight,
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
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight">
          My Requests & Approvals
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 mt-1">
          Track official status, verification notes, and digital stamps across BMSCE administrative blocks.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="bg-white p-3 rounded-xl border border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search ticket # or keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-zinc-200 text-xs focus:outline-hidden focus:ring-1 focus:ring-zinc-900"
          />
        </div>

        <div className="flex items-center gap-1 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {['All', 'Active', 'Resolved', 'Rejected'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                statusFilter === status
                  ? 'bg-zinc-900 text-white'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Requests List */}
      <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
        {filteredRequests.length === 0 ? (
          <div className="p-8 text-center text-xs text-zinc-400">
            No matching requests found for your account.
          </div>
        ) : (
          <div className="divide-y divide-zinc-100">
            {filteredRequests.map((req) => (
              <div
                key={req.id}
                onClick={() => setSelectedRequest(req)}
                className="p-4 hover:bg-zinc-50 cursor-pointer transition-colors"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-[11px] font-bold text-zinc-800 bg-zinc-100 px-1.5 py-0.5 rounded border border-zinc-200">
                        {req.ticketNumber}
                      </span>
                      <PriorityBadge priority={req.priority} />
                      <span className="text-[11px] text-zinc-400">
                        {new Date(req.submittedAt).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    <h3 className="text-xs sm:text-sm font-semibold text-zinc-900 hover:text-zinc-700">
                      {req.title}
                    </h3>
                    <p className="text-xs text-zinc-500 line-clamp-1">
                      {req.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between lg:justify-end gap-3 pt-2 lg:pt-0 border-t lg:border-t-0 border-zinc-100">
                    <div className="text-left lg:text-right">
                      <div className="text-xs font-medium text-zinc-700">{req.department}</div>
                      <SlaIndicator submittedAt={req.submittedAt} slaHours={req.slaHours} status={req.status} />
                    </div>

                    <div className="flex items-center gap-2">
                      <StatusBadge status={req.status} />
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Audit Modal */}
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
                  Office: <span className="font-medium text-zinc-700">{selectedRequest.department}</span> | Assignee:{' '}
                  <span className="font-medium text-zinc-700">{selectedRequest.assignedStaff}</span>
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <PriorityBadge priority={selectedRequest.priority} />
                <StatusBadge status={selectedRequest.status} />
              </div>
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Submitted Statement</span>
              <p className="text-xs text-zinc-700 mt-1 bg-zinc-50 p-3 rounded-lg border border-zinc-200 leading-relaxed">
                {selectedRequest.description}
              </p>
            </div>

            {selectedRequest.attachedFiles && selectedRequest.attachedFiles.length > 0 && (
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Attached Documents</span>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {selectedRequest.attachedFiles.map((file, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-100 border border-zinc-200 text-zinc-800 text-xs font-medium"
                    >
                      <FileText className="w-3 h-3 text-zinc-500" />
                      <span>{file.name}</span>
                      <span className="text-zinc-400 text-[10px]">({file.size})</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedRequest.staffComments && (
              <div className="bg-emerald-50/70 border border-emerald-200 p-3 rounded-lg text-xs">
                <span className="font-semibold text-emerald-900">BMSCE Official Feedback</span>
                <p className="text-emerald-800 mt-0.5 leading-relaxed">{selectedRequest.staffComments}</p>
              </div>
            )}

            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block mb-2">Audit Trail</span>
              <div className="relative pl-5 space-y-3 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-zinc-200">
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
                      <p className="text-zinc-600 text-[11px] mt-0.5">{step.note}</p>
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
