import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ListChecks, 
  UserCheck, 
  MessageSquare, 
  ShieldAlert, 
  Inbox, 
  Clock,
  FileBadge,
  Building2,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Sidebar = ({ isOpen, onClose }) => {
  const { currentRole, requests, campusInfo } = useApp();

  const studentPendingCount = requests.filter(r => r.status !== 'Resolved' && r.status !== 'Rejected').length;
  const staffAssignedCount = requests.filter(r => r.department.includes('Academic') && r.status !== 'Resolved').length;
  const overdueCount = requests.filter(r => {
    if (r.status === 'Resolved' || r.status === 'Rejected') return false;
    const submitted = new Date(r.submittedAt).getTime();
    const elapsed = (Date.now() - submitted) / (1000 * 60 * 60);
    return elapsed > r.slaHours;
  }).length;

  const studentLinks = [
    { to: '/', label: 'Overview', icon: LayoutDashboard, exact: true },
    { to: '/student/services', label: 'BMSCE Services', icon: FileBadge },
    { to: '/student/my-requests', label: 'My Requests', icon: ListChecks, badge: studentPendingCount },
    { to: '/student/availability', label: 'Dean & Faculty Status', icon: UserCheck },
    { to: '/student/unihelp', label: 'UniHelp Forum', icon: MessageSquare },
  ];

  const staffLinks = [
    { to: '/', label: 'Academic Queue', icon: Inbox, exact: true, badge: staffAssignedCount },
    { to: '/staff/availability', label: 'My Presence Status', icon: Clock },
    { to: '/student/unihelp', label: 'Campus UniHelp', icon: MessageSquare },
  ];

  const adminLinks = [
    { to: '/', label: 'Command Overview', icon: LayoutDashboard, exact: true },
    { to: '/admin/tickets', label: 'All Tickets & SLA', icon: ShieldAlert, badge: overdueCount, badgeColor: 'bg-rose-500' },
    { to: '/admin/directory', label: 'Deans & Depts', icon: Building2 },
  ];

  let links = studentLinks;
  if (currentRole === 'staff') links = staffLinks;
  if (currentRole === 'admin') links = adminLinks;

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-zinc-900/30 lg:hidden backdrop-blur-xs"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-14 bottom-0 left-0 z-40 w-60 bg-white border-r border-zinc-200 p-3 transition-transform duration-150 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full justify-between">
          <div>
            {/* Minimalist Campus Badge */}
            <div className="px-3 py-2 mb-3 rounded-lg bg-zinc-50 border border-zinc-200/80">
              <span className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider block">
                BMSCE Campus Portal
              </span>
              <div className="flex items-center justify-between mt-0.5">
                <span className="text-xs font-semibold text-zinc-800">
                  {currentRole === 'student' && 'Student Portal'}
                  {currentRole === 'staff' && 'Faculty & Dean Portal'}
                  {currentRole === 'admin' && 'Central Administration'}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </div>
            </div>

            {/* Nav Menu */}
            <nav className="space-y-0.5">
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
                      `flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-zinc-900 text-white font-semibold'
                          : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/70'
                      }`
                    }
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4" />
                      <span>{link.label}</span>
                    </div>
                    {link.badge !== undefined && link.badge > 0 && (
                      <span
                        className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                          link.badgeColor 
                            ? `${link.badgeColor} text-white` 
                            : 'bg-zinc-200 text-zinc-800'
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

          {/* Minimalist Campus Helpline Footer */}
          <div className="p-3 rounded-xl border border-zinc-200 bg-zinc-50/50 text-[11px] text-zinc-500 space-y-1">
            <div className="font-semibold text-zinc-800">BMSCE Basavanagudi</div>
            <div className="text-[10px]">Security Control: Ext. 2000</div>
            <div className="text-[10px]">Academic Office: PJ Block 2nd Fl.</div>
          </div>
        </div>
      </aside>
    </>
  );
};
