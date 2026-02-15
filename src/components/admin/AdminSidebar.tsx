import React from 'react';
import { Link } from 'react-router-dom';
import {
  Leaf, LayoutDashboard, CalendarCheck, Users, BarChart3,
  Settings, LogOut, ChevronLeft, ChevronRight, Sparkles,
  ClipboardList, UserCog // Added icons
} from 'lucide-react';

export type AdminView = 'dashboard' | 'bookings' | 'customers' | 'services' | 'staff' | 'analytics' | 'settings';

interface AdminSidebarProps {
  activeView: AdminView;
  onViewChange: (view: AdminView) => void;
  collapsed: boolean;
  onToggle: () => void;
}

const NAV_ITEMS: { id: AdminView; label: string; icon: any; badge?: string }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'bookings', label: 'Bookings', icon: CalendarCheck },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'services', label: 'Services', icon: ClipboardList },
  { id: 'staff', label: 'Staff', icon: UserCog },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const AdminSidebar: React.FC<AdminSidebarProps> = ({ activeView, onViewChange, collapsed, onToggle }) => {
  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-[#0a0a0a] border-r border-white/[0.04] z-50 flex flex-col transition-all duration-500 ease-out ${collapsed ? 'w-[72px]' : 'w-[260px]'
        }`}
    >
      {/* Logo */}
      <div className={`flex items-center h-[72px] border-b border-white/[0.04] px-5 ${collapsed ? 'justify-center' : 'justify-between'}`}>
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative flex-shrink-0">
            <Leaf className="w-7 h-7 text-[#D4AF37] group-hover:rotate-12 transition-transform duration-500" />
            <div className="absolute inset-0 bg-[#D4AF37]/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          {!collapsed && (
            <span className="text-lg font-light text-white/80 tracking-[0.25em] uppercase whitespace-nowrap">
              Restore<span className="font-semibold text-[#D4AF37]">Rover</span>
            </span>
          )}
        </Link>
        {!collapsed && (
          <button
            onClick={onToggle}
            className="text-white/20 hover:text-[#D4AF37] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Collapsed toggle */}
      {collapsed && (
        <button
          onClick={onToggle}
          className="flex items-center justify-center py-4 text-white/20 hover:text-[#D4AF37] transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      )}

      {/* Admin badge */}
      {!collapsed && (
        <div className="px-5 py-4">
          <div className="flex items-center gap-2.5 bg-[#D4AF37]/[0.06] border border-[#D4AF37]/10 px-4 py-2.5">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-[10px] text-[#D4AF37] font-semibold uppercase tracking-[0.2em]">Admin Panel</span>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-3 transition-all duration-300 group relative ${collapsed ? 'justify-center' : ''
                } ${isActive
                  ? 'bg-[#D4AF37]/[0.08] text-[#D4AF37]'
                  : 'text-white/40 hover:text-white/70 hover:bg-white/[0.02]'
                }`}
              title={collapsed ? item.label : undefined}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-6 bg-[#D4AF37]" />
              )}
              <item.icon className={`w-[18px] h-[18px] flex-shrink-0 ${isActive ? 'text-[#D4AF37]' : ''}`} />
              {!collapsed && (
                <span className={`text-[13px] tracking-wide ${isActive ? 'font-medium' : 'font-light'}`}>
                  {item.label}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-white/[0.04] p-3">
        <Link
          to="/"
          className={`flex items-center gap-3 px-3 py-3 text-white/30 hover:text-[#D4AF37] transition-colors ${collapsed ? 'justify-center' : ''
            }`}
          title="Back to Website"
        >
          <LogOut className="w-[18px] h-[18px] flex-shrink-0" />
          {!collapsed && <span className="text-[13px] font-light tracking-wide">Back to Website</span>}
        </Link>
      </div>
    </aside>
  );
};

export default AdminSidebar;
