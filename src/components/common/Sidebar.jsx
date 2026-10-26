import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  ListChecks, 
  UserCheck, 
  MessageSquareHeart, 
  ShieldAlert, 
  Inbox, 
  Sliders, 
  Building,
  HelpCircle,
  Clock,
  CheckCircle,
  FileBadge
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Sidebar = ({ isOpen, onClose }) => {
  const { currentRole, requests, staffList } = useApp();

  const studentPendingCount = requests.filter(r => r.status !== 'Resolved' && r.status !== 'Rejected').length;
  const staffAssignedCount = requests.filter(r => r.department === 'Academic Office' && r.status !== 'Resolved').length;
  const overdueCount = requests.filter(r => {
    if (r.status === 'Resolved' || r.status === 'Rejected') return false;
    const submitted = new Date(r.submittedAt).getTime();
    const elapsed = (Date.now() - submitted) / (1000 * 60 * 60);
    return elapsed > r.slaHours;
  }).length;

  const studentLinks = [
    { to: '/', label: 'Overview', icon: LayoutDashboard, exact: true },
    { to: '/student/services', label: 'Service Catalog', icon: FileBadge },
    { to: '/student/my-requests', label: 'My Requests', icon: ListChecks, badge: studentPendingCount },
    { to: '/student/availability', label: 'Staff Availability', icon: UserCheck },
    { to: '/student/unihelp', label: 'UniHelp Q&A', icon: MessageSquareHeart },
  ];

  const staffLinks = [
    { to: '/', label: 'Staff Queue', icon: Inbox, exact: true, badge: staffAssignedCount },
    { to: '/staff/availability', label: 'My Office Status', icon: Clock },
    { to: '/student/unihelp', label: 'Campus UniHelp', icon: MessageSquareHeart },
  ];

  const adminLinks = [
    { to: '/', label: 'Admin Command', icon: LayoutDashboard, exact: true },
    { to: '/admin/tickets', label: 'SLA & Ticket Monitor', icon: ShieldAlert, badge: overdueCount, badgeColor: 'bg-rose-500' },
    { to: '/admin/directory', label: 'Staff & Deans', icon: Building },
  ];

  let links = studentLinks;
  if (currentRole === 'staff') links = staffLinks;
  if (currentRole === 'admin') links = adminLinks;

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden backdrop-blur-xs"
          onClick={onClose}
        />
      )}

      {/* Sidebar aside */}
      <aside
        className={`fixed top-16 bottom-0 left-0 z-40 w-64 bg-white border-r border-slate-200/80 p-4 transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full justify-between">
          <div>
            {/* Context Badge */}
            <div className="px-3 py-2.5 mb-4 rounded-xl bg-slate-50 border border-slate-100">
              <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400 block mb-0.5">
                Active Perspective
              </span>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 capitalize">
                  {currentRole === 'student' && '🎓 Student Portal'}
                  {currentRole === 'staff' && '🏛️ Academic Staff & Dean'}
                  {currentRole === 'admin' && '⚙️ Campus Controller'}
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 ring-4 ring-emerald-100" />
              </div>
            </div>

            {/* Nav Menu */}
            <nav className="space-y-1">
              {links.map((link) => {
                const Icon = link.icon;
                return (
                  <NavLink
                    key={link.to + link.label}
                    to={link.to}
                    end={link.exact}
                    onClick={() => {
                      if (window.innerWidth < 1024) onClose();
                    }}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200 font-semibold'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                      }`
                    }
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4" />
                      <span>{link.label}</span>
                    </div>
                    {link.badge !== undefined && link.badge > 0 && (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                          link.badgeColor 
                            ? `${link.badgeColor} text-white` 
                            : 'bg-indigo-100 text-indigo-700'
                        }`}
                      >
                        {link.badge}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </nav>
          </div>

          {/* Quick Help Card */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-indigo-50 to-violet-50/60 border border-indigo-100 text-xs">
            <div className="flex items-center gap-2 mb-1.5 font-bold text-indigo-900">
              <HelpCircle className="w-4 h-4 text-indigo-600" />
              <span>Campus Hotline</span>
            </div>
            <p className="text-slate-600 text-[11px] leading-relaxed mb-2">
              For emergency gate issues or medical assistance, contact the Security Cell.
            </p>
            <div className="font-semibold text-indigo-700 text-xs">
              📞 Ext: 4400 / 4401
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
