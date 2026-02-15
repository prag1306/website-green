import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Leaf, ArrowRight, Loader2, Eye, EyeOff, AlertCircle, Shield, User } from 'lucide-react';

const Login: React.FC = () => {
    const [isAdminMode, setIsAdminMode] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Check if redirected from a protected route
    const from = (location.state as any)?.from?.pathname || '/';
    const requireAdmin = (location.state as any)?.requireAdmin || false;

    // Set admin mode if redirected from admin route
    React.useEffect(() => {
        if (requireAdmin || from === '/admin') {
            setIsAdminMode(true);
        }
    }, [requireAdmin, from]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email.trim() || !password.trim()) {
            setError('Please fill in all fields');
            return;
        }
        setError('');
        setLoading(true);

        const result = await login(email, password);
        setLoading(false);

        if (result.error) {
            setError(result.error);
        } else {
            // Check actual user role from response
            const isUserAdmin = result.user?.role === 'admin';

            if (isUserAdmin) {
                navigate('/admin', { replace: true });
            } else {
                // Determine redirect path for non-admins
                const target = from !== '/login' && from !== '/register' && from !== '/admin'
                    ? from
                    : '/';
                navigate(target, { replace: true });
            }
        }
    };

    return (
        <div className="min-h-screen bg-[#0a0a0a] font-sans flex">
            <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>

            {/* Left Side — Decorative */}
            <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={isAdminMode
                            ? 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200'
                            : 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1200'
                        }
                        alt=""
                        className="w-full h-full object-cover opacity-40"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/60" />

                <div className="relative z-10 text-center px-16" style={{ animation: 'fadeInUp 0.8s ease-out' }}>
                    <div className="flex items-center justify-center gap-4 mb-8">
                        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#D4AF37]/60" />
                        <span className="text-[#D4AF37] text-[9px] font-bold tracking-[0.5em] uppercase">
                            {isAdminMode ? 'Admin Portal' : 'Welcome Back'}
                        </span>
                        <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#D4AF37]/60" />
                    </div>
                    <h2 className="text-4xl font-extralight text-white/90 leading-tight mb-6">
                        {isAdminMode ? (
                            <>Manage your<br /><span className="italic text-[#D4AF37]/80">wellness empire</span></>
                        ) : (
                            <>Your journey to<br /><span className="italic text-[#D4AF37]/80">inner peace</span></>
                        )}
                    </h2>
                    <p className="text-white/30 font-light text-sm leading-relaxed max-w-sm mx-auto">
                        {isAdminMode
                            ? 'Access your dashboard to manage bookings, customers, analytics, and settings.'
                            : 'Sign in to book premium wellness sessions, track your journey, and unlock exclusive benefits.'
                        }
                    </p>
                </div>
            </div>

            {/* Right Side — Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
                <div className="w-full max-w-md" style={{ animation: 'fadeInUp 0.6s ease-out' }}>
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 mb-16 group">
                        <Leaf className="w-7 h-7 text-[#D4AF37] group-hover:rotate-12 transition-transform duration-500" />
                        <span className="text-xl font-light text-white/80 tracking-[0.3em] uppercase">
                            Restore<span className="font-semibold text-[#D4AF37]">Rover</span>
                        </span>
                    </Link>

                    {/* Mode Toggle */}
                    <div className="flex gap-2 mb-10">
                        <button
                            onClick={() => { setIsAdminMode(false); setError(''); }}
                            className={`flex items-center gap-2 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] transition-all border ${!isAdminMode
                                ? 'bg-[#D4AF37]/10 text-[#D4AF37] border-[#D4AF37]/30'
                                : 'bg-transparent text-white/30 border-white/5 hover:border-white/15'
                                }`}
                        >
                            <User className="w-3.5 h-3.5" /> Client
                        </button>
                        <button
                            onClick={() => { setIsAdminMode(true); setError(''); }}
                            className={`flex items-center gap-2 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] transition-all border ${isAdminMode
                                ? 'bg-[#D4AF37]/10 text-[#D4AF37] border-[#D4AF37]/30'
                                : 'bg-transparent text-white/30 border-white/5 hover:border-white/15'
                                }`}
                        >
                            <Shield className="w-3.5 h-3.5" /> Admin
                        </button>
                    </div>

                    {/* Title */}
                    <div className="mb-10">
                        <h1 className="text-3xl font-extralight text-white/90 tracking-tight mb-2">
                            {isAdminMode ? 'Admin Login' : 'Sign In'}
                        </h1>
                        <p className="text-white/30 text-sm font-light">
                            {isAdminMode
                                ? 'Enter your admin credentials'
                                : 'Welcome back. Enter your credentials to continue.'
                            }
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="text-[9px] text-white/40 uppercase tracking-[0.2em] block mb-2">Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={e => { setEmail(e.target.value); setError(''); }}
                                placeholder={isAdminMode ? 'admin@restorerover.com' : 'your@email.com'}
                                className="w-full bg-white/[0.04] border border-white/[0.08] px-5 py-4 text-sm text-white/90 font-light placeholder-white/20 focus:outline-none focus:border-[#D4AF37]/40 transition-colors"
                                autoComplete="email"
                            />
                        </div>

                        <div>
                            <label className="text-[9px] text-white/40 uppercase tracking-[0.2em] block mb-2">Password</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={e => { setPassword(e.target.value); setError(''); }}
                                    placeholder="••••••••"
                                    className="w-full bg-white/[0.04] border border-white/[0.08] px-5 py-4 pr-12 text-sm text-white/90 font-light placeholder-white/20 focus:outline-none focus:border-[#D4AF37]/40 transition-colors"
                                    autoComplete="current-password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20 hover:text-[#D4AF37] transition-colors"
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        {error && (
                            <div className="flex items-center gap-2 text-red-400 text-sm font-light bg-red-500/5 border border-red-500/10 p-4">
                                <AlertCircle className="w-4 h-4 flex-shrink-0" /> {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full group bg-[#D4AF37] text-[#0a0a0a] py-5 text-[10px] font-bold uppercase tracking-[0.3em] hover:shadow-[0_0_60px_rgba(212,175,55,0.2)] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <><Loader2 className="w-4 h-4 animate-spin" /> Signing In...</>
                            ) : (
                                <>Sign In <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" /></>
                            )}
                        </button>
                    </form>

                    {/* Footer Links */}
                    {!isAdminMode && (
                        <div className="mt-10 text-center">
                            <p className="text-white/30 text-sm font-light">
                                Don't have an account?{' '}
                                <Link to="/register" className="text-[#D4AF37] hover:text-[#c9a432] transition-colors font-medium">
                                    Create one
                                </Link>
                            </p>
                        </div>
                    )}

                    <div className="mt-8">
                        <Link
                            to="/"
                            className="text-white/20 text-[11px] tracking-wider uppercase hover:text-[#D4AF37] transition-colors font-light"
                        >
                            ← Back to Website
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
