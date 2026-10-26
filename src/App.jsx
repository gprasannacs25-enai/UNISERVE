import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { AppLayout } from './layouts/AppLayout';

// Student Pages
import { StudentDashboard } from './pages/student/StudentDashboard';
import { ServicesPage } from './pages/student/ServicesPage';
import { MyRequestsPage } from './pages/student/MyRequestsPage';
import { AvailabilityPage } from './pages/student/AvailabilityPage';
import { UniHelpPage } from './pages/student/UniHelpPage';

// Staff Pages
import { StaffDashboard } from './pages/staff/StaffDashboard';
import { StaffAvailabilityPage } from './pages/staff/StaffAvailabilityPage';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminTicketsPage } from './pages/admin/AdminTicketsPage';
import { AdminDirectoryPage } from './pages/admin/AdminDirectoryPage';

// Dynamic Role Home Router: displays the active role's main dashboard
const RoleAdaptiveHome = () => {
  const { currentRole } = useApp();
  if (currentRole === 'staff') return <StaffDashboard />;
  if (currentRole === 'admin') return <AdminDashboard />;
  return <StudentDashboard />;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        {/* Dynamic Root Home based on current role */}
        <Route index element={<RoleAdaptiveHome />} />

        {/* Student Specific Routes */}
        <Route path="student/services" element={<ServicesPage />} />
        <Route path="student/my-requests" element={<MyRequestsPage />} />
        <Route path="student/availability" element={<AvailabilityPage />} />
        <Route path="student/unihelp" element={<UniHelpPage />} />

        {/* Staff Specific Routes */}
        <Route path="staff/queue" element={<StaffDashboard />} />
        <Route path="staff/availability" element={<StaffAvailabilityPage />} />

        {/* Admin Specific Routes */}
        <Route path="admin/dashboard" element={<AdminDashboard />} />
        <Route path="admin/tickets" element={<AdminTicketsPage />} />
        <Route path="admin/directory" element={<AdminDirectoryPage />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}
