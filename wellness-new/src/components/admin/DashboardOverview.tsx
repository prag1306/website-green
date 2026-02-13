import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import {
  CalendarCheck, Users, TrendingUp, DollarSign, Clock, ArrowUpRight,
  ArrowDownRight, Loader2, Eye, ChevronRight
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';

interface Booking {
  id: string;
  customer_name: string;
  email: string;
  phone: string;
  selected_service: string;
  service_price: string;
  status: string;
  created_at: string;
}

interface DashboardOverviewProps {
  onNavigate: (view: string) => void;
}

const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  confirmed: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  completed: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  cancelled: 'bg-red-500/10 text-red-400 border-red-500/20',
};

const PIE_COLORS = ['#D4AF37', '#8B9D83', '#6B7280', '#EF4444'];

const DashboardOverview: React.FC<DashboardOverviewProps> = ({ onNavigate }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [customerCount, setCustomerCount] = useState(0);
  const [revenueData, setRevenueData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [bookingsRes, customersRes, revenueRes] = await Promise.all([
        supabase.from('bookings').select('*').order('created_at', { ascending: false }),
        supabase.from('customers').select('id'),
        supabase.from('revenue_logs').select('*').order('created_at', { ascending: true }),
      ]);
      setBookings(bookingsRes.data || []);
      setCustomerCount(customersRes.data?.length || 0);
      setRevenueData(revenueRes.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const totalRevenue = revenueData.reduce((sum, r) => sum + Number(r.amount), 0);
  const pendingCount = bookings.filter(b => b.status === 'pending').length;
  const completedCount = bookings.filter(b => b.status === 'completed').length;
  const confirmedCount = bookings.filter(b => b.status === 'confirmed').length;
  const cancelledCount = bookings.filter(b => b.status === 'cancelled').length;

  // Chart data - group revenue by day
  const revenueByDay = revenueData.reduce((acc: any, r) => {
    const day = new Date(r.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    acc[day] = (acc[day] || 0) + Number(r.amount);
    return acc;
  }, {});
  const chartData = Object.entries(revenueByDay).map(([name, revenue]) => ({ name, revenue }));

  // Service popularity
  const serviceCount = bookings.reduce((acc: any, b) => {
    acc[b.selected_service] = (acc[b.selected_service] || 0) + 1;
    return acc;
  }, {});
  const serviceData = Object.entries(serviceCount)
    .sort((a: any, b: any) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count]) => ({ name: name.length > 18 ? name.slice(0, 18) + '...' : name, count }));

  const pieData = [
    { name: 'Completed', value: completedCount },
    { name: 'Confirmed', value: confirmedCount },
    { name: 'Pending', value: pendingCount },
    { name: 'Cancelled', value: cancelledCount },
  ].filter(d => d.value > 0);

  const formatCurrency = (n: number) => '₹' + n.toLocaleString('en-IN');

  const formatDate = (d: string) => {
    const date = new Date(d);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin mx-auto mb-4" />
          <p className="text-[#1a1a1a]/30 text-sm font-light">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extralight text-[#1a1a1a] tracking-tight">
          Welcome back
        </h1>
        <p className="text-[#1a1a1a]/40 text-sm font-light mt-1">
          Here's what's happening with RestoreRover today.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          {
            label: 'Total Revenue',
            value: formatCurrency(totalRevenue),
            icon: DollarSign,
            change: '+12.5%',
            up: true,
            color: 'text-[#D4AF37]',
            bg: 'bg-[#D4AF37]/[0.06]',
            borderColor: 'border-[#D4AF37]/10'
          },
          {
            label: 'Total Bookings',
            value: bookings.length.toString(),
            icon: CalendarCheck,
            change: '+8.2%',
            up: true,
            color: 'text-blue-500',
            bg: 'bg-blue-500/[0.06]',
            borderColor: 'border-blue-500/10'
          },
          {
            label: 'Active Customers',
            value: customerCount.toString(),
            icon: Users,
            change: '+5.1%',
            up: true,
            color: 'text-emerald-500',
            bg: 'bg-emerald-500/[0.06]',
            borderColor: 'border-emerald-500/10'
          },
          {
            label: 'Pending Requests',
            value: pendingCount.toString(),
            icon: Clock,
            change: pendingCount > 3 ? '+2' : '-1',
            up: pendingCount > 3,
            color: 'text-amber-500',
            bg: 'bg-amber-500/[0.06]',
            borderColor: 'border-amber-500/10'
          },
        ].map((stat, i) => (
          <div
            key={i}
            className={`bg-white border ${stat.borderColor} p-6 group hover:shadow-lg hover:shadow-[#1a1a1a]/[0.02] transition-all duration-500`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 ${stat.bg} flex items-center justify-center`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className={`flex items-center gap-1 text-[11px] font-medium ${stat.up ? 'text-emerald-500' : 'text-red-400'}`}>
                {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </div>
            </div>
            <p className="text-2xl font-extralight text-[#1a1a1a] tracking-tight">{stat.value}</p>
            <p className="text-[10px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white border border-[#1a1a1a]/5 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-light text-[#1a1a1a]">Revenue Overview</h3>
              <p className="text-[10px] text-[#1a1a1a]/30 uppercase tracking-[0.2em] mt-1">Last 30 days</p>
            </div>
            <button
              onClick={() => onNavigate('analytics')}
              className="text-[10px] text-[#D4AF37] font-semibold uppercase tracking-[0.2em] hover:text-[#c9a432] transition-colors flex items-center gap-1"
            >
              View All <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#D4AF37" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(26,26,26,0.05)" />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'rgba(26,26,26,0.3)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: 'rgba(26,26,26,0.3)' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: '#0a0a0a',
                    border: 'none',
                    borderRadius: 0,
                    color: '#fff',
                    fontSize: 12,
                    padding: '8px 16px',
                  }}
                  formatter={(value: any) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#D4AF37" strokeWidth={2} fill="url(#revenueGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Pie */}
        <div className="bg-white border border-[#1a1a1a]/5 p-6">
          <h3 className="text-sm font-light text-[#1a1a1a] mb-1">Booking Status</h3>
          <p className="text-[10px] text-[#1a1a1a]/30 uppercase tracking-[0.2em] mb-6">Distribution</p>
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: '#0a0a0a',
                    border: 'none',
                    borderRadius: 0,
                    color: '#fff',
                    fontSize: 12,
                    padding: '8px 16px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {pieData.map((d, i) => (
              <div key={d.name} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ background: PIE_COLORS[i] }} />
                <span className="text-[10px] text-[#1a1a1a]/40">{d.name}: {d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Recent Bookings */}
        <div className="lg:col-span-2 bg-white border border-[#1a1a1a]/5">
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#1a1a1a]/[0.03]">
            <div>
              <h3 className="text-sm font-light text-[#1a1a1a]">Recent Bookings</h3>
              <p className="text-[10px] text-[#1a1a1a]/30 uppercase tracking-[0.2em] mt-1">Latest requests</p>
            </div>
            <button
              onClick={() => onNavigate('bookings')}
              className="text-[10px] text-[#D4AF37] font-semibold uppercase tracking-[0.2em] hover:text-[#c9a432] transition-colors flex items-center gap-1"
            >
              View All <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="divide-y divide-[#1a1a1a]/[0.03]">
            {bookings.slice(0, 6).map((b) => (
              <div key={b.id} className="px-6 py-4 flex items-center justify-between hover:bg-[#FAF7F2]/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-9 h-9 bg-[#D4AF37]/[0.06] flex items-center justify-center text-[#D4AF37] text-sm font-light">
                    {b.customer_name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm text-[#1a1a1a] font-light">{b.customer_name}</p>
                    <p className="text-[10px] text-[#1a1a1a]/30">{b.selected_service}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.15em] border ${STATUS_COLORS[b.status]}`}>
                    {b.status}
                  </span>
                  <span className="text-[11px] text-[#1a1a1a]/30 font-light w-16 text-right">{formatDate(b.created_at)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Popular Services */}
        <div className="bg-white border border-[#1a1a1a]/5 p-6">
          <h3 className="text-sm font-light text-[#1a1a1a] mb-1">Popular Services</h3>
          <p className="text-[10px] text-[#1a1a1a]/30 uppercase tracking-[0.2em] mb-6">By bookings</p>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={serviceData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(26,26,26,0.05)" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 10, fill: 'rgba(26,26,26,0.3)' }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: 'rgba(26,26,26,0.4)' }} axisLine={false} tickLine={false} width={120} />
                <Tooltip
                  contentStyle={{
                    background: '#0a0a0a',
                    border: 'none',
                    borderRadius: 0,
                    color: '#fff',
                    fontSize: 12,
                    padding: '8px 16px',
                  }}
                />
                <Bar dataKey="count" fill="#D4AF37" radius={[0, 2, 2, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
