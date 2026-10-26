import React, { useState } from 'react';
import { Building, MapPin, Mail, Phone, UserCheck, ShieldCheck, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AdminDirectoryPage = () => {
  const { staffList } = useApp();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Staff & Department Directory
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Registered campus authority personnel, active availability state, and assigned offices.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {staffList.map((staff) => (
          <div
            key={staff.id}
            className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900">{staff.name}</h3>
                  <p className="text-xs font-semibold text-indigo-700">{staff.roleTitle}</p>
                  <p className="text-xs text-slate-500">{staff.department}</p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                  {staff.status}
                </span>
              </div>

              <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-600">
                <span className="font-bold text-slate-400 uppercase text-[10px] block mb-1">
                  Active Status Note
                </span>
                "{staff.statusNote}"
              </div>

              <div className="mt-4 space-y-1.5 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{staff.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>{staff.email}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-400 flex items-center justify-between">
              <span>Authority ID: {staff.id}</span>
              <span className="text-emerald-600 font-semibold">Active Official</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
