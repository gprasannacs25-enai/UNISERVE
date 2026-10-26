import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FileBadge, 
  CreditCard, 
  CalendarCheck, 
  Wrench, 
  Wifi, 
  ShieldAlert, 
  Clock, 
  Upload, 
  Check, 
  AlertCircle,
  FileText,
  Send,
  EyeOff
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';

export const ServicesPage = () => {
  const { servicesCatalog, createRequest } = useApp();
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeService, setActiveService] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    isAnonymous: false,
    files: [],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successModal, setSuccessModal] = useState(null);

  const categories = ['All', 'Academics', 'Administration', 'Maintenance', 'Technical'];

  const filteredServices = selectedCategory === 'All'
    ? servicesCatalog
    : servicesCatalog.filter(s => s.category === selectedCategory);

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'FileBadge': return FileBadge;
      case 'CreditCard': return CreditCard;
      case 'CalendarCheck': return CalendarCheck;
      case 'Wrench': return Wrench;
      case 'Wifi': return Wifi;
      case 'ShieldAlert': return ShieldAlert;
      default: return FileText;
    }
  };

  const handleOpenApply = (service) => {
    setActiveService(service);
    setFormData({
      title: `${service.title} - Request`,
      description: '',
      priority: 'Medium',
      isAnonymous: false,
      files: [],
    });
  };

  const handleMockFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        files: [...prev.files, { name: file.name, size: `${(file.size / (1024 * 1024)).toFixed(2)} MB` }]
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) {
      alert('Please fill in both the title and details.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const created = createRequest({
        serviceId: activeService.id,
        title: formData.title,
        description: formData.description,
        priority: formData.priority,
        isAnonymous: formData.isAnonymous,
        attachedFiles: formData.files,
      });

      setIsSubmitting(false);
      setActiveService(null);
      setSuccessModal(created);
    }, 400);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          Campus Service Catalog
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Select an official service, upload required documents, and track approval status digitally.
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === cat
                ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredServices.map((service) => {
          const IconComponent = getIcon(service.icon);
          return (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex flex-col justify-between hover:shadow-md hover:border-indigo-200 transition-all"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="p-3 rounded-xl bg-indigo-50 text-indigo-700">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    <span>SLA: {service.slaHours}h</span>
                  </div>
                </div>

                <h3 className="text-base font-bold text-slate-900 mt-4 leading-snug">
                  {service.title}
                </h3>
                <p className="text-xs font-semibold text-indigo-600 mt-0.5">
                  🏢 {service.department}
                </p>
                <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">
                  {service.description}
                </p>

                {/* Requirements */}
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <span className="text-[11px] font-bold uppercase text-slate-400 block mb-1.5">
                    Required for Approval:
                  </span>
                  <ul className="space-y-1">
                    {service.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-slate-500">
                        <Check className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-3">
                <button
                  onClick={() => handleOpenApply(service)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm shadow-xs transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Apply / Request
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Application Form Modal */}
      {activeService && (
        <Modal
          isOpen={Boolean(activeService)}
          onClose={() => setActiveService(null)}
          title={`New Request: ${activeService.title}`}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="p-3 rounded-xl bg-indigo-50/70 border border-indigo-100 text-xs text-indigo-900">
              <span className="font-bold">Target Department:</span> {activeService.department} |{' '}
              <span className="font-bold">Guaranteed SLA:</span> {activeService.slaHours} working hours
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Request Subject / Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                placeholder="e.g. Bonafide for Visa renewal"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Urgency / Priority
                </label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Low">Low - Routine</option>
                  <option value="Medium">Medium - Normal</option>
                  <option value="High">High - Approaching Deadline</option>
                  <option value="Urgent">Urgent - Critical / Emergency</option>
                </select>
              </div>

              {/* Anonymous Toggle (Especially for Grievance) */}
              <div className="flex flex-col justify-end">
                <label className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isAnonymous}
                    onChange={(e) => setFormData({ ...formData, isAnonymous: e.target.checked })}
                    className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                  />
                  <div className="text-xs">
                    <span className="font-bold text-slate-800 flex items-center gap-1">
                      <EyeOff className="w-3.5 h-3.5 text-slate-500" />
                      Submit Anonymously
                    </span>
                    <span className="text-[10px] text-slate-400 block">Hide identity from department</span>
                  </div>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Detailed Reason & Specifications *
              </label>
              <textarea
                required
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                placeholder="Mention specific room numbers, dates, purpose, or registration numbers..."
              />
            </div>

            {/* Document Upload */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Attach Supporting Document(s)
              </label>
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 text-center hover:border-indigo-400 transition-colors bg-slate-50/50">
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  onChange={handleMockFileUpload}
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Upload className="w-6 h-6 text-slate-400 mx-auto mb-1" />
                  <span className="text-xs font-semibold text-indigo-600 hover:underline">
                    Click to attach document
                  </span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">
                    PDF, JPG, PNG up to 5MB
                  </span>
                </label>
              </div>

              {formData.files.length > 0 && (
                <div className="mt-2 space-y-1">
                  {formData.files.map((f, i) => (
                    <div key={i} className="flex items-center justify-between text-xs bg-indigo-50 text-indigo-900 px-3 py-1.5 rounded-lg border border-indigo-100">
                      <span className="font-medium">{f.name}</span>
                      <span className="text-slate-400 text-[10px]">{f.size}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2"
              >
                {isSubmitting ? 'Registering...' : 'Confirm & Submit'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Success Modal */}
      {successModal && (
        <Modal
          isOpen={Boolean(successModal)}
          onClose={() => setSuccessModal(null)}
          title="Request Registered Successfully"
        >
          <div className="text-center py-4 space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Ticket Created: {successModal.ticketNumber}
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Your request has been routed to <strong>{successModal.department}</strong>.
              </p>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-left text-xs space-y-1.5">
              <div><span className="font-bold">Subject:</span> {successModal.title}</div>
              <div><span className="font-bold">SLA Window:</span> {successModal.slaHours} working hours</div>
              <div><span className="font-bold">Status:</span> Submitted (Awaiting Department Verification)</div>
            </div>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  setSuccessModal(null);
                  navigate('/student/my-requests');
                }}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-xs sm:text-sm shadow-xs hover:bg-indigo-700"
              >
                View in My Requests
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
