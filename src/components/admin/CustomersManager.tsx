import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import {
  Search, Loader2, Users, Crown, ArrowUpDown, Mail, Phone,
  Calendar, DollarSign, X, TrendingUp
} from 'lucide-react';

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  total_sessions: number;
  total_spent: number;
  membership_plan: string | null;
  last_visit: string | null;
  created_at: string;
}

const CustomersManager: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<string>('total_spent');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [filterMembership, setFilterMembership] = useState('all');

  useEffect(() => {
    fetchCustomers();
  }, [sortField, sortDir]);

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('customers')
        .select('*')
        .order(sortField, { ascending: sortDir === 'asc' });
      if (error) throw error;
      setCustomers(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleSort = (field: string) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('desc'); }
  };

  const filtered = customers.filter(c => {
    const matchesSearch = !searchQuery || c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()) || (c.phone && c.phone.includes(searchQuery));
    const matchesMembership = filterMembership === 'all' ||
      (filterMembership === 'member' && c.membership_plan) ||
      (filterMembership === 'non-member' && !c.membership_plan);
    return matchesSearch && matchesMembership;
  });

  const totalRevenue = customers.reduce((sum, c) => sum + c.total_spent, 0);
  const totalSessions = customers.reduce((sum, c) => sum + c.total_sessions, 0);
  const memberCount = customers.filter(c => c.membership_plan).length;

  const formatCurrency = (n: number) => '₹' + n.toLocaleString('en-IN');
  const formatDate = (d: string | null) => {
    if (!d) return 'Never';
    const date = new Date(d);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  const getTier = (spent: number) => {
    if (spent >= 100000) return { label: 'Platinum', color: 'text-[#D4AF37] bg-[#D4AF37]/10 border-[#D4AF37]/20' };
    if (spent >= 50000) return { label: 'Gold', color: 'text-amber-600 bg-amber-50 border-amber-200/30' };
    if (spent >= 20000) return { label: 'Silver', color: 'text-gray-500 bg-gray-50 border-gray-200/30' };
    return { label: 'Bronze', color: 'text-orange-600 bg-orange-50 border-orange-200/30' };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extralight text-[#1a1a1a] tracking-tight">Customers</h1>
        <p className="text-[#1a1a1a]/40 text-sm font-light mt-1">Manage your client relationships</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Customers', value: customers.length.toString(), icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/[0.06]' },
          { label: 'Active Members', value: memberCount.toString(), icon: Crown, color: 'text-[#D4AF37]', bg: 'bg-[#D4AF37]/[0.06]' },
          { label: 'Total Revenue', value: formatCurrency(totalRevenue), icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-500/[0.06]' },
          { label: 'Total Sessions', value: totalSessions.toString(), icon: Calendar, color: 'text-purple-500', bg: 'bg-purple-500/[0.06]' },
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

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1a1a1a]/30" />
          <input
            type="text"
            placeholder="Search customers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-[#1a1a1a]/5 pl-12 pr-4 py-3.5 text-sm font-light focus:outline-none focus:border-[#D4AF37]/30 transition-colors"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'member', 'non-member'].map(f => (
            <button
              key={f}
              onClick={() => setFilterMembership(f)}
              className={`px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] transition-all border ${
                filterMembership === f
                  ? 'bg-[#1a1a1a] text-white border-[#1a1a1a]'
                  : 'bg-white text-[#1a1a1a]/40 border-[#1a1a1a]/5 hover:border-[#1a1a1a]/15'
              }`}
            >
              {f === 'all' ? 'All' : f === 'member' ? 'Members' : 'Non-Members'}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex items-center justify-center py-32">
          <Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin" />
        </div>
      ) : (
        <div className="bg-white border border-[#1a1a1a]/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#1a1a1a]/5">
                  {[
                    ['name', 'Customer'],
                    ['total_sessions', 'Sessions'],
                    ['total_spent', 'Total Spent'],
                    ['last_visit', 'Last Visit'],
                  ].map(([field, label]) => (
                    <th
                      key={field}
                      onClick={() => toggleSort(field)}
                      className="text-left px-6 py-4 text-[10px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] font-semibold cursor-pointer hover:text-[#D4AF37] transition-colors select-none"
                    >
                      <span className="flex items-center gap-1.5">
                        {label}
                        <ArrowUpDown className={`w-3 h-3 ${sortField === field ? 'text-[#D4AF37]' : 'opacity-30'}`} />
                      </span>
                    </th>
                  ))}
                  <th className="text-left px-6 py-4 text-[10px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] font-semibold">Tier</th>
                  <th className="text-left px-6 py-4 text-[10px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] font-semibold">Plan</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => {
                  const tier = getTier(c.total_spent);
                  return (
                    <tr
                      key={c.id}
                      onClick={() => setSelectedCustomer(c)}
                      className="border-b border-[#1a1a1a]/[0.03] hover:bg-[#FAF7F2]/50 transition-colors cursor-pointer"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-[#D4AF37]/[0.06] flex items-center justify-center text-[#D4AF37] text-sm font-light flex-shrink-0">
                            {c.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm text-[#1a1a1a] font-light">{c.name}</p>
                            <p className="text-[10px] text-[#1a1a1a]/30">{c.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <p className="text-sm text-[#1a1a1a] font-light">{c.total_sessions}</p>
                      </td>
                      <td className="px-6 py-5">
                        <p className="text-sm text-[#D4AF37] font-semibold">{formatCurrency(c.total_spent)}</p>
                      </td>
                      <td className="px-6 py-5">
                        <p className="text-sm text-[#1a1a1a]/50 font-light">{formatDate(c.last_visit)}</p>
                      </td>
                      <td className="px-6 py-5">
                        <span className={`px-3 py-1 text-[9px] font-bold uppercase tracking-[0.15em] border ${tier.color}`}>
                          {tier.label}
                        </span>
                      </td>
                      <td className="px-6 py-5">
                        {c.membership_plan ? (
                          <span className="text-[10px] bg-[#D4AF37]/10 text-[#D4AF37] px-3 py-1 font-semibold tracking-wider uppercase">
                            {c.membership_plan}
                          </span>
                        ) : (
                          <span className="text-[10px] text-[#1a1a1a]/20">No plan</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 border-t border-[#1a1a1a]/[0.03] text-[11px] text-[#1a1a1a]/30 font-light">
            Showing {filtered.length} of {customers.length} customers
          </div>
        </div>
      )}

      {/* Customer Detail Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#0a0a0a]/70 backdrop-blur-sm" onClick={() => setSelectedCustomer(null)} />
          <div className="relative bg-[#FAF7F2] w-full max-w-md overflow-hidden" style={{ animation: 'fadeInUp 0.3s ease-out' }}>
            <div className="bg-[#0a0a0a] p-6">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] text-xl font-light">
                    {selectedCustomer.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-xl font-light text-white/90">{selectedCustomer.name}</h3>
                    <span className={`inline-flex px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.15em] border mt-1 ${getTier(selectedCustomer.total_spent).color}`}>
                      {getTier(selectedCustomer.total_spent).label} Tier
                    </span>
                  </div>
                </div>
                <button onClick={() => setSelectedCustomer(null)} className="text-white/30 hover:text-[#D4AF37] transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white border border-[#1a1a1a]/5 p-4 text-center">
                  <p className="text-2xl font-extralight text-[#D4AF37]">{formatCurrency(selectedCustomer.total_spent)}</p>
                  <p className="text-[9px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] mt-1">Total Spent</p>
                </div>
                <div className="bg-white border border-[#1a1a1a]/5 p-4 text-center">
                  <p className="text-2xl font-extralight text-[#1a1a1a]">{selectedCustomer.total_sessions}</p>
                  <p className="text-[9px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] mt-1">Sessions</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-[#1a1a1a]/60 font-light">
                  <Mail className="w-4 h-4 text-[#1a1a1a]/20" />
                  <a href={`mailto:${selectedCustomer.email}`} className="hover:text-[#D4AF37] transition-colors">{selectedCustomer.email}</a>
                </div>
                {selectedCustomer.phone && (
                  <div className="flex items-center gap-3 text-sm text-[#1a1a1a]/60 font-light">
                    <Phone className="w-4 h-4 text-[#1a1a1a]/20" />
                    <a href={`tel:${selectedCustomer.phone}`} className="hover:text-[#D4AF37] transition-colors">{selectedCustomer.phone}</a>
                  </div>
                )}
                <div className="flex items-center gap-3 text-sm text-[#1a1a1a]/60 font-light">
                  <Calendar className="w-4 h-4 text-[#1a1a1a]/20" />
                  Last visit: {formatDate(selectedCustomer.last_visit)}
                </div>
              </div>
              {selectedCustomer.membership_plan && (
                <div className="bg-[#D4AF37]/5 border border-[#D4AF37]/10 p-4 flex items-center gap-3">
                  <Crown className="w-5 h-5 text-[#D4AF37]" />
                  <div>
                    <p className="text-sm text-[#1a1a1a] font-light">{selectedCustomer.membership_plan}</p>
                    <p className="text-[10px] text-[#1a1a1a]/30">Active Subscription</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomersManager;
