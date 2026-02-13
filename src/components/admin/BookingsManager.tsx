import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import {
  Search, ArrowUpDown, Loader2, Calendar, User, Mail, Phone,
  Clock, Eye, X, ChevronDown, ChevronUp, MessageSquare, Plus, Download
} from 'lucide-react';

interface Booking {
  id: string;
  customer_name: string;
  email: string;
  phone: string;
  selected_service: string;
  service_price: string | null;
  subscription_plan: string | null;
  preferred_gender: string;
  status: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

type SortField = 'created_at' | 'customer_name' | 'selected_service' | 'status';
type SortDir = 'asc' | 'desc';

const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
  confirmed: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
  completed: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
  cancelled: 'bg-red-500/10 text-red-500 border-red-500/20',
};

const BookingsManager: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('created_at');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [editingNotes, setEditingNotes] = useState(false);
  const [noteText, setNoteText] = useState('');

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    try {
      let query = supabase.from('bookings').select('*').order(sortField, { ascending: sortDir === 'asc' });
      if (statusFilter !== 'all') query = query.eq('status', statusFilter);
      const { data, error } = await query;
      if (error) throw error;
      setBookings(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [sortField, sortDir, statusFilter]);

  useEffect(() => { fetchBookings(); }, [fetchBookings]);

  const updateStatus = async (id: string, newStatus: string) => {
    setUpdatingId(id);
    try {
      const { error } = await supabase.from('bookings').update({ status: newStatus, updated_at: new Date().toISOString() }).eq('id', id);
      if (error) throw error;
      setBookings(prev => prev.map(b => b.id === id ? { ...b, status: newStatus } : b));
      if (selectedBooking?.id === id) setSelectedBooking(prev => prev ? { ...prev, status: newStatus } : null);
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  };

  const saveNotes = async () => {
    if (!selectedBooking) return;
    try {
      const { error } = await supabase.from('bookings').update({ notes: noteText, updated_at: new Date().toISOString() }).eq('id', selectedBooking.id);
      if (error) throw error;
      setBookings(prev => prev.map(b => b.id === selectedBooking.id ? { ...b, notes: noteText } : b));
      setSelectedBooking(prev => prev ? { ...prev, notes: noteText } : null);
      setEditingNotes(false);
    } catch (err) {
      console.error(err);
    }
  };

  const toggleSort = (field: SortField) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('desc'); }
  };

  const filteredBookings = bookings.filter(b => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return b.customer_name.toLowerCase().includes(q) || b.email.toLowerCase().includes(q) ||
           b.phone.includes(q) || b.selected_service.toLowerCase().includes(q);
  });

  const stats = {
    total: bookings.length,
    pending: bookings.filter(b => b.status === 'pending').length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    completed: bookings.filter(b => b.status === 'completed').length,
    cancelled: bookings.filter(b => b.status === 'cancelled').length,
  };

  const formatDate = (d: string) => {
    const date = new Date(d);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) +
      ' ' + date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  };

  const exportCSV = () => {
    const headers = ['Name', 'Email', 'Phone', 'Service', 'Price', 'Plan', 'Gender', 'Status', 'Date'];
    const rows = filteredBookings.map(b => [
      b.customer_name, b.email, b.phone, b.selected_service,
      b.service_price || '', b.subscription_plan || '', b.preferred_gender,
      b.status, formatDate(b.created_at)
    ]);
    const csv = [headers, ...rows].map(r => r.map(c => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bookings-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extralight text-[#1a1a1a] tracking-tight">Bookings</h1>
          <p className="text-[#1a1a1a]/40 text-sm font-light mt-1">Manage all appointment requests</p>
        </div>
        <button
          onClick={exportCSV}
          className="flex items-center gap-2 bg-[#1a1a1a] text-white px-6 py-3 text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-all duration-500"
        >
          <Download className="w-3.5 h-3.5" /> Export CSV
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { label: 'Total', value: stats.total, color: 'text-[#1a1a1a]', bg: 'bg-white', border: 'border-[#1a1a1a]/5' },
          { label: 'Pending', value: stats.pending, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200/30' },
          { label: 'Confirmed', value: stats.confirmed, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200/30' },
          { label: 'Completed', value: stats.completed, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200/30' },
          { label: 'Cancelled', value: stats.cancelled, color: 'text-red-500', bg: 'bg-red-50', border: 'border-red-200/30' },
        ].map(s => (
          <button
            key={s.label}
            onClick={() => setStatusFilter(s.label === 'Total' ? 'all' : s.label.toLowerCase())}
            className={`${s.bg} border ${s.border} p-5 text-left transition-all duration-300 hover:shadow-md ${
              (statusFilter === 'all' && s.label === 'Total') || statusFilter === s.label.toLowerCase()
                ? 'ring-2 ring-[#D4AF37]/30 shadow-md'
                : ''
            }`}
          >
            <p className="text-[10px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] mb-1">{s.label}</p>
            <p className={`text-2xl font-extralight ${s.color}`}>{s.value}</p>
          </button>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1a1a1a]/30" />
          <input
            type="text"
            placeholder="Search by name, email, phone, or service..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-[#1a1a1a]/5 pl-12 pr-4 py-3.5 text-sm font-light focus:outline-none focus:border-[#D4AF37]/30 transition-colors"
          />
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex items-center justify-center py-32">
          <Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin" />
        </div>
      ) : filteredBookings.length === 0 ? (
        <div className="text-center py-32 bg-white border border-[#1a1a1a]/5">
          <Calendar className="w-12 h-12 text-[#1a1a1a]/10 mx-auto mb-4" />
          <p className="text-[#1a1a1a]/30 font-light text-lg">No bookings found</p>
        </div>
      ) : (
        <div className="bg-white border border-[#1a1a1a]/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#1a1a1a]/5">
                  {([
                    ['created_at', 'Date'],
                    ['customer_name', 'Customer'],
                    ['selected_service', 'Service'],
                    ['status', 'Status'],
                  ] as [SortField, string][]).map(([field, label]) => (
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
                  <th className="text-left px-6 py-4 text-[10px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] font-semibold">Contact</th>
                  <th className="text-left px-6 py-4 text-[10px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBookings.map((b) => (
                  <tr key={b.id} className="border-b border-[#1a1a1a]/[0.03] hover:bg-[#FAF7F2]/50 transition-colors group">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2 text-sm text-[#1a1a1a]/60 font-light">
                        <Clock className="w-3.5 h-3.5 text-[#1a1a1a]/20" />
                        {formatDate(b.created_at)}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-[#D4AF37]/[0.06] flex items-center justify-center text-[#D4AF37] text-xs font-light flex-shrink-0">
                          {b.customer_name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm text-[#1a1a1a] font-light">{b.customer_name}</p>
                          <p className="text-[10px] text-[#1a1a1a]/30">{b.preferred_gender} therapist</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-sm text-[#1a1a1a] font-light">{b.selected_service}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        {b.service_price && <span className="text-[10px] text-[#D4AF37] font-semibold">{b.service_price}</span>}
                        {b.subscription_plan && (
                          <span className="text-[9px] bg-[#D4AF37]/10 text-[#D4AF37] px-2 py-0.5 tracking-wider uppercase font-semibold">
                            {b.subscription_plan}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`inline-flex px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] border ${STATUS_COLORS[b.status]}`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col gap-1">
                        <a href={`mailto:${b.email}`} className="flex items-center gap-1.5 text-[11px] text-[#1a1a1a]/40 hover:text-[#D4AF37] transition-colors">
                          <Mail className="w-3 h-3" /> {b.email}
                        </a>
                        <a href={`tel:${b.phone}`} className="flex items-center gap-1.5 text-[11px] text-[#1a1a1a]/40 hover:text-[#D4AF37] transition-colors">
                          <Phone className="w-3 h-3" /> {b.phone}
                        </a>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        {updatingId === b.id ? (
                          <Loader2 className="w-4 h-4 text-[#D4AF37] animate-spin" />
                        ) : (
                          <select
                            value={b.status}
                            onChange={(e) => updateStatus(b.id, e.target.value)}
                            className="bg-transparent border border-[#1a1a1a]/10 text-[11px] text-[#1a1a1a]/60 px-3 py-2 focus:outline-none focus:border-[#D4AF37]/30 cursor-pointer font-light"
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        )}
                        <button
                          onClick={() => { setSelectedBooking(b); setNoteText(b.notes || ''); setEditingNotes(false); }}
                          className="w-8 h-8 flex items-center justify-center text-[#1a1a1a]/20 hover:text-[#D4AF37] hover:bg-[#D4AF37]/5 transition-all opacity-0 group-hover:opacity-100"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 border-t border-[#1a1a1a]/[0.03] text-[11px] text-[#1a1a1a]/30 font-light">
            Showing {filteredBookings.length} of {bookings.length} bookings
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#0a0a0a]/70 backdrop-blur-sm" onClick={() => setSelectedBooking(null)} />
          <div className="relative bg-[#FAF7F2] w-full max-w-lg overflow-hidden" style={{ animation: 'fadeInUp 0.3s ease-out' }}>
            <div className="bg-[#0a0a0a] p-6 flex justify-between items-start">
              <div>
                <span className="text-[#D4AF37] text-[9px] font-bold tracking-[0.4em] uppercase block mb-2">Booking Detail</span>
                <h3 className="text-xl font-light text-white/90 tracking-tight">{selectedBooking.customer_name}</h3>
              </div>
              <button onClick={() => setSelectedBooking(null)} className="text-white/30 hover:text-[#D4AF37] transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Service', value: selectedBooking.selected_service },
                  { label: 'Price', value: selectedBooking.service_price || 'N/A' },
                  { label: 'Status', value: selectedBooking.status },
                  { label: 'Gender Pref', value: selectedBooking.preferred_gender },
                  { label: 'Email', value: selectedBooking.email },
                  { label: 'Phone', value: selectedBooking.phone },
                ].map(f => (
                  <div key={f.label}>
                    <p className="text-[9px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] mb-1">{f.label}</p>
                    <p className="text-sm text-[#1a1a1a] font-light">{f.value}</p>
                  </div>
                ))}
              </div>
              {selectedBooking.subscription_plan && (
                <div className="bg-[#D4AF37]/5 border border-[#D4AF37]/10 p-4">
                  <p className="text-[9px] text-[#D4AF37] uppercase tracking-[0.2em] mb-1">Subscription Plan</p>
                  <p className="text-sm text-[#1a1a1a] font-light">{selectedBooking.subscription_plan}</p>
                </div>
              )}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[9px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] flex items-center gap-1.5">
                    <MessageSquare className="w-3 h-3" /> Notes
                  </p>
                  <button
                    onClick={() => { setEditingNotes(!editingNotes); }}
                    className="text-[10px] text-[#D4AF37] font-semibold uppercase tracking-[0.2em]"
                  >
                    {editingNotes ? 'Cancel' : 'Edit'}
                  </button>
                </div>
                {editingNotes ? (
                  <div className="space-y-2">
                    <textarea
                      value={noteText}
                      onChange={(e) => setNoteText(e.target.value)}
                      className="w-full bg-white border border-[#1a1a1a]/10 p-3 text-sm font-light focus:outline-none focus:border-[#D4AF37]/30 resize-none h-24"
                      placeholder="Add notes about this booking..."
                    />
                    <button
                      onClick={saveNotes}
                      className="bg-[#D4AF37] text-[#0a0a0a] px-6 py-2 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[#c9a432] transition-colors"
                    >
                      Save Notes
                    </button>
                  </div>
                ) : (
                  <p className="text-sm text-[#1a1a1a]/50 font-light bg-white border border-[#1a1a1a]/5 p-3 min-h-[60px]">
                    {selectedBooking.notes || 'No notes yet.'}
                  </p>
                )}
              </div>
              <div className="flex gap-2">
                {['pending', 'confirmed', 'completed', 'cancelled'].map(s => (
                  <button
                    key={s}
                    onClick={() => updateStatus(selectedBooking.id, s)}
                    disabled={selectedBooking.status === s}
                    className={`flex-1 py-2.5 text-[9px] font-bold uppercase tracking-[0.15em] border transition-all ${
                      selectedBooking.status === s
                        ? 'bg-[#1a1a1a] text-white border-[#1a1a1a]'
                        : 'border-[#1a1a1a]/10 text-[#1a1a1a]/40 hover:border-[#D4AF37]/30 hover:text-[#D4AF37]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingsManager;
