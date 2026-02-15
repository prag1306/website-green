import React, { useState, useRef, useEffect } from 'react';
import { Leaf, Menu, X, User, LogOut, ChevronDown } from 'lucide-react';
import { NAV_LINKS } from './data';
import { useAuth } from '@/contexts/AuthContext';

interface NavigationProps {
  isScrolled: boolean;
  onBookNow: () => void;
  scrollTo: (id: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ isScrolled, onBookNow, scrollTo }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, isAuthenticated, logout, isAdmin } = useAuth();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
  };

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-1000 ease-out ${isScrolled
        ? 'bg-[#0a0a0a]/80 backdrop-blur-2xl shadow-[0_1px_0_rgba(212,175,55,0.1)] py-4'
        : 'bg-transparent py-8'
        }`}>
        <div className="max-w-[1400px] mx-auto px-8 flex justify-between items-center">
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="relative">
              <Leaf className="w-7 h-7 text-[#D4AF37] group-hover:rotate-12 transition-transform duration-500" />
              <div className="absolute inset-0 bg-[#D4AF37]/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="text-2xl font-light text-white/90 tracking-[0.35em] uppercase">
              Restore<span className="font-semibold text-[#D4AF37]">Rover</span>
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-10">
            {NAV_LINKS.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-[11px] font-medium uppercase tracking-[0.25em] text-white/60 hover:text-[#D4AF37] transition-all duration-500 relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-[#D4AF37] transition-all duration-500 group-hover:w-full" />
              </button>
            ))}
            {!isAdmin && (
              <button
                onClick={onBookNow}
                className="ml-4 bg-transparent border border-[#D4AF37]/40 text-[#D4AF37] px-8 py-2.5 text-[11px] font-semibold uppercase tracking-[0.25em] hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-all duration-500 hover:shadow-[0_0_30px_rgba(212,175,55,0.2)]"
              >
                Reserve
              </button>
            )}

            {/* Auth Button */}
            {isAuthenticated ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 text-white/60 hover:text-[#D4AF37] transition-colors"
                >
                  <div className="w-8 h-8 bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] text-xs font-semibold">
                    {user?.name.charAt(0).toUpperCase()}
                  </div>
                  <ChevronDown className={`w-3 h-3 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {dropdownOpen && (
                  <div
                    className="absolute right-0 top-12 w-52 bg-[#0a0a0a] border border-white/[0.08] shadow-2xl z-50"
                    style={{ animation: 'fadeInUp 0.2s ease-out' }}
                  >
                    <div className="px-4 py-3 border-b border-white/[0.04]">
                      <p className="text-sm text-white/80 font-light truncate">{user?.name}</p>
                      <p className="text-[10px] text-white/30 truncate">{user?.email}</p>
                    </div>
                    <div className="py-1">
                      {isAdmin ? (
                        <a
                          href="/admin"
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-white/50 font-light hover:bg-white/[0.04] hover:text-[#D4AF37] transition-colors"
                        >
                          <User className="w-4 h-4" /> Admin Panel
                        </a>
                      ) : (
                        <a
                          href="/profile"
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-white/50 font-light hover:bg-white/[0.04] hover:text-[#D4AF37] transition-colors"
                        >
                          <User className="w-4 h-4" /> My Profile
                        </a>
                      )}
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-white/50 font-light hover:bg-white/[0.04] hover:text-red-400 transition-colors"
                      >
                        <LogOut className="w-4 h-4" /> Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <a
                href="/login"
                className="text-[11px] font-medium uppercase tracking-[0.25em] text-white/60 hover:text-[#D4AF37] transition-all duration-500"
              >
                Sign In
              </a>
            )}
          </div>

          <button
            className="lg:hidden text-white/80 hover:text-[#D4AF37] transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-[45] bg-[#0a0a0a]/98 backdrop-blur-3xl transition-all duration-700 lg:hidden flex flex-col items-center justify-center gap-8 ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}>
        <button className="absolute top-6 right-8 text-white/60 hover:text-[#D4AF37]" onClick={() => setMobileOpen(false)}>
          <X className="w-7 h-7" />
        </button>
        {NAV_LINKS.map((item, i) => (
          <button
            key={item}
            onClick={() => { scrollTo(item.toLowerCase()); setMobileOpen(false); }}
            className="text-2xl font-light text-white/70 hover:text-[#D4AF37] tracking-[0.2em] uppercase transition-all duration-500"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            {item}
          </button>
        ))}
        {!isAdmin && (
          <button
            onClick={() => { onBookNow(); setMobileOpen(false); }}
            className="mt-4 border border-[#D4AF37]/40 text-[#D4AF37] px-12 py-4 text-sm font-semibold uppercase tracking-[0.25em] hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-all duration-500"
          >
            Reserve Now
          </button>
        )}

        {/* Mobile auth */}
        <div className="mt-4">
          {isAuthenticated ? (
            <div className="flex flex-col items-center gap-4">
              {isAdmin ? (
                <a href="/admin" className="text-white/50 text-sm hover:text-[#D4AF37] transition-colors flex items-center gap-2">
                  <User className="w-4 h-4" /> Admin Panel
                </a>
              ) : (
                <a href="/profile" className="text-white/50 text-sm hover:text-[#D4AF37] transition-colors flex items-center gap-2">
                  <User className="w-4 h-4" /> My Profile
                </a>
              )}
              <button onClick={() => { logout(); setMobileOpen(false); }} className="text-white/30 text-sm hover:text-red-400 transition-colors flex items-center gap-2">
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          ) : (
            <a href="/login" className="text-[#D4AF37] text-sm font-semibold uppercase tracking-[0.2em]">
              Sign In
            </a>
          )}
        </div>
      </div>
    </>
  );
};

export default Navigation;
