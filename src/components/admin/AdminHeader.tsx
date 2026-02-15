import React, { useState } from 'react';
import { Search, Bell, Menu, User, ChevronDown, LogOut, Settings, ExternalLink } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AdminView } from './AdminSidebar';
import { useAuth } from '@/contexts/AuthContext';

interface AdminHeaderProps {
  activeView: AdminView;
  onToggleSidebar: () => void;
  onViewChange: (view: AdminView) => void;
}

const VIEW_TITLES: Record<AdminView, { title: string; subtitle: string }> = {
  dashboard: { title: 'Dashboard', subtitle: 'Overview of your business' },
  bookings: { title: 'Bookings', subtitle: 'Manage appointments' },
  customers: { title: 'Customers', subtitle: 'Client relationships' },
  services: { title: 'Services', subtitle: 'Manage treatments & rituals' },
  staff: { title: 'Staff', subtitle: 'Manage team members' },
  analytics: { title: 'Analytics', subtitle: 'Performance insights' },
  settings: { title: 'Settings', subtitle: 'Configuration' },
};

const AdminHeader: React.FC<AdminHeaderProps> = ({ activeView, onToggleSidebar, onViewChange }) => {
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const viewInfo = VIEW_TITLES[activeView];
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const notifications = [
    { text: 'New booking from Elena Torres', time: '3 hours ago', unread: true },
    { text: 'Sneha Lal requested a pedicure', time: '1 hour ago', unread: true },
    { text: 'Ananya Desai booking pending review', time: '6 hours ago', unread: true },
    { text: 'Vikram Singh completed session', time: '4 days ago', unread: false },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <header className="h-[72px] bg-white border-b border-[#1a1a1a]/5 flex items-center justify-between px-8 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden text-[#1a1a1a]/40 hover:text-[#D4AF37] transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-lg font-light text-[#1a1a1a] tracking-tight">{viewInfo.title}</h2>
          <p className="text-[10px] text-[#1a1a1a]/30 uppercase tracking-[0.2em]">{viewInfo.subtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Visit Site */}
        <Link
          to="/"
          target="_blank"
          className="hidden md:flex items-center gap-1.5 text-[11px] text-[#1a1a1a]/40 hover:text-[#D4AF37] transition-colors px-3 py-2 border border-[#1a1a1a]/5 hover:border-[#D4AF37]/20"
        >
          <ExternalLink className="w-3.5 h-3.5" /> Visit Site
        </Link>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
            className="relative w-10 h-10 flex items-center justify-center text-[#1a1a1a]/40 hover:text-[#D4AF37] hover:bg-[#D4AF37]/5 transition-all"
          >
            <Bell className="w-[18px] h-[18px]" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#D4AF37] text-[#0a0a0a] text-[9px] font-bold flex items-center justify-center rounded-full">
                {unreadCount}
              </span>
            )}
          </button>
          {showNotifications && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
              <div className="absolute right-0 top-12 w-80 bg-white border border-[#1a1a1a]/5 shadow-2xl z-50" style={{ animation: 'fadeInUp 0.2s ease-out' }}>
                <div className="px-5 py-4 border-b border-[#1a1a1a]/[0.03] flex items-center justify-between">
                  <span className="text-sm font-light text-[#1a1a1a]">Notifications</span>
                  <span className="text-[9px] bg-[#D4AF37]/10 text-[#D4AF37] px-2 py-0.5 font-bold tracking-wider uppercase">
                    {unreadCount} new
                  </span>
                </div>
                <div className="max-h-[300px] overflow-y-auto">
                  {notifications.map((n, i) => (
                    <div
                      key={i}
                      className={`px-5 py-3.5 border-b border-[#1a1a1a]/[0.02] hover:bg-[#FAF7F2]/50 transition-colors cursor-pointer ${n.unread ? 'bg-[#D4AF37]/[0.02]' : ''
                        }`}
                    >
                      <div className="flex items-start gap-3">
                        {n.unread && <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full mt-1.5 flex-shrink-0" />}
                        <div className={n.unread ? '' : 'ml-[18px]'}>
                          <p className="text-sm text-[#1a1a1a]/70 font-light">{n.text}</p>
                          <p className="text-[10px] text-[#1a1a1a]/30 mt-0.5">{n.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => { onViewChange('bookings'); setShowNotifications(false); }}
                  className="w-full px-5 py-3 text-[10px] text-[#D4AF37] font-semibold uppercase tracking-[0.2em] hover:bg-[#D4AF37]/5 transition-colors text-center"
                >
                  View All Bookings
                </button>
              </div>
            </>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
            className="flex items-center gap-3 pl-3 pr-2 py-1.5 hover:bg-[#FAF7F2] transition-colors"
          >
            <div className="w-8 h-8 bg-[#0a0a0a] flex items-center justify-center text-[#D4AF37] text-xs font-light">
              {user?.name?.charAt(0)?.toUpperCase() || 'A'}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm text-[#1a1a1a] font-light leading-tight">{user?.name || 'Admin'}</p>
              <p className="text-[10px] text-[#1a1a1a]/30">{user?.role === 'admin' ? 'Super Admin' : user?.role}</p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[#1a1a1a]/20 hidden md:block" />
          </button>
          {showProfile && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowProfile(false)} />
              <div className="absolute right-0 top-12 w-56 bg-white border border-[#1a1a1a]/5 shadow-2xl z-50" style={{ animation: 'fadeInUp 0.2s ease-out' }}>
                <div className="px-4 py-3 border-b border-[#1a1a1a]/[0.03]">
                  <p className="text-sm text-[#1a1a1a] font-light">{user?.name || 'Admin User'}</p>
                  <p className="text-[10px] text-[#1a1a1a]/30">{user?.email || 'admin@restorerover.com'}</p>
                </div>
                <div className="py-1">
                  <button
                    onClick={() => { onViewChange('settings'); setShowProfile(false); }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[#1a1a1a]/60 font-light hover:bg-[#FAF7F2] hover:text-[#D4AF37] transition-colors"
                  >
                    <Settings className="w-4 h-4" /> Settings
                  </button>
                  <button
                    onClick={() => { setShowProfile(false); handleLogout(); }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[#1a1a1a]/60 font-light hover:bg-[#FAF7F2] hover:text-red-400 transition-colors"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
