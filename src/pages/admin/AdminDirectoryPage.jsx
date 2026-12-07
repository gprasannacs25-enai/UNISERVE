import React from 'react';
import { MapPin, Mail } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminDirectoryPage = () => {
  const { staffList } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight">
          BMSCE Faculty & Officers Directory
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 mt-1">
          Registered campus academic heads, hostel wardens, and administrative authorities.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {staffList.map((staff) => (
          <div
            key={staff.id}
            className="bg-white rounded-xl border border-zinc-200 p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-zinc-900">{staff.name}</h3>
                  <p className="text-xs font-medium text-zinc-700">{staff.roleTitle}</p>
                  <p className="text-[11px] text-zinc-400">{staff.department}</p>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-zinc-100 text-zinc-700 border border-zinc-200">
                  {staff.status}
                </span>
              </div>

              <div className="mt-3 p-2.5 rounded-lg bg-zinc-50 border border-zinc-100 text-xs text-zinc-600">
                <span className="font-semibold text-zinc-400 uppercase text-[10px] block mb-0.5">
                  Presence Note
                </span>
                "{staff.statusNote}"
              </div>

              <div className="mt-3 space-y-1 text-xs text-zinc-600">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                  <span className="text-[11px]">{staff.location}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-zinc-400" />
                  <span className="text-[11px] font-mono">{staff.email}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-2.5 border-t border-zinc-100 text-[10px] text-zinc-400 flex items-center justify-between">
              <span>Authority ID: {staff.id}</span>
              <span className="text-emerald-700 font-medium">Active BMSCE Authority</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
