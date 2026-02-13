import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Leaf, ArrowRight, Loader2, Eye, EyeOff, AlertCircle, Check } from 'lucide-react';

const Register: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const passwordChecks = [
        { label: 'At least 6 characters', met: password.length >= 6 },
        { label: 'Contains a number', met: /\d/.test(password) },
        { label: 'Passwords match', met: password.length > 0 && password === confirmPassword },
    ];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!name.trim() || !email.trim() || !password) {
            setError('Please fill in all required fields');
            return;
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        const result = await register(name, email, phone, password);
        setLoading(false);

        if (result.error) {
            setError(result.error);
        } else {
            navigate('/', { replace: true });
        }
    };

    return (
        <div className="min-h-screen bg-[#0a0a0a] font-sans flex">
            <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

            {/* Left Side — Decorative */}
            <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80&w=1200"
                        alt=""
                        className="w-full h-full object-cover opacity-40"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/60" />

                <div className="relative z-10 text-center px-16" style={{ animation: 'fadeInUp 0.8s ease-out' }}>
                    <div className="flex items-center justify-center gap-4 mb-8">
                        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#D4AF37]/60" />
                        <span className="text-[#D4AF37] text-[9px] font-bold tracking-[0.5em] uppercase">Join Us</span>
                        <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#D4AF37]/60" />
                    </div>
                    <h2 className="text-4xl font-extralight text-white/90 leading-tight mb-6">
                        Begin your<br /><span className="italic text-[#D4AF37]/80">wellness journey</span>
                    </h2>
                    <p className="text-white/30 font-light text-sm leading-relaxed max-w-sm mx-auto">
                        Create your account to access premium Ayurvedic & Physiotherapy sessions, exclusive memberships, and personalized care.
                    </p>
                </div>
            </div>

            {/* Right Side — Register Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
                <div className="w-full max-w-md" style={{ animation: 'fadeInUp 0.6s ease-out' }}>
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 mb-12 group">
                        <Leaf className="w-7 h-7 text-[#D4AF37] group-hover:rotate-12 transition-transform duration-500" />
                        <span className="text-xl font-light text-white/80 tracking-[0.3em] uppercase">
                            Restore<span className="font-semibold text-[#D4AF37]">Rover</span>
                        </span>
                    </Link>

                    {/* Title */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-extralight text-white/90 tracking-tight mb-2">Create Account</h1>
                        <p className="text-white/30 text-sm font-light">Join RestoreRover for a premium wellness experience.</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="text-[9px] text-white/40 uppercase tracking-[0.2em] block mb-2">Full Name *</label>
                            <input
                                type="text"
                                value={name}
                                onChange={e => { setName(e.target.value); setError(''); }}
                                placeholder="Your full name"
                                className="w-full bg-white/[0.04] border border-white/[0.08] px-5 py-3.5 text-sm text-white/90 font-light placeholder-white/20 focus:outline-none focus:border-[#D4AF37]/40 transition-colors"
                            />
                        </div>

                        <div>
                            <label className="text-[9px] text-white/40 uppercase tracking-[0.2em] block mb-2">Email Address *</label>
                            <input
                                type="email"
                                value={email}
                                onChange={e => { setEmail(e.target.value); setError(''); }}
                                placeholder="your@email.com"
                                className="w-full bg-white/[0.04] border border-white/[0.08] px-5 py-3.5 text-sm text-white/90 font-light placeholder-white/20 focus:outline-none focus:border-[#D4AF37]/40 transition-colors"
                                autoComplete="email"
                            />
                        </div>

                        <div>
                            <label className="text-[9px] text-white/40 uppercase tracking-[0.2em] block mb-2">Phone Number</label>
                            <input
                                type="tel"
                                value={phone}
                                onChange={e => setPhone(e.target.value)}
                                placeholder="+91 98765 43210"
                                className="w-full bg-white/[0.04] border border-white/[0.08] px-5 py-3.5 text-sm text-white/90 font-light placeholder-white/20 focus:outline-none focus:border-[#D4AF37]/40 transition-colors"
                            />
                        </div>

                        <div>
                            <label className="text-[9px] text-white/40 uppercase tracking-[0.2em] block mb-2">Password *</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={e => { setPassword(e.target.value); setError(''); }}
                                    placeholder="Create a password"
                                    className="w-full bg-white/[0.04] border border-white/[0.08] px-5 py-3.5 pr-12 text-sm text-white/90 font-light placeholder-white/20 focus:outline-none focus:border-[#D4AF37]/40 transition-colors"
                                    autoComplete="new-password"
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

                        <div>
                            <label className="text-[9px] text-white/40 uppercase tracking-[0.2em] block mb-2">Confirm Password *</label>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={confirmPassword}
                                onChange={e => { setConfirmPassword(e.target.value); setError(''); }}
                                placeholder="Confirm your password"
                                className="w-full bg-white/[0.04] border border-white/[0.08] px-5 py-3.5 text-sm text-white/90 font-light placeholder-white/20 focus:outline-none focus:border-[#D4AF37]/40 transition-colors"
                                autoComplete="new-password"
                            />
                        </div>

                        {/* Password Strength */}
                        {password.length > 0 && (
                            <div className="space-y-2">
                                {passwordChecks.map((c, i) => (
                                    <div key={i} className={`flex items-center gap-2 text-[11px] transition-colors ${c.met ? 'text-emerald-400' : 'text-white/20'}`}>
                                        <Check className={`w-3 h-3 ${c.met ? '' : 'opacity-30'}`} />
                                        {c.label}
                                    </div>
                                ))}
                            </div>
                        )}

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
                                <><Loader2 className="w-4 h-4 animate-spin" /> Creating Account...</>
                            ) : (
                                <>Create Account <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" /></>
                            )}
                        </button>
                    </form>

                    {/* Footer */}
                    <div className="mt-8 text-center">
                        <p className="text-white/30 text-sm font-light">
                            Already have an account?{' '}
                            <Link to="/login" className="text-[#D4AF37] hover:text-[#c9a432] transition-colors font-medium">
                                Sign In
                            </Link>
                        </p>
                    </div>

                    <div className="mt-6">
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

export default Register;
