import React, { useState } from 'react';
import { 
  Building2, 
  Bell, 
  UserCheck, 
  GraduationCap, 
  Briefcase, 
  ShieldCheck, 
  Check, 
  ChevronDown,
  Menu,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Navbar = ({ onToggleSidebar }) => {
  const { 
    currentRole, 
    setCurrentRole, 
    currentUser, 
    notifications, 
    markAllNotificationsAsRead 
  } = useApp();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const roles = [
    { id: 'student', label: 'Student View', icon: GraduationCap, desc: 'Submit & Track Requests' },
    { id: 'staff', label: 'Staff / Dean View', icon: Briefcase, desc: 'Process & Update Availability' },
    { id: 'admin', label: 'Administrator', icon: ShieldCheck, desc: 'Oversee All & Reassign' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200/80 shadow-xs backdrop-blur-md">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Mobile hamburger & Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={onToggleSidebar}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-hidden"
              aria-label="Toggle menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-md shadow-indigo-100">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-black text-xl tracking-tight bg-gradient-to-r from-indigo-700 via-indigo-800 to-slate-900 bg-clip-text text-transparent">
                    UniServe
                  </span>
                  <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200/60">
                    Campus Hub
                  </span>
                </div>
                <p className="hidden md:block text-[11px] text-slate-500 font-medium leading-none">
                  One Platform. Every Campus Service.
                </p>
              </div>
            </div>
          </div>

          {/* Center/Right: Role Switcher Demo Pill */}
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="relative">
              <button
                onClick={() => setShowRoleMenu(!showRoleMenu)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100/70 text-indigo-900 transition-all text-xs sm:text-sm font-semibold shadow-xs"
                title="Switch role for demo and testing"
              >
                {currentRole === 'student' && <GraduationCap className="w-4 h-4 text-indigo-600" />}
                {currentRole === 'staff' && <Briefcase className="w-4 h-4 text-indigo-600" />}
                {currentRole === 'admin' && <ShieldCheck className="w-4 h-4 text-indigo-600" />}
                
                <span className="capitalize hidden sm:inline">Role: {currentRole}</span>
                <span className="capitalize sm:hidden">{currentRole}</span>
                <ChevronDown className="w-3.5 h-3.5 text-indigo-500" />
              </button>

              {/* Role Dropdown */}
              {showRoleMenu && (
                <div 
                  className="absolute right-0 mt-2 w-64 rounded-2xl bg-white shadow-xl border border-slate-100 p-2 z-50 animate-in fade-in zoom-in-95 duration-100"
                  onClick={() => setShowRoleMenu(false)}
                >
                  <div className="px-3 py-2 border-b border-slate-100 mb-1">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Interactive Role Demo
                    </p>
                    <p className="text-xs text-slate-600">
                      Instantly switch perspective:
                    </p>
                  </div>
                  {roles.map((r) => {
                    const Icon = r.icon;
                    const isActive = currentRole === r.id;
                    return (
                      <button
                        key={r.id}
                        onClick={() => setCurrentRole(r.id)}
                        className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-colors text-sm ${
                          isActive 
                            ? 'bg-indigo-50 text-indigo-900 font-semibold' 
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className={`p-1.5 rounded-lg ${isActive ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-bold">{r.label}</div>
                            <div className="text-[11px] text-slate-500">{r.desc}</div>
                          </div>
                        </div>
                        {isActive && <Check className="w-4 h-4 text-indigo-600" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-xl text-slate-600 hover:bg-slate-100 focus:outline-hidden transition-colors"
                aria-label="View notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-[10px] font-bold text-white ring-2 ring-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Popup */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white shadow-2xl border border-slate-100 z-50 overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-slate-100">
                    <span className="font-bold text-sm text-slate-800">Campus Alerts</span>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllNotificationsAsRead}
                        className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                      >
                        Mark all as read
                      </button>
                    )}
                  </div>
                  <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-3.5 hover:bg-slate-50 transition-colors ${!n.read ? 'bg-indigo-50/40' : ''}`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-bold text-slate-800">{n.title}</p>
                          <span className="text-[10px] text-slate-400 whitespace-nowrap">{n.time}</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{n.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile Tag */}
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center text-xs font-bold shadow-xs">
                {currentUser?.avatar || 'US'}
              </div>
              <div className="hidden lg:block text-left">
                <div className="text-xs font-bold text-slate-800 leading-tight">
                  {currentUser?.name}
                </div>
                <div className="text-[11px] text-slate-500 leading-none">
                  {currentUser?.department || 'Member'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
