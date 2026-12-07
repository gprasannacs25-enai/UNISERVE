import React, { useState } from 'react';
import { 
  Building2, 
  Bell, 
  GraduationCap, 
  Briefcase, 
  ShieldCheck, 
  Check, 
  ChevronDown,
  Menu,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Navbar = ({ onToggleSidebar }) => {
  const { 
    campusInfo,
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
    { id: 'student', label: 'BMSCE Student', icon: GraduationCap, desc: 'Aarav Sharma (1BM22CS042)' },
    { id: 'staff', label: 'Dean / Faculty View', icon: Briefcase, desc: 'Dr. B. Ravishankar (Dean Academics)' },
    { id: 'admin', label: 'Central Administration', icon: ShieldCheck, desc: 'Principal & Registrar Office' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Left: Mobile hamburger & Minimalist BMSCE Branding */}
          <div className="flex items-center gap-3">
            <button
              onClick={onToggleSidebar}
              className="lg:hidden p-1.5 rounded-md text-zinc-600 hover:bg-zinc-100"
              aria-label="Toggle menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-zinc-900 text-white flex items-center justify-center font-bold text-xs tracking-tight">
                BMS
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-bold text-base tracking-tight text-zinc-900">
                  UniServe
                </span>
                <span className="text-zinc-400 font-light text-sm">/</span>
                <span className="text-xs font-semibold text-zinc-600 tracking-wide">
                  BMSCE
                </span>
                <span className="hidden md:inline text-[11px] text-zinc-400 font-normal">
                  Basavanagudi
                </span>
              </div>
            </div>
          </div>

          {/* Right: Role Switcher & Notifications */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Minimalist Role Switcher */}
            <div className="relative">
              <button
                onClick={() => setShowRoleMenu(!showRoleMenu)}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-zinc-200 bg-zinc-50/60 hover:bg-zinc-100/80 text-zinc-800 text-xs font-medium transition-colors"
                title="Switch demo persona"
              >
                {currentRole === 'student' && <GraduationCap className="w-3.5 h-3.5 text-zinc-700" />}
                {currentRole === 'staff' && <Briefcase className="w-3.5 h-3.5 text-zinc-700" />}
                {currentRole === 'admin' && <ShieldCheck className="w-3.5 h-3.5 text-zinc-700" />}
                
                <span className="hidden sm:inline capitalize">Role: {currentRole}</span>
                <span className="sm:hidden capitalize">{currentRole}</span>
                <ChevronDown className="w-3 h-3 text-zinc-400" />
              </button>

              {/* Dropdown */}
              {showRoleMenu && (
                <div 
                  className="absolute right-0 mt-2 w-72 rounded-xl bg-white shadow-xl border border-zinc-200 p-1.5 z-50 animate-in fade-in zoom-in-95 duration-100"
                  onClick={() => setShowRoleMenu(false)}
                >
                  <div className="px-2.5 py-1.5 border-b border-zinc-100 mb-1">
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                      Switch BMSCE Perspective
                    </p>
                  </div>
                  {roles.map((r) => {
                    const Icon = r.icon;
                    const isActive = currentRole === r.id;
                    return (
                      <button
                        key={r.id}
                        onClick={() => setCurrentRole(r.id)}
                        className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-colors text-xs ${
                          isActive 
                            ? 'bg-zinc-900 text-white font-medium' 
                            : 'text-zinc-700 hover:bg-zinc-50'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-zinc-500'}`} />
                          <div>
                            <div className="font-semibold">{r.label}</div>
                            <div className={`text-[10px] ${isActive ? 'text-zinc-300' : 'text-zinc-400'}`}>
                              {r.desc}
                            </div>
                          </div>
                        </div>
                        {isActive && <Check className="w-3.5 h-3.5 text-white" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-1.5 rounded-lg text-zinc-600 hover:bg-zinc-100 transition-colors"
                aria-label="View notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500" />
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl bg-white shadow-xl border border-zinc-200 z-50 overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-50 border-b border-zinc-100">
                    <span className="font-semibold text-xs text-zinc-800">BMSCE Campus Alerts</span>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllNotificationsAsRead}
                        className="text-[11px] font-medium text-zinc-600 hover:text-zinc-900"
                      >
                        Mark all as read
                      </button>
                    )}
                  </div>
                  <div className="divide-y divide-zinc-100 max-h-72 overflow-y-auto">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-3 hover:bg-zinc-50 transition-colors ${!n.read ? 'bg-zinc-50/70' : ''}`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-semibold text-zinc-800">{n.title}</p>
                          <span className="text-[10px] text-zinc-400">{n.time}</span>
                        </div>
                        <p className="text-[11px] text-zinc-600 mt-0.5 leading-relaxed">{n.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Minimalist Profile Pill */}
            <div className="flex items-center gap-2 pl-2 border-l border-zinc-200">
              <div className="w-7 h-7 rounded-full bg-zinc-100 border border-zinc-300 text-zinc-800 flex items-center justify-center text-[11px] font-bold">
                {currentUser?.avatar || 'BM'}
              </div>
              <div className="hidden lg:block text-left">
                <div className="text-xs font-semibold text-zinc-900 leading-tight">
                  {currentUser?.name}
                </div>
                <div className="text-[10px] font-mono text-zinc-500 leading-none">
                  {currentUser?.studentId || currentUser?.roleTitle || 'BMSCE Official'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
