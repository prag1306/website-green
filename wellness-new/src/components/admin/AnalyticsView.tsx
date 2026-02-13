import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Loader2, TrendingUp, DollarSign, Users, CalendarCheck } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts';

const COLORS = ['#D4AF37', '#8B9D83', '#6B7280', '#3B82F6', '#EF4444', '#A855F7', '#F59E0B', '#10B981', '#EC4899'];

const AnalyticsView: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState<any[]>([]);
  const [revenue, setRevenue] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [bRes, rRes, cRes] = await Promise.all([
        supabase.from('bookings').select('*').order('created_at', { ascending: true }),
        supabase.from('revenue_logs').select('*').order('created_at', { ascending: true }),
        supabase.from('customers').select('*'),
      ]);
      setBookings(bRes.data || []);
      setRevenue(rRes.data || []);
      setCustomers(cRes.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Revenue by day
  const revenueByDay = revenue.reduce((acc: any, r) => {
    const day = new Date(r.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    acc[day] = (acc[day] || 0) + Number(r.amount);
    return acc;
  }, {});
  const revenueChartData = Object.entries(revenueByDay).map(([name, amount]) => ({ name, amount }));

  // Bookings by day
  const bookingsByDay = bookings.reduce((acc: any, b) => {
    const day = new Date(b.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    acc[day] = (acc[day] || 0) + 1;
    return acc;
  }, {});
  const bookingsChartData = Object.entries(bookingsByDay).map(([name, count]) => ({ name, count }));

  // Service distribution
  const serviceDistribution = bookings.reduce((acc: any, b) => {
    acc[b.selected_service] = (acc[b.selected_service] || 0) + 1;
    return acc;
  }, {});
  const servicePieData = Object.entries(serviceDistribution)
    .sort((a: any, b: any) => b[1] - a[1])
    .map(([name, value]) => ({ name, value }));

  // Revenue by service
  const revenueByService = revenue.reduce((acc: any, r) => {
    acc[r.service] = (acc[r.service] || 0) + Number(r.amount);
    return acc;
  }, {});
  const revenueServiceData = Object.entries(revenueByService)
    .sort((a: any, b: any) => b[1] - a[1])
    .map(([name, revenue]) => ({
      name: name.length > 16 ? name.slice(0, 16) + '...' : name,
      revenue
    }));

  // Customer tier distribution
  const tierDist = customers.reduce((acc: any, c) => {
    const spent = c.total_spent;
    if (spent >= 100000) acc['Platinum'] = (acc['Platinum'] || 0) + 1;
    else if (spent >= 50000) acc['Gold'] = (acc['Gold'] || 0) + 1;
    else if (spent >= 20000) acc['Silver'] = (acc['Silver'] || 0) + 1;
    else acc['Bronze'] = (acc['Bronze'] || 0) + 1;
    return acc;
  }, {});
  const tierData = Object.entries(tierDist).map(([name, value]) => ({ name, value }));

  // Membership distribution
  const memberDist = customers.reduce((acc: any, c) => {
    const plan = c.membership_plan || 'No Plan';
    acc[plan] = (acc[plan] || 0) + 1;
    return acc;
  }, {});
  const memberData = Object.entries(memberDist).map(([name, value]) => ({ name, value }));

  const totalRevenue = revenue.reduce((sum, r) => sum + Number(r.amount), 0);
  const avgBookingValue = totalRevenue / (revenue.length || 1);
  const avgSessionsPerCustomer = customers.length > 0
    ? (customers.reduce((sum, c) => sum + c.total_sessions, 0) / customers.length).toFixed(1)
    : '0';

  const formatCurrency = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');

  const tooltipStyle = {
    background: '#0a0a0a',
    border: 'none',
    borderRadius: 0,
    color: '#fff',
    fontSize: 12,
    padding: '8px 16px',
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extralight text-[#1a1a1a] tracking-tight">Analytics</h1>
          <p className="text-[#1a1a1a]/40 text-sm font-light mt-1">Business performance insights</p>
        </div>
        <div className="flex gap-2">
          {(['7d', '30d', '90d'] as const).map(r => (
            <button
              key={r}
              onClick={() => setTimeRange(r)}
              className={`px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] transition-all border ${
                timeRange === r
                  ? 'bg-[#1a1a1a] text-white border-[#1a1a1a]'
                  : 'bg-white text-[#1a1a1a]/40 border-[#1a1a1a]/5 hover:border-[#1a1a1a]/15'
              }`}
            >
              {r === '7d' ? '7 Days' : r === '30d' ? '30 Days' : '90 Days'}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: formatCurrency(totalRevenue), icon: DollarSign, color: 'text-[#D4AF37]', bg: 'bg-[#D4AF37]/[0.06]' },
          { label: 'Avg Booking Value', value: formatCurrency(avgBookingValue), icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-500/[0.06]' },
          { label: 'Total Customers', value: customers.length.toString(), icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/[0.06]' },
          { label: 'Avg Sessions/Client', value: avgSessionsPerCustomer, icon: CalendarCheck, color: 'text-purple-500', bg: 'bg-purple-500/[0.06]' },
        ].map((s, i) => (
          <div key={i} className="bg-white border border-[#1a1a1a]/5 p-5">
            <div className={`w-9 h-9 ${s.bg} flex items-center justify-center mb-3`}>
              <s.icon className={`w-4 h-4 ${s.color}`} />
            </div>
            <p className="text-xl font-extralight text-[#1a1a1a]">{s.value}</p>
            <p className="text-[10px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Revenue Chart */}
      <div className="bg-white border border-[#1a1a1a]/5 p-6">
        <h3 className="text-sm font-light text-[#1a1a1a] mb-1">Revenue Trend</h3>
        <p className="text-[10px] text-[#1a1a1a]/30 uppercase tracking-[0.2em] mb-6">Daily revenue over time</p>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueChartData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#D4AF37" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(26,26,26,0.05)" />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'rgba(26,26,26,0.3)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: 'rgba(26,26,26,0.3)' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [formatCurrency(v), 'Revenue']} />
              <Area type="monotone" dataKey="amount" stroke="#D4AF37" strokeWidth={2} fill="url(#revGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Bookings Over Time */}
        <div className="bg-white border border-[#1a1a1a]/5 p-6">
          <h3 className="text-sm font-light text-[#1a1a1a] mb-1">Bookings Over Time</h3>
          <p className="text-[10px] text-[#1a1a1a]/30 uppercase tracking-[0.2em] mb-6">Daily booking count</p>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={bookingsChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(26,26,26,0.05)" />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'rgba(26,26,26,0.3)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: 'rgba(26,26,26,0.3)' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="count" stroke="#8B9D83" strokeWidth={2} dot={{ fill: '#8B9D83', r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue by Service */}
        <div className="bg-white border border-[#1a1a1a]/5 p-6">
          <h3 className="text-sm font-light text-[#1a1a1a] mb-1">Revenue by Service</h3>
          <p className="text-[10px] text-[#1a1a1a]/30 uppercase tracking-[0.2em] mb-6">Top performing services</p>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueServiceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(26,26,26,0.05)" />
                <XAxis dataKey="name" tick={{ fontSize: 9, fill: 'rgba(26,26,26,0.3)' }} axisLine={false} tickLine={false} angle={-20} textAnchor="end" height={60} />
                <YAxis tick={{ fontSize: 10, fill: 'rgba(26,26,26,0.3)' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [formatCurrency(v), 'Revenue']} />
                <Bar dataKey="revenue" fill="#D4AF37" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Service Popularity Pie */}
        <div className="bg-white border border-[#1a1a1a]/5 p-6">
          <h3 className="text-sm font-light text-[#1a1a1a] mb-1">Service Popularity</h3>
          <p className="text-[10px] text-[#1a1a1a]/30 uppercase tracking-[0.2em] mb-6">Booking distribution</p>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={servicePieData} cx="50%" cy="50%" outerRadius={90} paddingAngle={2} dataKey="value" label={({ name, percent }) => `${name.slice(0, 12)}... ${(percent * 100).toFixed(0)}%`}>
                  {servicePieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Customer Tiers & Membership */}
        <div className="bg-white border border-[#1a1a1a]/5 p-6">
          <h3 className="text-sm font-light text-[#1a1a1a] mb-1">Customer Segments</h3>
          <p className="text-[10px] text-[#1a1a1a]/30 uppercase tracking-[0.2em] mb-6">Tier & membership breakdown</p>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-[10px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] mb-3">By Tier</p>
              <div className="space-y-3">
                {tierData.map((t, i) => (
                  <div key={t.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i] }} />
                      <span className="text-sm text-[#1a1a1a]/60 font-light">{t.name}</span>
                    </div>
                    <span className="text-sm text-[#1a1a1a] font-light">{t.value as number}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] mb-3">By Plan</p>
              <div className="space-y-3">
                {memberData.map((m, i) => (
                  <div key={m.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[(i + 4) % COLORS.length] }} />
                      <span className="text-sm text-[#1a1a1a]/60 font-light">{m.name}</span>
                    </div>
                    <span className="text-sm text-[#1a1a1a] font-light">{m.value as number}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsView;
