import React, { useState, useEffect } from 'react';
import AdminSidebar, { AdminView } from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';
import DashboardOverview from '@/components/admin/DashboardOverview';
import BookingsManager from '@/components/admin/BookingsManager';
import CustomersManager from '@/components/admin/CustomersManager';
import ServicesManager from '@/components/admin/ServicesManager';
import StaffManager from '@/components/admin/StaffManager';
import AnalyticsView from '@/components/admin/AnalyticsView';
import SettingsView from '@/components/admin/SettingsView';

const Admin: React.FC = () => {
  const [activeView, setActiveView] = useState<AdminView>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) setSidebarCollapsed(true);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleViewChange = (view: AdminView) => {
    setActiveView(view);
    if (isMobile) setMobileOpen(false);
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardOverview onNavigate={(v) => setActiveView(v as AdminView)} />;
      case 'bookings':
        return <BookingsManager />;
      case 'customers':
        return <CustomersManager />;
      case 'services':
        return <ServicesManager />;
      case 'staff':
        return <StaffManager />;
      case 'analytics':
        return <AnalyticsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardOverview onNavigate={(v) => setActiveView(v as AdminView)} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] font-sans text-[#1a1a1a]">
      {/* Global Styles */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(212, 175, 55, 0.15); border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(212, 175, 55, 0.3); }
      `}</style>

      {/* Mobile Overlay */}
      {isMobile && mobileOpen && (
        <div
          className="fixed inset-0 bg-[#0a0a0a]/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar - Desktop */}
      <div className={`hidden lg:block`}>
        <AdminSidebar
          activeView={activeView}
          onViewChange={handleViewChange}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
      </div>

      {/* Sidebar - Mobile */}
      <div className={`lg:hidden fixed z-50 transition-transform duration-500 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <AdminSidebar
          activeView={activeView}
          onViewChange={handleViewChange}
          collapsed={false}
          onToggle={() => setMobileOpen(false)}
        />
      </div>

      {/* Main Content */}
      <div
        className={`transition-all duration-500 ease-out ${isMobile ? 'ml-0' : sidebarCollapsed ? 'ml-[72px]' : 'ml-[260px]'
          }`}
      >
        {/* Header */}
        <AdminHeader
          activeView={activeView}
          onToggleSidebar={() => isMobile ? setMobileOpen(!mobileOpen) : setSidebarCollapsed(!sidebarCollapsed)}
          onViewChange={handleViewChange}
        />

        {/* Content */}
        <main className="p-4 md:p-8">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default Admin;
