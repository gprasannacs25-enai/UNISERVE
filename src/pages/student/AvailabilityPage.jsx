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
      staff.department.toLowerCase().includes(search.toLowerCase()) ||
      staff.location.toLowerCase().includes(search.toLowerCase());

    if (filter === 'All') return matchesSearch;
    return matchesSearch && staff.status === filter;
  });

  const handleNotifyMe = (staff) => {
    setNotifySuccess(staff.name);
    setTimeout(() => setNotifySuccess(null), 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight">
          BMSCE Faculty & Dean Availability
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 mt-1">
          Real-time physical presence indicators across PJ Block, NAB, and Hostel administrative cabins.
        </p>
      </div>

      {notifySuccess && (
        <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Alert set. You will be notified immediately when {notifySuccess} checks into office.
        </div>
      )}

      {/* Filter and Search */}
      <div className="bg-white p-3 rounded-xl border border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search dean, HOD, cabin, or block..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-zinc-200 text-xs focus:ring-1 focus:ring-zinc-900"
          />
        </div>

        <div className="flex items-center gap-1 w-full sm:w-auto">
          {['All', 'In Office', 'In Meeting', 'Away'].map((st) => (
            <button
              key={st}
              onClick={() => setFilter(st)}
              className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                filter === st
                  ? 'bg-zinc-900 text-white'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredStaff.map((staff) => {
          const isOffice = staff.status === 'In Office';
          const isMeeting = staff.status === 'In Meeting';

          return (
            <div
              key={staff.id}
              className="bg-white rounded-xl border border-zinc-200 p-5 flex flex-col justify-between hover:border-zinc-300 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-zinc-900">{staff.name}</h3>
                    <p className="text-xs font-medium text-zinc-700">{staff.roleTitle}</p>
                    <p className="text-[11px] text-zinc-400">{staff.department}</p>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-medium ${
                      isOffice
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : isMeeting
                        ? 'bg-amber-50 text-amber-800 border border-amber-200'
                        : 'bg-rose-50 text-rose-800 border border-rose-200'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${isOffice ? 'bg-emerald-500' : isMeeting ? 'bg-amber-500' : 'bg-rose-500'}`} />
                    {staff.status}
                  </span>
                </div>

                <div className="mt-3 p-2.5 rounded-lg bg-zinc-50 border border-zinc-100 text-xs">
                  <div className="flex items-center justify-between text-[10px] text-zinc-400 font-medium uppercase mb-0.5">
                    <span>Live Schedule Note</span>
                    <span>{staff.lastUpdated}</span>
                  </div>
                  <p className="text-zinc-700 italic text-[11px]">
                    "{staff.statusNote}"
                  </p>
                </div>

                <div className="mt-3 space-y-1 text-xs text-zinc-600">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-zinc-400 flex-shrink-0" />
                    <span className="text-[11px]">{staff.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-zinc-400 flex-shrink-0" />
                    <span className="text-[11px] font-mono">{staff.email}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center gap-2">
                {isOffice ? (
                  <button
                    onClick={() => setAppointmentModal(staff)}
                    className="flex-1 py-1.5 px-3 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white font-medium text-xs transition-colors flex items-center justify-center gap-1"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    Book 10-min Drop-in Slot
                  </button>
                ) : (
                  <button
                    onClick={() => handleNotifyMe(staff)}
                    className="flex-1 py-1.5 px-3 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-medium text-xs transition-colors flex items-center justify-center gap-1"
                  >
                    <Bell className="w-3.5 h-3.5 text-zinc-500" />
                    Notify Me When In Office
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
          title={`BMSCE Drop-in Slot: ${appointmentModal.name}`}
        >
          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-lg bg-zinc-50 border border-zinc-200 text-zinc-700">
              <div><strong className="text-zinc-900">Cabin:</strong> {appointmentModal.location}</div>
              <div><strong className="text-zinc-900">Visiting Hours:</strong> Today 2:00 PM – 3:30 PM</div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                Select 10-minute Drop-in Time
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['2:15 PM - 2:25 PM', '2:30 PM - 2:40 PM', '2:45 PM - 2:55 PM', '3:00 PM - 3:10 PM'].map((slot, i) => (
                  <button
                    key={i}
                    type="button"
                    className="p-2 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-900 hover:text-white text-xs font-medium text-zinc-700 transition-colors"
                    onClick={() => {
                      alert(`Slot confirmed for ${slot} with ${appointmentModal.name}. Stored in BMSCE portal.`);
                      setAppointmentModal(null);
                    }}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-[11px] text-zinc-400">
              Guarantees direct entry to the dean's cabin without waiting outside PJ Block corridors.
            </p>
          </div>
        </Modal>
      )}
    </div>
  );
};
