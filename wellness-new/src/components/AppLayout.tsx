import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import {
  Leaf, LayoutDashboard, CalendarCheck, Users, BarChart3, Settings,
  LogOut, ChevronLeft, ChevronRight, Sparkles, Bell, Menu, ExternalLink,
  ChevronDown, Search, ArrowUpDown, Loader2, Clock, Mail, Phone, User,
  X, Eye, Download, MessageSquare, Crown, DollarSign, TrendingUp,
  ArrowUpRight, ArrowDownRight, Save, Check, Building2, AlertCircle,
  Shield, Globe, Palette, Star, ArrowRight
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line
} from 'recharts';

/* ═══════════════════════════════════════════════
   TYPES & CONSTANTS
   ═══════════════════════════════════════════════ */
type AdminView = 'dashboard' | 'bookings' | 'customers' | 'analytics' | 'settings';

const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
  confirmed: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
  completed: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
  cancelled: 'bg-red-500/10 text-red-500 border-red-500/20',
};
const PIE_COLORS = ['#D4AF37', '#8B9D83', '#6B7280', '#EF4444'];
const CHART_COLORS = ['#D4AF37', '#8B9D83', '#6B7280', '#3B82F6', '#EF4444', '#A855F7', '#F59E0B', '#10B981'];
const formatCurrency = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
const formatDate = (d: string) => {
  const date = new Date(d);
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) + ' ' + date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
};
const relativeDate = (d: string) => {
  const diff = Date.now() - new Date(d).getTime();
  const h = Math.floor(diff / 3600000);
  if (h < 1) return 'Just now';
  if (h < 24) return `${h}h ago`;
  const days = Math.floor(h / 24);
  return days < 7 ? `${days}d ago` : new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
};
const tooltipStyle = { background: '#0a0a0a', border: 'none', borderRadius: 0, color: '#fff', fontSize: 12, padding: '8px 16px' };

/* ═══════════════════════════════════════════════
   DASHBOARD OVERVIEW
   ═══════════════════════════════════════════════ */
const DashboardOverview: React.FC<{ onNav: (v: AdminView) => void }> = ({ onNav }) => {
  const [bookings, setBookings] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [revenue, setRevenue] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [b, c, r] = await Promise.all([
        supabase.from('bookings').select('*').order('created_at', { ascending: false }),
        supabase.from('customers').select('id'),
        supabase.from('revenue_logs').select('*').order('created_at', { ascending: true }),
      ]);
      setBookings(b.data || []);
      setCustomers(c.data || []);
      setRevenue(r.data || []);
      setLoading(false);
    })();
  }, []);

  if (loading) return <div className="flex items-center justify-center h-[60vh]"><Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin" /></div>;

  const totalRev = revenue.reduce((s, r) => s + Number(r.amount), 0);
  const pending = bookings.filter(b => b.status === 'pending').length;
  const completed = bookings.filter(b => b.status === 'completed').length;
  const confirmed = bookings.filter(b => b.status === 'confirmed').length;
  const cancelled = bookings.filter(b => b.status === 'cancelled').length;

  const revByDay = revenue.reduce((a: any, r) => {
    const d = new Date(r.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    a[d] = (a[d] || 0) + Number(r.amount); return a;
  }, {});
  const chartData = Object.entries(revByDay).map(([name, revenue]) => ({ name, revenue }));

  const svcCount = bookings.reduce((a: any, b) => { a[b.selected_service] = (a[b.selected_service] || 0) + 1; return a; }, {});
  const svcData = Object.entries(svcCount).sort((a: any, b: any) => b[1] - a[1]).slice(0, 5).map(([name, count]) => ({ name: name.length > 16 ? name.slice(0, 16) + '...' : name, count }));

  const pieData = [{ name: 'Completed', value: completed }, { name: 'Confirmed', value: confirmed }, { name: 'Pending', value: pending }, { name: 'Cancelled', value: cancelled }].filter(d => d.value > 0);

  return (
    <div className="space-y-8">
      <div><h1 className="text-3xl font-extralight text-[#1a1a1a] tracking-tight">Welcome back</h1><p className="text-[#1a1a1a]/40 text-sm font-light mt-1">Here's what's happening with RestoreRover today.</p></div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { label: 'Total Revenue', value: formatCurrency(totalRev), icon: DollarSign, change: '+12.5%', up: true, color: 'text-[#D4AF37]', bg: 'bg-[#D4AF37]/[0.06]', bc: 'border-[#D4AF37]/10' },
          { label: 'Total Bookings', value: bookings.length.toString(), icon: CalendarCheck, change: '+8.2%', up: true, color: 'text-blue-500', bg: 'bg-blue-500/[0.06]', bc: 'border-blue-500/10' },
          { label: 'Active Customers', value: customers.length.toString(), icon: Users, change: '+5.1%', up: true, color: 'text-emerald-500', bg: 'bg-emerald-500/[0.06]', bc: 'border-emerald-500/10' },
          { label: 'Pending Requests', value: pending.toString(), icon: Clock, change: String(pending), up: false, color: 'text-amber-500', bg: 'bg-amber-500/[0.06]', bc: 'border-amber-500/10' },
        ].map((s, i) => (
          <div key={i} className={`bg-white border ${s.bc} p-6 hover:shadow-lg transition-all duration-500`}>
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 ${s.bg} flex items-center justify-center`}><s.icon className={`w-5 h-5 ${s.color}`} /></div>
              <div className={`flex items-center gap-1 text-[11px] font-medium ${s.up ? 'text-emerald-500' : 'text-amber-500'}`}>{s.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}{s.change}</div>
            </div>
            <p className="text-2xl font-extralight text-[#1a1a1a]">{s.value}</p>
            <p className="text-[10px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white border border-[#1a1a1a]/5 p-6">
          <div className="flex justify-between mb-6"><div><h3 className="text-sm font-light text-[#1a1a1a]">Revenue Overview</h3><p className="text-[10px] text-[#1a1a1a]/30 uppercase tracking-[0.2em] mt-1">Last 30 days</p></div><button onClick={() => onNav('analytics')} className="text-[10px] text-[#D4AF37] font-semibold uppercase tracking-[0.2em] flex items-center gap-1">View All <ChevronRight className="w-3 h-3" /></button></div>
          <div className="h-[250px]"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData}><defs><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#D4AF37" stopOpacity={0.15} /><stop offset="95%" stopColor="#D4AF37" stopOpacity={0} /></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="rgba(26,26,26,0.05)" /><XAxis dataKey="name" tick={{ fontSize: 10, fill: 'rgba(26,26,26,0.3)' }} axisLine={false} tickLine={false} /><YAxis tick={{ fontSize: 10, fill: 'rgba(26,26,26,0.3)' }} axisLine={false} tickLine={false} /><Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [formatCurrency(v), 'Revenue']} /><Area type="monotone" dataKey="revenue" stroke="#D4AF37" strokeWidth={2} fill="url(#rg)" /></AreaChart></ResponsiveContainer></div>
        </div>
        <div className="bg-white border border-[#1a1a1a]/5 p-6">
          <h3 className="text-sm font-light text-[#1a1a1a] mb-1">Booking Status</h3><p className="text-[10px] text-[#1a1a1a]/30 uppercase tracking-[0.2em] mb-6">Distribution</p>
          <div className="h-[180px]"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">{pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}</Pie><Tooltip contentStyle={tooltipStyle} /></PieChart></ResponsiveContainer></div>
          <div className="grid grid-cols-2 gap-2 mt-4">{pieData.map((d, i) => <div key={d.name} className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{ background: PIE_COLORS[i] }} /><span className="text-[10px] text-[#1a1a1a]/40">{d.name}: {d.value}</span></div>)}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white border border-[#1a1a1a]/5">
          <div className="flex justify-between px-6 py-5 border-b border-[#1a1a1a]/[0.03]"><div><h3 className="text-sm font-light text-[#1a1a1a]">Recent Bookings</h3></div><button onClick={() => onNav('bookings')} className="text-[10px] text-[#D4AF37] font-semibold uppercase tracking-[0.2em] flex items-center gap-1">View All <ChevronRight className="w-3 h-3" /></button></div>
          <div className="divide-y divide-[#1a1a1a]/[0.03]">{bookings.slice(0, 6).map(b => <div key={b.id} className="px-6 py-4 flex items-center justify-between hover:bg-[#FAF7F2]/50 transition-colors"><div className="flex items-center gap-4"><div className="w-9 h-9 bg-[#D4AF37]/[0.06] flex items-center justify-center text-[#D4AF37] text-sm font-light">{b.customer_name?.charAt(0)}</div><div><p className="text-sm text-[#1a1a1a] font-light">{b.customer_name}</p><p className="text-[10px] text-[#1a1a1a]/30">{b.selected_service}</p></div></div><div className="flex items-center gap-4"><span className={`px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.15em] border ${STATUS_COLORS[b.status]}`}>{b.status}</span><span className="text-[11px] text-[#1a1a1a]/30 font-light w-16 text-right">{relativeDate(b.created_at)}</span></div></div>)}</div>
        </div>
        <div className="bg-white border border-[#1a1a1a]/5 p-6">
          <h3 className="text-sm font-light text-[#1a1a1a] mb-1">Popular Services</h3><p className="text-[10px] text-[#1a1a1a]/30 uppercase tracking-[0.2em] mb-6">By bookings</p>
          <div className="h-[220px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={svcData} layout="vertical"><CartesianGrid strokeDasharray="3 3" stroke="rgba(26,26,26,0.05)" horizontal={false} /><XAxis type="number" tick={{ fontSize: 10, fill: 'rgba(26,26,26,0.3)' }} axisLine={false} tickLine={false} /><YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: 'rgba(26,26,26,0.4)' }} axisLine={false} tickLine={false} width={120} /><Tooltip contentStyle={tooltipStyle} /><Bar dataKey="count" fill="#D4AF37" radius={[0, 2, 2, 0]} /></BarChart></ResponsiveContainer></div>
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════
   BOOKINGS MANAGER
   ═══════════════════════════════════════════════ */
const BookingsView: React.FC = () => {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => { (async () => { const { data } = await supabase.from('bookings').select('*').order('created_at', { ascending: false }); setBookings(data || []); setLoading(false); })(); }, []);

  const updateStatus = async (id: string, status: string) => {
    setUpdatingId(id);
    await supabase.from('bookings').update({ status }).eq('id', id);
    setBookings(p => p.map(b => b.id === id ? { ...b, status } : b));
    setUpdatingId(null);
  };

  const filtered = bookings.filter(b => {
    const matchFilter = filter === 'all' || b.status === filter;
    const matchSearch = !search || b.customer_name?.toLowerCase().includes(search.toLowerCase()) || b.email?.toLowerCase().includes(search.toLowerCase()) || b.selected_service?.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const stats = { total: bookings.length, pending: bookings.filter(b => b.status === 'pending').length, confirmed: bookings.filter(b => b.status === 'confirmed').length, completed: bookings.filter(b => b.status === 'completed').length, cancelled: bookings.filter(b => b.status === 'cancelled').length };

  if (loading) return <div className="flex items-center justify-center h-[60vh]"><Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extralight text-[#1a1a1a] tracking-tight">Bookings</h1>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[{ l: 'Total', v: stats.total, c: 'text-[#1a1a1a]', bg: 'bg-white' }, { l: 'Pending', v: stats.pending, c: 'text-amber-600', bg: 'bg-amber-50' }, { l: 'Confirmed', v: stats.confirmed, c: 'text-blue-600', bg: 'bg-blue-50' }, { l: 'Completed', v: stats.completed, c: 'text-emerald-600', bg: 'bg-emerald-50' }, { l: 'Cancelled', v: stats.cancelled, c: 'text-red-500', bg: 'bg-red-50' }].map(s => (
          <button key={s.l} onClick={() => setFilter(s.l === 'Total' ? 'all' : s.l.toLowerCase())} className={`${s.bg} border border-[#1a1a1a]/5 p-5 text-left transition-all ${(filter === 'all' && s.l === 'Total') || filter === s.l.toLowerCase() ? 'ring-2 ring-[#D4AF37]/30' : ''}`}>
            <p className="text-[10px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] mb-1">{s.l}</p><p className={`text-2xl font-extralight ${s.c}`}>{s.v}</p>
          </button>
        ))}
      </div>
      <div className="relative"><Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1a1a1a]/30" /><input type="text" placeholder="Search bookings..." value={search} onChange={e => setSearch(e.target.value)} className="w-full bg-white border border-[#1a1a1a]/5 pl-12 pr-4 py-3.5 text-sm font-light focus:outline-none focus:border-[#D4AF37]/30" /></div>
      <div className="bg-white border border-[#1a1a1a]/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead><tr className="border-b border-[#1a1a1a]/5">{['Date', 'Customer', 'Service', 'Status', 'Contact', 'Actions'].map(h => <th key={h} className="text-left px-6 py-4 text-[10px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] font-semibold">{h}</th>)}</tr></thead>
            <tbody>{filtered.map(b => (
              <tr key={b.id} className="border-b border-[#1a1a1a]/[0.03] hover:bg-[#FAF7F2]/50 transition-colors">
                <td className="px-6 py-5 text-sm text-[#1a1a1a]/60 font-light">{formatDate(b.created_at)}</td>
                <td className="px-6 py-5"><div className="flex items-center gap-3"><div className="w-8 h-8 bg-[#D4AF37]/[0.06] flex items-center justify-center text-[#D4AF37] text-xs">{b.customer_name?.charAt(0)}</div><div><p className="text-sm text-[#1a1a1a] font-light">{b.customer_name}</p><p className="text-[10px] text-[#1a1a1a]/30">{b.preferred_gender} therapist</p></div></div></td>
                <td className="px-6 py-5"><p className="text-sm text-[#1a1a1a] font-light">{b.selected_service}</p>{b.service_price && <span className="text-[10px] text-[#D4AF37] font-semibold">{b.service_price}</span>}</td>
                <td className="px-6 py-5"><span className={`px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] border ${STATUS_COLORS[b.status]}`}>{b.status}</span></td>
                <td className="px-6 py-5"><a href={`mailto:${b.email}`} className="text-[11px] text-[#1a1a1a]/40 hover:text-[#D4AF37] flex items-center gap-1"><Mail className="w-3 h-3" />{b.email}</a><a href={`tel:${b.phone}`} className="text-[11px] text-[#1a1a1a]/40 hover:text-[#D4AF37] flex items-center gap-1 mt-1"><Phone className="w-3 h-3" />{b.phone}</a></td>
                <td className="px-6 py-5">{updatingId === b.id ? <Loader2 className="w-4 h-4 text-[#D4AF37] animate-spin" /> : <select value={b.status} onChange={e => updateStatus(b.id, e.target.value)} className="bg-transparent border border-[#1a1a1a]/10 text-[11px] px-3 py-2 focus:outline-none cursor-pointer font-light"><option value="pending">Pending</option><option value="confirmed">Confirmed</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option></select>}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-[#1a1a1a]/[0.03] text-[11px] text-[#1a1a1a]/30 font-light">Showing {filtered.length} of {bookings.length}</div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════
   CUSTOMERS VIEW
   ═══════════════════════════════════════════════ */
const CustomersView: React.FC = () => {
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => { (async () => { const { data } = await supabase.from('customers').select('*').order('total_spent', { ascending: false }); setCustomers(data || []); setLoading(false); })(); }, []);

  const getTier = (s: number) => s >= 100000 ? { l: 'Platinum', c: 'text-[#D4AF37] bg-[#D4AF37]/10 border-[#D4AF37]/20' } : s >= 50000 ? { l: 'Gold', c: 'text-amber-600 bg-amber-50 border-amber-200/30' } : s >= 20000 ? { l: 'Silver', c: 'text-gray-500 bg-gray-50 border-gray-200/30' } : { l: 'Bronze', c: 'text-orange-600 bg-orange-50 border-orange-200/30' };
  const filtered = customers.filter(c => !search || c.name?.toLowerCase().includes(search.toLowerCase()) || c.email?.toLowerCase().includes(search.toLowerCase()));

  if (loading) return <div className="flex items-center justify-center h-[60vh]"><Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extralight text-[#1a1a1a] tracking-tight">Customers</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-white border border-[#1a1a1a]/5 p-5"><p className="text-2xl font-extralight text-[#1a1a1a]">{customers.length}</p><p className="text-[10px] text-[#1a1a1a]/40 uppercase tracking-[0.2em]">Total Customers</p></div>
        <div className="bg-white border border-[#1a1a1a]/5 p-5"><p className="text-2xl font-extralight text-[#D4AF37]">{customers.filter(c => c.membership_plan).length}</p><p className="text-[10px] text-[#1a1a1a]/40 uppercase tracking-[0.2em]">Active Members</p></div>
        <div className="bg-white border border-[#1a1a1a]/5 p-5"><p className="text-2xl font-extralight text-emerald-600">{formatCurrency(customers.reduce((s, c) => s + (c.total_spent || 0), 0))}</p><p className="text-[10px] text-[#1a1a1a]/40 uppercase tracking-[0.2em]">Total Revenue</p></div>
      </div>
      <div className="relative"><Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1a1a1a]/30" /><input type="text" placeholder="Search customers..." value={search} onChange={e => setSearch(e.target.value)} className="w-full bg-white border border-[#1a1a1a]/5 pl-12 pr-4 py-3.5 text-sm font-light focus:outline-none focus:border-[#D4AF37]/30" /></div>
      <div className="bg-white border border-[#1a1a1a]/5 overflow-x-auto">
        <table className="w-full">
          <thead><tr className="border-b border-[#1a1a1a]/5">{['Customer', 'Sessions', 'Total Spent', 'Tier', 'Plan'].map(h => <th key={h} className="text-left px-6 py-4 text-[10px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] font-semibold">{h}</th>)}</tr></thead>
          <tbody>{filtered.map(c => {
            const t = getTier(c.total_spent || 0); return (
              <tr key={c.id} className="border-b border-[#1a1a1a]/[0.03] hover:bg-[#FAF7F2]/50 transition-colors">
                <td className="px-6 py-5"><div className="flex items-center gap-3"><div className="w-9 h-9 bg-[#D4AF37]/[0.06] flex items-center justify-center text-[#D4AF37] text-sm">{c.name?.charAt(0)}</div><div><p className="text-sm text-[#1a1a1a] font-light">{c.name}</p><p className="text-[10px] text-[#1a1a1a]/30">{c.email}</p></div></div></td>
                <td className="px-6 py-5 text-sm text-[#1a1a1a] font-light">{c.total_sessions}</td>
                <td className="px-6 py-5 text-sm text-[#D4AF37] font-semibold">{formatCurrency(c.total_spent || 0)}</td>
                <td className="px-6 py-5"><span className={`px-3 py-1 text-[9px] font-bold uppercase tracking-[0.15em] border ${t.c}`}>{t.l}</span></td>
                <td className="px-6 py-5">{c.membership_plan ? <span className="text-[10px] bg-[#D4AF37]/10 text-[#D4AF37] px-3 py-1 font-semibold tracking-wider uppercase">{c.membership_plan}</span> : <span className="text-[10px] text-[#1a1a1a]/20">No plan</span>}</td>
              </tr>
            );
          })}</tbody>
        </table>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════
   ANALYTICS VIEW
   ═══════════════════════════════════════════════ */
const AnalyticsViewComp: React.FC = () => {
  const [revenue, setRevenue] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { (async () => { const [r, b] = await Promise.all([supabase.from('revenue_logs').select('*').order('created_at', { ascending: true }), supabase.from('bookings').select('*')]); setRevenue(r.data || []); setBookings(b.data || []); setLoading(false); })(); }, []);

  if (loading) return <div className="flex items-center justify-center h-[60vh]"><Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin" /></div>;

  const totalRev = revenue.reduce((s, r) => s + Number(r.amount), 0);
  const revByDay = revenue.reduce((a: any, r) => { const d = new Date(r.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }); a[d] = (a[d] || 0) + Number(r.amount); return a; }, {});
  const revChart = Object.entries(revByDay).map(([name, amount]) => ({ name, amount }));
  const revBySvc = revenue.reduce((a: any, r) => { a[r.service] = (a[r.service] || 0) + Number(r.amount); return a; }, {});
  const svcRevChart = Object.entries(revBySvc).sort((a: any, b: any) => b[1] - a[1]).map(([name, revenue]) => ({ name: name.length > 14 ? name.slice(0, 14) + '...' : name, revenue }));
  const svcDist = bookings.reduce((a: any, b) => { a[b.selected_service] = (a[b.selected_service] || 0) + 1; return a; }, {});
  const svcPie = Object.entries(svcDist).sort((a: any, b: any) => b[1] - a[1]).map(([name, value]) => ({ name, value }));

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-extralight text-[#1a1a1a] tracking-tight">Analytics</h1>
      <div className="grid grid-cols-2 gap-4"><div className="bg-white border border-[#1a1a1a]/5 p-5"><p className="text-2xl font-extralight text-[#D4AF37]">{formatCurrency(totalRev)}</p><p className="text-[10px] text-[#1a1a1a]/40 uppercase tracking-[0.2em]">Total Revenue</p></div><div className="bg-white border border-[#1a1a1a]/5 p-5"><p className="text-2xl font-extralight text-[#1a1a1a]">{formatCurrency(totalRev / (revenue.length || 1))}</p><p className="text-[10px] text-[#1a1a1a]/40 uppercase tracking-[0.2em]">Avg Booking Value</p></div></div>
      <div className="bg-white border border-[#1a1a1a]/5 p-6"><h3 className="text-sm font-light text-[#1a1a1a] mb-6">Revenue Trend</h3><div className="h-[300px]"><ResponsiveContainer width="100%" height="100%"><AreaChart data={revChart}><defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#D4AF37" stopOpacity={0.2} /><stop offset="95%" stopColor="#D4AF37" stopOpacity={0} /></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="rgba(26,26,26,0.05)" /><XAxis dataKey="name" tick={{ fontSize: 10, fill: 'rgba(26,26,26,0.3)' }} axisLine={false} tickLine={false} /><YAxis tick={{ fontSize: 10, fill: 'rgba(26,26,26,0.3)' }} axisLine={false} tickLine={false} /><Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [formatCurrency(v), 'Revenue']} /><Area type="monotone" dataKey="amount" stroke="#D4AF37" strokeWidth={2} fill="url(#ag)" /></AreaChart></ResponsiveContainer></div></div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white border border-[#1a1a1a]/5 p-6"><h3 className="text-sm font-light text-[#1a1a1a] mb-6">Revenue by Service</h3><div className="h-[250px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={svcRevChart}><CartesianGrid strokeDasharray="3 3" stroke="rgba(26,26,26,0.05)" /><XAxis dataKey="name" tick={{ fontSize: 9, fill: 'rgba(26,26,26,0.3)' }} axisLine={false} tickLine={false} angle={-15} textAnchor="end" height={60} /><YAxis tick={{ fontSize: 10, fill: 'rgba(26,26,26,0.3)' }} axisLine={false} tickLine={false} /><Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [formatCurrency(v), 'Revenue']} /><Bar dataKey="revenue" fill="#D4AF37" radius={[3, 3, 0, 0]} /></BarChart></ResponsiveContainer></div></div>
        <div className="bg-white border border-[#1a1a1a]/5 p-6"><h3 className="text-sm font-light text-[#1a1a1a] mb-6">Service Popularity</h3><div className="h-[250px]"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={svcPie} cx="50%" cy="50%" outerRadius={90} paddingAngle={2} dataKey="value">{svcPie.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}</Pie><Tooltip contentStyle={tooltipStyle} /></PieChart></ResponsiveContainer></div></div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════
   SETTINGS VIEW
   ═══════════════════════════════════════════════ */
const SettingsViewComp: React.FC = () => {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { (async () => { const { data } = await supabase.from('site_settings').select('*'); const m: any = {}; (data || []).forEach((s: any) => { m[s.key] = s.value; }); setSettings(m); setLoading(false); })(); }, []);

  const update = (k: string, v: string) => { setSettings(p => ({ ...p, [k]: v })); setSaved(false); };
  const save = async () => { setSaving(true); for (const [k, v] of Object.entries(settings)) { await supabase.from('site_settings').upsert({ key: k, value: v, updated_at: new Date().toISOString() }, { onConflict: 'key' }); } setSaving(false); setSaved(true); setTimeout(() => setSaved(false), 3000); };

  if (loading) return <div className="flex items-center justify-center h-[60vh]"><Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end"><div><h1 className="text-3xl font-extralight text-[#1a1a1a] tracking-tight">Settings</h1><p className="text-[#1a1a1a]/40 text-sm font-light mt-1">Configure your business</p></div><button onClick={save} disabled={saving} className="flex items-center gap-2 bg-[#D4AF37] text-[#0a0a0a] px-8 py-3 text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-[#c9a432] transition-all disabled:opacity-50">{saving ? <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Saving...</> : saved ? <><Check className="w-3.5 h-3.5" /> Saved</> : <><Save className="w-3.5 h-3.5" /> Save</>}</button></div>
      <div className="bg-white border border-[#1a1a1a]/5 divide-y divide-[#1a1a1a]/[0.03]">
        <div className="p-6"><h3 className="text-sm font-light text-[#1a1a1a]">Business Information</h3></div>
        {[{ k: 'business_name', l: 'Business Name', icon: Building2 }, { k: 'business_phone', l: 'Phone', icon: Phone }, { k: 'business_email', l: 'Email', icon: Mail }, { k: 'business_hours', l: 'Hours', icon: Clock }].map(f => (
          <div key={f.k} className="p-6 flex flex-col md:flex-row md:items-center gap-4">
            <div className="md:w-1/3 flex items-center gap-3"><div className="w-9 h-9 bg-[#1a1a1a]/[0.03] flex items-center justify-center"><f.icon className="w-4 h-4 text-[#1a1a1a]/30" /></div><p className="text-sm text-[#1a1a1a] font-light">{f.l}</p></div>
            <input value={settings[f.k] || ''} onChange={e => update(f.k, e.target.value)} className="md:w-2/3 bg-[#FAF7F2] border border-[#1a1a1a]/5 px-4 py-3 text-sm font-light focus:outline-none focus:border-[#D4AF37]/30" />
          </div>
        ))}
      </div>
      <div className="bg-white border border-[#1a1a1a]/5 divide-y divide-[#1a1a1a]/[0.03]">
        <div className="p-6"><h3 className="text-sm font-light text-[#1a1a1a]">Booking Configuration</h3></div>
        <div className="p-6 flex items-center justify-between"><div className="flex items-center gap-3"><Shield className="w-4 h-4 text-[#1a1a1a]/30" /><div><p className="text-sm text-[#1a1a1a] font-light">Accept Bookings</p></div></div><button onClick={() => update('booking_enabled', settings.booking_enabled === 'true' ? 'false' : 'true')} className={`relative w-12 h-6 rounded-full transition-colors ${settings.booking_enabled === 'true' ? 'bg-[#D4AF37]' : 'bg-[#1a1a1a]/10'}`}><div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform ${settings.booking_enabled === 'true' ? 'translate-x-6' : 'translate-x-0.5'}`} /></button></div>
        <div className="p-6 flex items-center justify-between"><div className="flex items-center gap-3"><CalendarCheck className="w-4 h-4 text-[#1a1a1a]/30" /><p className="text-sm text-[#1a1a1a] font-light">Max Daily Bookings</p></div><input type="number" value={settings.max_daily_bookings || '20'} onChange={e => update('max_daily_bookings', e.target.value)} className="w-24 bg-[#FAF7F2] border border-[#1a1a1a]/5 px-4 py-2 text-sm font-light focus:outline-none focus:border-[#D4AF37]/30" /></div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════
   ADMIN LAYOUT
   ═══════════════════════════════════════════════ */
const AdminDashboard: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const [view, setView] = useState<AdminView>('dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => { const c = () => { const m = window.innerWidth < 1024; setIsMobile(m); if (m) setCollapsed(true); }; c(); window.addEventListener('resize', c); return () => window.removeEventListener('resize', c); }, []);

  const nav = (v: AdminView) => { setView(v); if (isMobile) setMobileOpen(false); };
  const navItems: { id: AdminView; label: string; icon: any }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'bookings', label: 'Bookings', icon: CalendarCheck },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const Sidebar = ({ mobile = false }: { mobile?: boolean }) => (
    <aside className={`fixed left-0 top-0 h-screen bg-[#0a0a0a] border-r border-white/[0.04] z-50 flex flex-col transition-all duration-500 ${mobile ? 'w-[260px]' : collapsed ? 'w-[72px]' : 'w-[260px]'}`}>
      <div className={`flex items-center h-[72px] border-b border-white/[0.04] px-5 ${!mobile && collapsed ? 'justify-center' : 'justify-between'}`}>
        <button onClick={onExit} className="flex items-center gap-3 group"><Leaf className="w-7 h-7 text-[#D4AF37] group-hover:rotate-12 transition-transform duration-500" />{(!collapsed || mobile) && <span className="text-lg font-light text-white/80 tracking-[0.25em] uppercase">Restore<span className="font-semibold text-[#D4AF37]">Rover</span></span>}</button>
        {(!collapsed || mobile) && <button onClick={() => mobile ? setMobileOpen(false) : setCollapsed(!collapsed)} className="text-white/20 hover:text-[#D4AF37]"><ChevronLeft className="w-4 h-4" /></button>}
      </div>
      {!mobile && collapsed && <button onClick={() => setCollapsed(false)} className="flex items-center justify-center py-4 text-white/20 hover:text-[#D4AF37]"><ChevronRight className="w-4 h-4" /></button>}
      {(!collapsed || mobile) && <div className="px-5 py-4"><div className="flex items-center gap-2.5 bg-[#D4AF37]/[0.06] border border-[#D4AF37]/10 px-4 py-2.5"><Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /><span className="text-[10px] text-[#D4AF37] font-semibold uppercase tracking-[0.2em]">Admin Panel</span></div></div>}
      <nav className="flex-1 px-3 py-2 space-y-1">{navItems.map(item => {
        const active = view === item.id; return (
          <button key={item.id} onClick={() => nav(item.id)} className={`w-full flex items-center gap-3 px-3 py-3 transition-all relative ${!mobile && collapsed ? 'justify-center' : ''} ${active ? 'bg-[#D4AF37]/[0.08] text-[#D4AF37]' : 'text-white/40 hover:text-white/70 hover:bg-white/[0.02]'}`} title={collapsed && !mobile ? item.label : undefined}>
            {active && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-6 bg-[#D4AF37]" />}
            <item.icon className={`w-[18px] h-[18px] flex-shrink-0 ${active ? 'text-[#D4AF37]' : ''}`} />
            {(!collapsed || mobile) && <span className={`text-[13px] tracking-wide ${active ? 'font-medium' : 'font-light'}`}>{item.label}</span>}
          </button>
        );
      })}</nav>
      <div className="border-t border-white/[0.04] p-3"><button onClick={onExit} className={`flex items-center gap-3 px-3 py-3 text-white/30 hover:text-[#D4AF37] transition-colors w-full ${!mobile && collapsed ? 'justify-center' : ''}`}><LogOut className="w-[18px] h-[18px]" />{(!collapsed || mobile) && <span className="text-[13px] font-light">Back to Website</span>}</button></div>
    </aside>
  );

  const titles: Record<AdminView, string> = { dashboard: 'Dashboard', bookings: 'Bookings', customers: 'Customers', analytics: 'Analytics', settings: 'Settings' };

  return (
    <div className="min-h-screen bg-[#FAF7F2] font-sans text-[#1a1a1a]">
      {isMobile && mobileOpen && <div className="fixed inset-0 bg-[#0a0a0a]/60 backdrop-blur-sm z-40" onClick={() => setMobileOpen(false)} />}
      <div className="hidden lg:block"><Sidebar /></div>
      <div className={`lg:hidden fixed z-50 transition-transform duration-500 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}><Sidebar mobile /></div>
      <div className={`transition-all duration-500 ${isMobile ? 'ml-0' : collapsed ? 'ml-[72px]' : 'ml-[260px]'}`}>
        <header className="h-[72px] bg-white border-b border-[#1a1a1a]/5 flex items-center justify-between px-8 sticky top-0 z-30">
          <div className="flex items-center gap-4"><button onClick={() => isMobile ? setMobileOpen(true) : setCollapsed(!collapsed)} className="lg:hidden text-[#1a1a1a]/40 hover:text-[#D4AF37]"><Menu className="w-5 h-5" /></button><h2 className="text-lg font-light text-[#1a1a1a]">{titles[view]}</h2></div>
          <div className="flex items-center gap-3"><button onClick={onExit} className="hidden md:flex items-center gap-1.5 text-[11px] text-[#1a1a1a]/40 hover:text-[#D4AF37] px-3 py-2 border border-[#1a1a1a]/5"><ExternalLink className="w-3.5 h-3.5" /> Visit Site</button><div className="w-8 h-8 bg-[#0a0a0a] flex items-center justify-center text-[#D4AF37] text-xs">A</div></div>
        </header>
        <main className="p-4 md:p-8">
          {view === 'dashboard' && <DashboardOverview onNav={nav} />}
          {view === 'bookings' && <BookingsView />}
          {view === 'customers' && <CustomersView />}
          {view === 'analytics' && <AnalyticsViewComp />}
          {view === 'settings' && <SettingsViewComp />}
        </main>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════
   MAIN APP LAYOUT
   ═══════════════════════════════════════════════ */
const AppLayout: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState(() => window.location.hash === '#admin' || window.location.hash.startsWith('#admin'));

  useEffect(() => {
    const check = () => setIsAdmin(window.location.hash === '#admin' || window.location.hash.startsWith('#admin'));
    window.addEventListener('hashchange', check);
    return () => window.removeEventListener('hashchange', check);
  }, []);

  if (isAdmin) {
    return <AdminDashboard onExit={() => { window.location.hash = ''; setIsAdmin(false); }} />;
  }

  // Client-facing spa - simple landing that links to admin
  return (
    <div className="min-h-screen bg-[#FAF7F2] font-sans text-[#1a1a1a]">
      <style>{`
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-2xl py-4">
        <div className="max-w-[1400px] mx-auto px-8 flex justify-between items-center">
          <div className="flex items-center gap-3"><Leaf className="w-7 h-7 text-[#D4AF37]" /><span className="text-2xl font-light text-white/90 tracking-[0.35em] uppercase">Restore<span className="font-semibold text-[#D4AF37]">Rover</span></span></div>
          <div className="flex items-center gap-6">
            <button onClick={() => { window.location.hash = 'admin'; setIsAdmin(true); }} className="text-[11px] font-medium uppercase tracking-[0.25em] text-white/60 hover:text-[#D4AF37] transition-all">Admin</button>
            <button className="bg-transparent border border-[#D4AF37]/40 text-[#D4AF37] px-8 py-2.5 text-[11px] font-semibold uppercase tracking-[0.25em] hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-all duration-500">Reserve</button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
        <div className="absolute inset-0"><img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000" alt="Spa" className="w-full h-full object-cover opacity-50" /></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a] z-[1]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D4AF37]/5 rounded-full blur-[200px] z-[1]" />
        <div className="relative z-10 text-center max-w-5xl mx-auto px-8">
          <div className="flex items-center justify-center gap-6 mb-12" style={{ animation: 'fadeInUp 1s 0.2s forwards', opacity: 0 }}>
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#D4AF37]/60" />
            <span className="text-[#D4AF37] text-[10px] font-semibold tracking-[0.5em] uppercase">Luxury Mobile Wellness</span>
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#D4AF37]/60" />
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-white/95 leading-[0.95] mb-8" style={{ animation: 'fadeInUp 1s 0.4s forwards', opacity: 0 }}>
            <span className="font-extralight tracking-wide">Beyond Relaxation.</span><br /><span className="italic font-light text-[#D4AF37]/80">Real Recovery.</span>
          </h1>
          <p className="text-white/40 text-lg md:text-xl max-w-2xl mx-auto mb-16 font-light leading-relaxed" style={{ animation: 'fadeInUp 1s 0.6s forwards', opacity: 0 }}>Premium Ayurvedic & Physiotherapy wellness, delivered to your doorstep by certified medical professionals.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-6" style={{ animation: 'fadeInUp 1s 0.8s forwards', opacity: 0 }}>
            <button className="group relative bg-[#D4AF37] text-[#0a0a0a] px-14 py-5 text-[11px] font-bold uppercase tracking-[0.3em] hover:shadow-[0_0_60px_rgba(212,175,55,0.3)] transition-all"><span className="flex items-center justify-center gap-3">Book Your Session <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span></button>
            <button onClick={() => { window.location.hash = 'admin'; setIsAdmin(true); }} className="text-white/50 border border-white/15 px-14 py-5 text-[11px] font-semibold uppercase tracking-[0.3em] hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition-all">Admin Dashboard</button>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#FAF7F2] to-transparent z-[2]" />
      </header>

      {/* Services */}
      <section className="py-32 max-w-[1400px] mx-auto px-8">
        <div className="text-center mb-20">
          <span className="text-[#D4AF37] text-[10px] font-semibold tracking-[0.5em] uppercase block mb-6">Our Offerings</span>
          <h2 className="text-4xl md:text-5xl font-light text-[#1a1a1a] mb-6 tracking-tight">Therapeutic <span className="italic text-[#8B9D83]">Rituals</span></h2>
          <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto mb-8" />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: 'Ayurvedic Abhyanga', price: '₹3,499', duration: '90 Min', img: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80&w=600', cat: 'Massage' },
            { title: 'Deep Tissue Release', price: '₹2,999', duration: '60 Min', img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=600', cat: 'Massage' },
            { title: 'Luxe Spa Manicure', price: '₹1,599', duration: '60 Min', img: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&q=80&w=600', cat: 'Beauty', isNew: true },
            { title: 'Organic Glow Facial', price: '₹2,999', duration: '75 Min', img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=600', cat: 'Facial', isNew: true },
            { title: 'Aromatherapy Bliss', price: '₹3,199', duration: '75 Min', img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=600', cat: 'Ayurveda' },
            { title: 'Sports Recovery', price: '₹2,899', duration: '60 Min', img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=600', cat: 'Massage' },
          ].map((s, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative overflow-hidden mb-6 aspect-[4/3]">
                <img src={s.img} alt={s.title} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 text-[10px] font-bold text-[#1a1a1a] tracking-wider">{s.price}</div>
                {s.isNew && <div className="absolute top-4 left-4 bg-[#D4AF37] px-3 py-1 text-[9px] font-bold text-[#0a0a0a] tracking-[0.2em] uppercase">New</div>}
              </div>
              <div className="flex items-center justify-between"><h3 className="text-lg font-light text-[#1a1a1a] group-hover:text-[#D4AF37] transition-colors tracking-wide">{s.title}</h3><ArrowRight className="w-4 h-4 text-[#1a1a1a]/20 group-hover:text-[#D4AF37] transition-all" /></div>
              <div className="flex items-center gap-4 mt-2"><span className="text-[10px] text-[#1a1a1a]/40 tracking-[0.2em] uppercase">{s.duration}</span><span className="w-1 h-1 bg-[#D4AF37]/40 rounded-full" /><span className="text-[10px] text-[#1a1a1a]/40 tracking-[0.2em] uppercase">{s.cat}</span></div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#1a1a1a] py-20">
        <div className="max-w-[1400px] mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[{ n: '15,000+', l: 'Sessions Delivered' }, { n: '98%', l: 'Client Satisfaction' }, { n: '50+', l: 'Certified Practitioners' }, { n: '12', l: 'Cities Served' }].map((s, i) => (
            <div key={i}><p className="text-3xl md:text-4xl font-extralight text-[#D4AF37] mb-2">{s.n}</p><p className="text-[10px] text-white/30 uppercase tracking-[0.3em]">{s.l}</p></div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a0a0a] text-white/40 py-24">
        <div className="max-w-[1400px] mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-16">
          <div><div className="flex items-center gap-3 mb-8"><Leaf className="w-6 h-6 text-[#D4AF37]" /><span className="text-xl font-light text-white/80 tracking-[0.3em] uppercase">Restore<span className="font-semibold text-[#D4AF37]">Rover</span></span></div><p className="text-sm font-light leading-[1.8]">Premium Ayurvedic & Physiotherapy wellness, delivered to your doorstep by certified medical professionals.</p></div>
          <div><h4 className="text-white/70 text-[10px] font-bold uppercase tracking-[0.3em] mb-8">Quick Links</h4><ul className="space-y-4">{['Services', 'Memberships', 'Our Team', 'Contact Us'].map(l => <li key={l}><button className="text-sm font-light hover:text-[#D4AF37] transition-colors">{l}</button></li>)}</ul></div>
          <div><h4 className="text-white/70 text-[10px] font-bold uppercase tracking-[0.3em] mb-8">Contact</h4><div className="space-y-4 text-sm font-light"><p>+91 98765 43210</p><p>hello@restorerover.com</p><p>Mon – Sun: 7AM – 10PM</p></div></div>
        </div>
        <div className="border-t border-white/[0.04] mt-16 pt-8 max-w-[1400px] mx-auto px-8"><p className="text-[11px] text-white/20 font-light">© {new Date().getFullYear()} RestoreRover LLC. All rights reserved.</p></div>
      </footer>
    </div>
  );
};

export default AppLayout;
