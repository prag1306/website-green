import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import {
    Leaf, User, Mail, Phone, Calendar, Edit2, Save, X, Loader2,
    ArrowLeft, Clock, Check, AlertCircle, LogOut, CalendarCheck
} from 'lucide-react';

interface Booking {
    id: string;
    selected_service: string;
    service_price: string;
    status: string;
    created_at: string;
    preferred_gender: string;
}

const STATUS_COLORS: Record<string, string> = {
    pending: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
    confirmed: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    completed: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
    cancelled: 'bg-red-500/10 text-red-500 border-red-500/20',
};

const Profile: React.FC = () => {
    const { user, updateProfile, logout } = useAuth();
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState(user?.name || '');
    const [editPhone, setEditPhone] = useState(user?.phone || '');
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loadingBookings, setLoadingBookings] = useState(true);

    useEffect(() => {
        if (user) {
            fetchBookings();
        }
    }, [user]);

    const fetchBookings = async () => {
        if (!user) return;
        setLoadingBookings(true);
        const { data } = await supabase
            .from('bookings')
            .select('*')
            .eq('email', user.email)
            .order('created_at', { ascending: false });
        setBookings(data || []);
        setLoadingBookings(false);
    };

    const handleSave = async () => {
        setSaving(true);
        const result = await updateProfile({ name: editName.trim(), phone: editPhone.trim() });
        setSaving(false);
        if (!result.error) {
            setIsEditing(false);
            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const formatDate = (d: string) => {
        const date = new Date(d);
        return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) +
            ' ' + date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    };

    if (!user) return null;

    return (
        <div className="min-h-screen bg-[#FAF7F2] font-sans">
            <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

            {/* Header */}
            <header className="bg-[#0a0a0a] border-b border-white/[0.04]">
                <div className="max-w-[1000px] mx-auto px-8 py-6 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <Link to="/" className="flex items-center gap-3 group">
                            <Leaf className="w-6 h-6 text-[#D4AF37] group-hover:rotate-12 transition-transform duration-500" />
                            <span className="text-xl font-light text-white/80 tracking-[0.3em] uppercase">
                                Restore<span className="font-semibold text-[#D4AF37]">Rover</span>
                            </span>
                        </Link>
                        <div className="h-6 w-[1px] bg-white/10" />
                        <span className="text-white/40 text-sm font-light tracking-wide">My Profile</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link to="/" className="flex items-center gap-2 text-white/40 hover:text-[#D4AF37] text-sm transition-colors">
                            <ArrowLeft className="w-4 h-4" /> Back to Site
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 text-white/30 hover:text-red-400 text-sm transition-colors"
                        >
                            <LogOut className="w-4 h-4" /> Logout
                        </button>
                    </div>
                </div>
            </header>

            <div className="max-w-[1000px] mx-auto px-8 py-10" style={{ animation: 'fadeInUp 0.5s ease-out' }}>
                {/* Profile Card */}
                <div className="bg-white border border-[#1a1a1a]/5 mb-8">
                    <div className="bg-[#0a0a0a] px-8 py-10 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-[100px]" />
                        <div className="relative flex items-center gap-6">
                            <div className="w-20 h-20 bg-[#D4AF37]/10 border-2 border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] text-2xl font-light flex-shrink-0">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <h1 className="text-2xl font-extralight text-white/90 tracking-tight">{user.name}</h1>
                                <p className="text-white/30 text-sm font-light mt-1">{user.email}</p>
                                <div className="flex items-center gap-3 mt-3">
                                    <span className="text-[9px] bg-[#D4AF37]/10 text-[#D4AF37] px-3 py-1 font-bold tracking-[0.2em] uppercase border border-[#D4AF37]/20">
                                        {user.role}
                                    </span>
                                    {user.created_at && (
                                        <span className="text-[10px] text-white/20 flex items-center gap-1">
                                            <Calendar className="w-3 h-3" /> Joined {new Date(user.created_at).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-sm font-light text-[#1a1a1a] tracking-tight">Personal Information</h2>
                            {!isEditing ? (
                                <button
                                    onClick={() => { setIsEditing(true); setEditName(user.name); setEditPhone(user.phone || ''); }}
                                    className="flex items-center gap-2 text-[10px] text-[#D4AF37] font-semibold uppercase tracking-[0.2em] hover:text-[#c9a432] transition-colors"
                                >
                                    <Edit2 className="w-3.5 h-3.5" /> Edit
                                </button>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => setIsEditing(false)}
                                        className="flex items-center gap-1 text-[10px] text-[#1a1a1a]/30 font-semibold uppercase tracking-[0.2em] hover:text-[#1a1a1a] transition-colors"
                                    >
                                        <X className="w-3.5 h-3.5" /> Cancel
                                    </button>
                                    <button
                                        onClick={handleSave}
                                        disabled={saving}
                                        className="flex items-center gap-1 text-[10px] bg-[#D4AF37] text-[#0a0a0a] px-4 py-2 font-semibold uppercase tracking-[0.2em] disabled:opacity-50"
                                    >
                                        {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                                        {saving ? 'Saving' : 'Save'}
                                    </button>
                                </div>
                            )}
                        </div>

                        {saved && (
                            <div className="flex items-center gap-2 text-emerald-600 text-sm font-light bg-emerald-50 border border-emerald-200/30 p-3 mb-6">
                                <Check className="w-4 h-4" /> Profile updated successfully
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="text-[9px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] block mb-2">
                                    <User className="w-3 h-3 inline mr-1" /> Full Name
                                </label>
                                {isEditing ? (
                                    <input
                                        value={editName}
                                        onChange={e => setEditName(e.target.value)}
                                        className="w-full bg-[#FAF7F2] border border-[#1a1a1a]/10 px-4 py-3 text-sm font-light focus:outline-none focus:border-[#D4AF37]/40"
                                    />
                                ) : (
                                    <p className="text-sm text-[#1a1a1a] font-light py-3">{user.name}</p>
                                )}
                            </div>
                            <div>
                                <label className="text-[9px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] block mb-2">
                                    <Mail className="w-3 h-3 inline mr-1" /> Email
                                </label>
                                <p className="text-sm text-[#1a1a1a]/60 font-light py-3">{user.email}</p>
                            </div>
                            <div>
                                <label className="text-[9px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] block mb-2">
                                    <Phone className="w-3 h-3 inline mr-1" /> Phone
                                </label>
                                {isEditing ? (
                                    <input
                                        value={editPhone}
                                        onChange={e => setEditPhone(e.target.value)}
                                        placeholder="+91 98765 43210"
                                        className="w-full bg-[#FAF7F2] border border-[#1a1a1a]/10 px-4 py-3 text-sm font-light focus:outline-none focus:border-[#D4AF37]/40"
                                    />
                                ) : (
                                    <p className="text-sm text-[#1a1a1a] font-light py-3">{user.phone || '—'}</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bookings History */}
                <div className="bg-white border border-[#1a1a1a]/5">
                    <div className="px-8 py-6 border-b border-[#1a1a1a]/[0.03] flex items-center justify-between">
                        <div>
                            <h2 className="text-sm font-light text-[#1a1a1a]">Booking History</h2>
                            <p className="text-[10px] text-[#1a1a1a]/30 uppercase tracking-[0.2em] mt-1">Your wellness sessions</p>
                        </div>
                        <span className="text-[10px] bg-[#D4AF37]/10 text-[#D4AF37] px-3 py-1 font-bold tracking-wider uppercase">
                            {bookings.length} total
                        </span>
                    </div>

                    {loadingBookings ? (
                        <div className="flex items-center justify-center py-20">
                            <Loader2 className="w-6 h-6 text-[#D4AF37] animate-spin" />
                        </div>
                    ) : bookings.length === 0 ? (
                        <div className="text-center py-20">
                            <CalendarCheck className="w-12 h-12 text-[#1a1a1a]/10 mx-auto mb-4" />
                            <p className="text-[#1a1a1a]/30 font-light text-lg">No bookings yet</p>
                            <p className="text-[#1a1a1a]/20 font-light text-sm mt-1">Book your first wellness session to get started</p>
                            <Link
                                to="/"
                                className="inline-block mt-6 text-[10px] text-[#D4AF37] font-semibold uppercase tracking-[0.2em] border border-[#D4AF37]/30 px-8 py-3 hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-all"
                            >
                                Browse Services
                            </Link>
                        </div>
                    ) : (
                        <div className="divide-y divide-[#1a1a1a]/[0.03]">
                            {bookings.map(b => (
                                <div key={b.id} className="px-8 py-5 flex items-center justify-between hover:bg-[#FAF7F2]/50 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-[#D4AF37]/[0.06] flex items-center justify-center text-[#D4AF37]">
                                            <CalendarCheck className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-[#1a1a1a] font-light">{b.selected_service}</p>
                                            <div className="flex items-center gap-3 mt-1">
                                                <span className="text-[10px] text-[#D4AF37] font-semibold">{b.service_price}</span>
                                                <span className="text-[10px] text-[#1a1a1a]/30 flex items-center gap-1">
                                                    <Clock className="w-3 h-3" /> {formatDate(b.created_at)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <span className={`px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.15em] border ${STATUS_COLORS[b.status] || STATUS_COLORS.pending}`}>
                                        {b.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
