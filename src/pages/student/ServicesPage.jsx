import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FileBadge, 
  CreditCard, 
  CalendarCheck, 
  Building, 
  Wifi, 
  ShieldAlert, 
  Clock, 
  Upload, 
  Check, 
  EyeOff,
  Send,
  FileText
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';

export const ServicesPage = () => {
  const { servicesCatalog, createRequest } = useApp();
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeService, setActiveService] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    isAnonymous: false,
    files: [],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successModal, setSuccessModal] = useState(null);

  const categories = ['All', 'Academics', 'Hostel', 'Administration', 'Technical'];

  const filteredServices = selectedCategory === 'All'
    ? servicesCatalog
    : servicesCatalog.filter(s => s.category === selectedCategory);

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'FileBadge': return FileBadge;
      case 'CreditCard': return CreditCard;
      case 'CalendarCheck': return CalendarCheck;
      case 'Building': return Building;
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
    }, 350);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight">
          BMSCE Service Catalog
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 mt-1">
          Select an official campus service, submit required documents, and receive digitally stamped approvals.
        </p>
      </div>

      {/* Minimalist Filter Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-zinc-200 pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              selectedCategory === cat
                ? 'bg-zinc-900 text-white'
                : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredServices.map((service) => {
          const IconComponent = getIcon(service.icon);
          return (
            <div
              key={service.id}
              className="bg-white rounded-xl border border-zinc-200 p-5 flex flex-col justify-between hover:border-zinc-300 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="p-2 rounded-lg bg-zinc-100 text-zinc-800">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-medium text-zinc-500">
                    <Clock className="w-3 h-3 text-zinc-400" />
                    <span>SLA: {service.slaHours}h</span>
                  </div>
                </div>

                <h3 className="text-sm font-bold text-zinc-900 mt-3 leading-snug">
                  {service.title}
                </h3>
                <p className="text-[11px] font-medium text-zinc-500 mt-0.5">
                  🏢 {service.department}
                </p>
                <p className="text-xs text-zinc-600 mt-2 leading-relaxed">
                  {service.description}
                </p>

                {/* Requirements */}
                <div className="mt-4 pt-3 border-t border-zinc-100">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block mb-1">
                    Required for Verification:
                  </span>
                  <ul className="space-y-1">
                    {service.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-center gap-1.5 text-[11px] text-zinc-500">
                        <Check className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-zinc-100">
                <button
                  onClick={() => handleOpenApply(service)}
                  className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white font-medium text-xs transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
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
          title={`BMSCE Service Application: ${activeService.title}`}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="p-3 rounded-lg bg-zinc-50 border border-zinc-200 text-xs text-zinc-700">
              <span className="font-semibold text-zinc-900">Office:</span> {activeService.department} |{' '}
              <span className="font-semibold text-zinc-900">Turnaround SLA:</span> {activeService.slaHours} hours
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">
                Subject / Purpose *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-zinc-200 text-xs sm:text-sm focus:outline-hidden focus:ring-1 focus:ring-zinc-900"
                placeholder="e.g. Study Certificate for Post-Matric SSP 2026"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">
                  Urgency / Priority
                </label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-zinc-200 text-xs sm:text-sm focus:outline-hidden focus:ring-1 focus:ring-zinc-900"
                >
                  <option value="Low">Low - Normal processing</option>
                  <option value="Medium">Medium - Regular requirement</option>
                  <option value="High">High - Approaching portal deadline</option>
                  <option value="Urgent">Urgent - Emergency</option>
                </select>
              </div>

              <div className="flex flex-col justify-end">
                <label className="flex items-center gap-2 p-2 rounded-lg border border-zinc-200 hover:bg-zinc-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isAnonymous}
                    onChange={(e) => setFormData({ ...formData, isAnonymous: e.target.checked })}
                    className="w-3.5 h-3.5 text-zinc-900 rounded"
                  />
                  <div className="text-xs">
                    <span className="font-semibold text-zinc-800 flex items-center gap-1">
                      <EyeOff className="w-3 h-3 text-zinc-500" />
                      Anonymous Submission
                    </span>
                    <span className="text-[10px] text-zinc-400 block">Hide USN & name</span>
                  </div>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">
                Details & Academic Information *
              </label>
              <textarea
                required
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-zinc-200 text-xs sm:text-sm focus:outline-hidden focus:ring-1 focus:ring-zinc-900"
                placeholder="Provide student USN, semester, proctor name, or specific dates..."
              />
            </div>

            {/* Document Upload */}
            <div>
              <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">
                Attach Supporting Document (Fee Challan / Invitation)
              </label>
              <div className="border border-dashed border-zinc-300 rounded-lg p-3 text-center hover:border-zinc-500 transition-colors bg-zinc-50/50">
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  onChange={handleMockFileUpload}
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Upload className="w-5 h-5 text-zinc-400 mx-auto mb-1" />
                  <span className="text-xs font-medium text-zinc-700 hover:underline">
                    Click to attach file
                  </span>
                  <span className="text-[10px] text-zinc-400 block mt-0.5">
                    PDF, JPG, PNG up to 5MB
                  </span>
                </label>
              </div>

              {formData.files.length > 0 && (
                <div className="mt-2 space-y-1">
                  {formData.files.map((f, i) => (
                    <div key={i} className="flex items-center justify-between text-xs bg-zinc-100 text-zinc-800 px-2.5 py-1 rounded border border-zinc-200">
                      <span className="font-medium">{f.name}</span>
                      <span className="text-zinc-400 text-[10px]">{f.size}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-zinc-100">
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-600 hover:bg-zinc-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white font-medium text-xs transition-colors"
              >
                {isSubmitting ? 'Submitting...' : 'Register Ticket'}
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
          title="BMSCE Application Submitted"
        >
          <div className="text-center py-3 space-y-3 text-xs">
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
              <Check className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-zinc-900">
                Ticket Number: {successModal.ticketNumber}
              </h3>
              <p className="text-zinc-500 mt-0.5">
                Routed to <strong>{successModal.department}</strong>.
              </p>
            </div>
            <div className="bg-zinc-50 p-3 rounded-lg border border-zinc-200 text-left text-zinc-600 space-y-1">
              <div><span className="font-semibold text-zinc-800">Subject:</span> {successModal.title}</div>
              <div><span className="font-semibold text-zinc-800">SLA Window:</span> {successModal.slaHours} working hours</div>
              <div><span className="font-semibold text-zinc-800">Status:</span> Submitted (Awaiting department verification)</div>
            </div>
            <div className="pt-2">
              <button
                onClick={() => {
                  setSuccessModal(null);
                  navigate('/student/my-requests');
                }}
                className="px-4 py-2 rounded-lg bg-zinc-900 text-white font-medium text-xs hover:bg-zinc-800"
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
