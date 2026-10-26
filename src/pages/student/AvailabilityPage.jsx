import React, { useState } from 'react';
import { 
  UserCheck, 
  MapPin, 
  Mail, 
  Clock, 
  Bell, 
  Calendar, 
  Check, 
  Search,
  CheckCircle2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';

export const AvailabilityPage = () => {
  const { staffList } = useApp();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [appointmentModal, setAppointmentModal] = useState(null);
  const [notifySuccess, setNotifySuccess] = useState(null);

  const filteredStaff = staffList.filter((staff) => {
    const matchesSearch = 
      staff.name.toLowerCase().includes(search.toLowerCase()) ||
      staff.roleTitle.toLowerCase().includes(search.toLowerCase()) ||
      staff.department.toLowerCase().includes(search.toLowerCase());

    if (filter === 'All') return matchesSearch;
    return matchesSearch && staff.status === filter;
  });

  const handleNotifyMe = (staff) => {
    setNotifySuccess(staff.name);
    setTimeout(() => setNotifySuccess(null), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          Dean & Staff Real-Time Availability
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Stop standing outside locked cabins. Check live office statuses, scheduled meetings, and office hours before visiting.
        </p>
      </div>

      {notifySuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Alert activated! You will receive a notification the moment {notifySuccess} updates their status to "In Office".
        </div>
      )}

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search dean, HOD, or office..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          {['All', 'In Office', 'In Meeting', 'Away'].map((st) => (
            <button
              key={st}
              onClick={() => setFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                filter === st
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Staff Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredStaff.map((staff) => {
          const isOffice = staff.status === 'In Office';
          const isMeeting = staff.status === 'In Meeting';

          return (
            <div
              key={staff.id}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex flex-col justify-between hover:shadow-md transition-all"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{staff.name}</h3>
                    <p className="text-xs font-semibold text-indigo-700">{staff.roleTitle}</p>
                    <p className="text-xs text-slate-500">{staff.department}</p>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                      isOffice
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        : isMeeting
                        ? 'bg-amber-100 text-amber-800 border border-amber-200'
                        : 'bg-rose-100 text-rose-800 border border-rose-200'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${isOffice ? 'bg-emerald-600' : isMeeting ? 'bg-amber-600' : 'bg-rose-600'}`} />
                    {staff.status}
                  </span>
                </div>

                {/* Status Note Box */}
                <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-bold uppercase mb-1">
                    <span>Live Schedule Note</span>
                    <span>Updated {staff.lastUpdated}</span>
                  </div>
                  <p className="text-xs text-slate-700 italic">
                    "{staff.statusNote}"
                  </p>
                </div>

                {/* Contact & Location */}
                <div className="mt-4 space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <span>{staff.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <span>{staff.email}</span>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-2">
                {isOffice ? (
                  <button
                    onClick={() => setAppointmentModal(staff)}
                    className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    Book 10-min Drop-in Slot
                  </button>
                ) : (
                  <button
                    onClick={() => handleNotifyMe(staff)}
                    className="flex-1 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Bell className="w-3.5 h-3.5 text-slate-500" />
                    Notify Me When Available
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Appointment Booking Modal */}
      {appointmentModal && (
        <Modal
          isOpen={Boolean(appointmentModal)}
          onClose={() => setAppointmentModal(null)}
          title={`Quick Drop-In Slot: ${appointmentModal.name}`}
        >
          <div className="space-y-4">
            <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-100 text-xs text-indigo-900">
              <span className="font-bold">Official Cabin:</span> {appointmentModal.location} <br />
              <span className="font-bold">Walk-in Window:</span> Today between 2:00 PM – 3:30 PM
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Select 10-minute Window
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {['2:15 PM - 2:25 PM', '2:30 PM - 2:40 PM', '2:45 PM - 2:55 PM', '3:00 PM - 3:10 PM'].map((slot, i) => (
                  <button
                    key={i}
                    type="button"
                    className="p-2 rounded-lg border border-indigo-200 bg-white hover:bg-indigo-600 hover:text-white text-xs font-semibold text-slate-700 transition-all text-center"
                    onClick={() => {
                      alert(`Slot booked for ${slot} with ${appointmentModal.name}. Confirmation sent to your student email.`);
                      setAppointmentModal(null);
                    }}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-[11px] text-slate-400">
              Drop-in slots guarantee priority queue entry without disrupting scheduled academic meetings.
            </p>
          </div>
        </Modal>
      )}
    </div>
  );
};
