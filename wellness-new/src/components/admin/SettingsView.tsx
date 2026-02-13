import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import {
  Loader2, Save, Building2, Phone, Mail, Clock, Shield,
  CalendarCheck, AlertCircle, Check, Bell, Palette, Globe
} from 'lucide-react';

interface Setting {
  id: string;
  key: string;
  value: string;
}

const SettingsView: React.FC = () => {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'general' | 'booking' | 'notifications' | 'appearance'>('general');

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.from('site_settings').select('*');
      if (error) throw error;
      const map: Record<string, string> = {};
      (data || []).forEach((s: Setting) => { map[s.key] = s.value; });
      setSettings(map);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateSetting = (key: string, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const saveSettings = async () => {
    setSaving(true);
    try {
      for (const [key, value] of Object.entries(settings)) {
        const { error } = await supabase
          .from('site_settings')
          .upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: 'key' });
        if (error) throw error;
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: 'general' as const, label: 'General', icon: Building2 },
    { id: 'booking' as const, label: 'Booking', icon: CalendarCheck },
    { id: 'notifications' as const, label: 'Notifications', icon: Bell },
    { id: 'appearance' as const, label: 'Appearance', icon: Palette },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extralight text-[#1a1a1a] tracking-tight">Settings</h1>
          <p className="text-[#1a1a1a]/40 text-sm font-light mt-1">Configure your business preferences</p>
        </div>
        <button
          onClick={saveSettings}
          disabled={saving}
          className="flex items-center gap-2 bg-[#D4AF37] text-[#0a0a0a] px-8 py-3 text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-[#c9a432] transition-all duration-500 disabled:opacity-50"
        >
          {saving ? (
            <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Saving...</>
          ) : saved ? (
            <><Check className="w-3.5 h-3.5" /> Saved</>
          ) : (
            <><Save className="w-3.5 h-3.5" /> Save Changes</>
          )}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-white border border-[#1a1a1a]/5 p-1">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.15em] transition-all flex-1 justify-center ${
              activeTab === tab.id
                ? 'bg-[#1a1a1a] text-white'
                : 'text-[#1a1a1a]/40 hover:text-[#1a1a1a]/60'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* General Settings */}
      {activeTab === 'general' && (
        <div className="bg-white border border-[#1a1a1a]/5 divide-y divide-[#1a1a1a]/[0.03]">
          <div className="p-6">
            <h3 className="text-sm font-light text-[#1a1a1a] mb-1">Business Information</h3>
            <p className="text-[10px] text-[#1a1a1a]/30 uppercase tracking-[0.2em]">Core business details</p>
          </div>
          {[
            { key: 'business_name', label: 'Business Name', icon: Building2, type: 'text', placeholder: 'RestoreRover' },
            { key: 'business_phone', label: 'Phone Number', icon: Phone, type: 'tel', placeholder: '+91 98765 43210' },
            { key: 'business_email', label: 'Email Address', icon: Mail, type: 'email', placeholder: 'hello@restorerover.com' },
            { key: 'business_hours', label: 'Business Hours', icon: Clock, type: 'text', placeholder: '7AM - 10PM Daily' },
          ].map(field => (
            <div key={field.key} className="p-6 flex flex-col md:flex-row md:items-center gap-4">
              <div className="md:w-1/3 flex items-center gap-3">
                <div className="w-9 h-9 bg-[#1a1a1a]/[0.03] flex items-center justify-center flex-shrink-0">
                  <field.icon className="w-4 h-4 text-[#1a1a1a]/30" />
                </div>
                <div>
                  <p className="text-sm text-[#1a1a1a] font-light">{field.label}</p>
                </div>
              </div>
              <div className="md:w-2/3">
                <input
                  type={field.type}
                  value={settings[field.key] || ''}
                  onChange={(e) => updateSetting(field.key, e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full bg-[#FAF7F2] border border-[#1a1a1a]/5 px-4 py-3 text-sm font-light focus:outline-none focus:border-[#D4AF37]/30 transition-colors"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Booking Settings */}
      {activeTab === 'booking' && (
        <div className="bg-white border border-[#1a1a1a]/5 divide-y divide-[#1a1a1a]/[0.03]">
          <div className="p-6">
            <h3 className="text-sm font-light text-[#1a1a1a] mb-1">Booking Configuration</h3>
            <p className="text-[10px] text-[#1a1a1a]/30 uppercase tracking-[0.2em]">Control booking behavior</p>
          </div>
          <div className="p-6 flex flex-col md:flex-row md:items-center gap-4">
            <div className="md:w-1/3 flex items-center gap-3">
              <div className="w-9 h-9 bg-[#1a1a1a]/[0.03] flex items-center justify-center flex-shrink-0">
                <Shield className="w-4 h-4 text-[#1a1a1a]/30" />
              </div>
              <div>
                <p className="text-sm text-[#1a1a1a] font-light">Accept Bookings</p>
                <p className="text-[10px] text-[#1a1a1a]/30">Enable or disable new bookings</p>
              </div>
            </div>
            <div className="md:w-2/3">
              <button
                onClick={() => updateSetting('booking_enabled', settings.booking_enabled === 'true' ? 'false' : 'true')}
                className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
                  settings.booking_enabled === 'true' ? 'bg-[#D4AF37]' : 'bg-[#1a1a1a]/10'
                }`}
              >
                <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-300 ${
                  settings.booking_enabled === 'true' ? 'translate-x-6' : 'translate-x-0.5'
                }`} />
              </button>
            </div>
          </div>
          <div className="p-6 flex flex-col md:flex-row md:items-center gap-4">
            <div className="md:w-1/3 flex items-center gap-3">
              <div className="w-9 h-9 bg-[#1a1a1a]/[0.03] flex items-center justify-center flex-shrink-0">
                <CalendarCheck className="w-4 h-4 text-[#1a1a1a]/30" />
              </div>
              <div>
                <p className="text-sm text-[#1a1a1a] font-light">Max Daily Bookings</p>
                <p className="text-[10px] text-[#1a1a1a]/30">Limit daily appointments</p>
              </div>
            </div>
            <div className="md:w-2/3">
              <input
                type="number"
                value={settings.max_daily_bookings || '20'}
                onChange={(e) => updateSetting('max_daily_bookings', e.target.value)}
                className="w-32 bg-[#FAF7F2] border border-[#1a1a1a]/5 px-4 py-3 text-sm font-light focus:outline-none focus:border-[#D4AF37]/30 transition-colors"
              />
            </div>
          </div>
          <div className="p-6 flex flex-col md:flex-row md:items-center gap-4">
            <div className="md:w-1/3 flex items-center gap-3">
              <div className="w-9 h-9 bg-[#1a1a1a]/[0.03] flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-4 h-4 text-[#1a1a1a]/30" />
              </div>
              <div>
                <p className="text-sm text-[#1a1a1a] font-light">Cancellation Window</p>
                <p className="text-[10px] text-[#1a1a1a]/30">Hours before appointment</p>
              </div>
            </div>
            <div className="md:w-2/3 flex items-center gap-2">
              <input
                type="number"
                value={settings.cancellation_window_hours || '24'}
                onChange={(e) => updateSetting('cancellation_window_hours', e.target.value)}
                className="w-32 bg-[#FAF7F2] border border-[#1a1a1a]/5 px-4 py-3 text-sm font-light focus:outline-none focus:border-[#D4AF37]/30 transition-colors"
              />
              <span className="text-sm text-[#1a1a1a]/30 font-light">hours</span>
            </div>
          </div>
        </div>
      )}

      {/* Notifications Settings */}
      {activeTab === 'notifications' && (
        <div className="bg-white border border-[#1a1a1a]/5 divide-y divide-[#1a1a1a]/[0.03]">
          <div className="p-6">
            <h3 className="text-sm font-light text-[#1a1a1a] mb-1">Notification Preferences</h3>
            <p className="text-[10px] text-[#1a1a1a]/30 uppercase tracking-[0.2em]">Manage alerts and notifications</p>
          </div>
          {[
            { label: 'New Booking Alerts', desc: 'Get notified for new bookings', key: 'notify_new_booking' },
            { label: 'Cancellation Alerts', desc: 'Get notified when bookings are cancelled', key: 'notify_cancellation' },
            { label: 'Daily Summary', desc: 'Receive daily booking summary', key: 'notify_daily_summary' },
            { label: 'Revenue Milestones', desc: 'Get notified for revenue milestones', key: 'notify_revenue' },
          ].map(item => (
            <div key={item.key} className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-[#1a1a1a]/[0.03] flex items-center justify-center flex-shrink-0">
                  <Bell className="w-4 h-4 text-[#1a1a1a]/30" />
                </div>
                <div>
                  <p className="text-sm text-[#1a1a1a] font-light">{item.label}</p>
                  <p className="text-[10px] text-[#1a1a1a]/30">{item.desc}</p>
                </div>
              </div>
              <button
                onClick={() => updateSetting(item.key, (settings[item.key] || 'true') === 'true' ? 'false' : 'true')}
                className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
                  (settings[item.key] || 'true') === 'true' ? 'bg-[#D4AF37]' : 'bg-[#1a1a1a]/10'
                }`}
              >
                <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-300 ${
                  (settings[item.key] || 'true') === 'true' ? 'translate-x-6' : 'translate-x-0.5'
                }`} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Appearance Settings */}
      {activeTab === 'appearance' && (
        <div className="bg-white border border-[#1a1a1a]/5 divide-y divide-[#1a1a1a]/[0.03]">
          <div className="p-6">
            <h3 className="text-sm font-light text-[#1a1a1a] mb-1">Appearance & Branding</h3>
            <p className="text-[10px] text-[#1a1a1a]/30 uppercase tracking-[0.2em]">Customize the look and feel</p>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-[9px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] mb-3">Brand Colors</p>
                <div className="flex gap-3">
                  {[
                    { name: 'Gold', color: '#D4AF37' },
                    { name: 'Sage', color: '#8B9D83' },
                    { name: 'Charcoal', color: '#0a0a0a' },
                    { name: 'Cream', color: '#FAF7F2' },
                  ].map(c => (
                    <div key={c.name} className="text-center">
                      <div className="w-12 h-12 border border-[#1a1a1a]/10 mb-1" style={{ background: c.color }} />
                      <p className="text-[9px] text-[#1a1a1a]/30">{c.name}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[9px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] mb-3">Typography</p>
                <div className="space-y-2">
                  <p className="text-lg font-serif text-[#1a1a1a]">Playfair Display</p>
                  <p className="text-lg font-sans text-[#1a1a1a]">Inter</p>
                </div>
              </div>
            </div>
          </div>
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#1a1a1a]/[0.03] flex items-center justify-center flex-shrink-0">
                <Globe className="w-4 h-4 text-[#1a1a1a]/30" />
              </div>
              <div>
                <p className="text-sm text-[#1a1a1a] font-light">Maintenance Mode</p>
                <p className="text-[10px] text-[#1a1a1a]/30">Show maintenance page to visitors</p>
              </div>
            </div>
            <button
              onClick={() => updateSetting('maintenance_mode', (settings.maintenance_mode || 'false') === 'true' ? 'false' : 'true')}
              className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
                settings.maintenance_mode === 'true' ? 'bg-red-500' : 'bg-[#1a1a1a]/10'
              }`}
            >
              <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-300 ${
                settings.maintenance_mode === 'true' ? 'translate-x-6' : 'translate-x-0.5'
              }`} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsView;
