import React, { useState, useEffect } from 'react';
import { X, Check, AlertCircle, ChevronDown, ChevronUp, ArrowRight, Loader2 } from 'lucide-react';
import { DETAILED_SERVICES, MEMBERSHIP_PLANS, ServiceType } from './data';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService: any;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, initialService }) => {
  const { user } = useAuth();
  const [step, setStep] = useState<number | string>(1);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [viewingServiceId, setViewingServiceId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', gender: 'No Preference' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (initialService) {
        if (initialService.type === 'subscription') {
          setSelectedPlan(initialService);
          setSelectedService(null);
          setStep('sub_select');
        } else {
          setSelectedService(initialService);
          setSelectedPlan(null);
          setStep(2);
        }
      } else {
        setSelectedPlan(null);
        setSelectedService(null);
        setStep(1);
      }
      setFormData({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        gender: 'No Preference'
      });
      setErrors({});
      setViewingServiceId(null);
      setSubmitError('');
    }
  }, [isOpen, initialService]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.email?.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = "Invalid email";
    if (!formData.phone?.match(/^\+?[0-9]{10,15}$/)) errs.phone = "Invalid phone (10+ digits)";
    if (!formData.name?.trim()) errs.name = "Name required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const { error } = await supabase.from('bookings').insert({
        customer_name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        selected_service: selectedService?.title || 'Not specified',
        service_price: selectedService?.price || '',
        subscription_plan: selectedPlan?.title || null,
        preferred_gender: formData.gender,
        status: 'pending'
      });

      if (error) throw error;
      setStep(3);
    } catch (err: any) {
      setSubmitError(err.message || 'Failed to submit booking. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getModalTitle = () => {
    if (step === 1) return "Select Ritual";
    if (step === 'sub_select') return "Choose First Ritual";
    if (step === 2) return "Your Details";
    return "Confirmed";
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#081912]/85 backdrop-blur-xl" onClick={onClose} />
      <div className="relative bg-[#0F2B22] w-full max-w-md overflow-hidden h-[85vh] flex flex-col" style={{ animation: 'fadeInUp 0.5s ease-out' }}>
        {/* Header */}
        <div className="bg-[#081912] p-8 flex justify-between items-start flex-shrink-0">
          <div className="flex-1 pr-8">
            <span className="text-[#D4AF37] text-[9px] font-bold tracking-[0.4em] uppercase block mb-3">
              Request Appointment
            </span>
            <h3 className="text-2xl font-light text-white/90 tracking-tight font-serif">{getModalTitle()}</h3>
          </div>
          <button onClick={onClose} className="text-white/30 hover:text-[#D4AF37] transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8 overflow-y-auto flex-grow" style={{ scrollbarWidth: 'thin' }}>
          {/* STEP 1: Service Selection */}
          {step === 1 && (
            <div className="space-y-3">
              {DETAILED_SERVICES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => { setSelectedService(s); setStep(2); }}
                  className="w-full flex justify-between items-center p-5 border border-[#E6F0EA]/5 hover:border-[#D4AF37]/30 hover:bg-[#D4AF37]/[0.02] transition-all group text-left"
                >
                  <div>
                    <span className="text-sm font-light text-[#E6F0EA] group-hover:text-[#D4AF37] block transition-colors flex items-center gap-2">
                      {s.title}
                      {s.isNew && <span className="bg-[#D4AF37] text-[#081912] text-[8px] font-bold px-2 py-0.5 tracking-wider uppercase">New</span>}
                    </span>
                    <span className="text-[10px] text-[#E6F0EA]/30 tracking-[0.15em] uppercase">{s.duration}</span>
                  </div>
                  <span className="text-sm text-[#E6F0EA]/50 group-hover:text-[#D4AF37] font-light transition-colors">{s.price}</span>
                </button>
              ))}

              <div className="pt-6 border-t border-[#E6F0EA]/5">
                <p className="text-[10px] text-[#D4AF37] uppercase tracking-[0.3em] font-semibold text-center mb-4">Subscriptions</p>
                {MEMBERSHIP_PLANS.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => { setSelectedPlan(s); setStep('sub_select'); }}
                    className="w-full flex justify-between items-center p-5 border border-[#D4AF37]/10 bg-[#D4AF37]/[0.02] hover:bg-[#D4AF37]/[0.05] transition-all group text-left mb-2"
                  >
                    <div>
                      <span className="text-sm font-light text-[#E6F0EA] block">{s.title}</span>
                      <span className="text-[10px] text-[#E6F0EA]/30 tracking-[0.15em] uppercase">{s.frequency}</span>
                    </div>
                    <span className="text-sm text-[#D4AF37] font-semibold">{s.price}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP SUB_SELECT */}
          {step === 'sub_select' && (
            <div className="space-y-3">
              <div className="bg-[#0B231C]/[0.03] p-5 border-l-2 border-[#D4AF37] mb-6">
                <p className="text-[9px] text-[#E6F0EA]/40 uppercase tracking-[0.2em] mb-1">Your Plan</p>
                <div className="flex justify-between items-center">
                  <p className="text-lg font-light text-[#E6F0EA] font-serif">{selectedPlan?.title}</p>
                  <p className="text-[#D4AF37] font-semibold">{selectedPlan?.price}</p>
                </div>
              </div>
              <p className="text-sm text-[#E6F0EA]/40 font-light mb-4">Select your first included session:</p>

              {DETAILED_SERVICES.map((s) => {
                const isExpanded = viewingServiceId === s.id;
                return (
                  <div key={s.id} className={`border transition-all ${isExpanded ? 'border-[#D4AF37]/30 bg-[#14372C]' : 'border-[#E6F0EA]/5 hover:border-[#D4AF37]/20'}`}>
                    <button
                      onClick={() => setViewingServiceId(isExpanded ? null : s.id)}
                      className="w-full flex justify-between items-center p-5 text-left"
                    >
                      <div>
                        <span className={`text-sm font-light block ${isExpanded ? 'text-[#D4AF37]' : 'text-[#E6F0EA]'}`}>{s.title}</span>
                        <span className="text-[10px] text-[#E6F0EA]/30 tracking-[0.15em] uppercase">{s.duration}</span>
                      </div>
                      {isExpanded ? <ChevronUp className="w-4 h-4 text-[#D4AF37]" /> : <ChevronDown className="w-4 h-4 text-[#E6F0EA]/20" />}
                    </button>
                    {isExpanded && (
                      <div className="px-5 pb-5" style={{ animation: 'fadeInUp 0.3s ease-out' }}>
                        <p className="text-sm text-[#E6F0EA]/40 leading-relaxed border-t border-[#E6F0EA]/5 pt-3 mb-4 font-light">{s.description}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {s.benefits.slice(0, 3).map((b, i) => (
                            <span key={i} className="text-[9px] text-[#E6F0EA]/30 border border-[#E6F0EA]/5 px-3 py-1 tracking-wider uppercase">{b}</span>
                          ))}
                        </div>
                        <button
                          onClick={() => { setSelectedService(s); setStep(2); }}
                          className="w-full bg-[#0B231C] text-white py-3.5 text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-[#D4AF37] hover:text-[#081912] transition-all duration-300"
                        >
                          Select This Ritual
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
              <button onClick={() => { setSelectedPlan(null); setStep(1); }} className="w-full text-[#E6F0EA]/30 text-xs hover:text-[#E6F0EA] mt-4 transition-colors">
                Change Plan
              </button>
            </div>
          )}

          {/* STEP 2: Details */}
          {step === 2 && (
            <div className="space-y-8">
              <div className="bg-[#0B231C]/[0.03] p-5 border-l-2 border-[#D4AF37]">
                <p className="text-[9px] text-[#E6F0EA]/40 uppercase tracking-[0.2em] mb-1">Booking Summary</p>
                {selectedPlan ? (
                  <>
                    <div className="flex justify-between items-center mb-1">
                      <p className="text-lg font-light text-[#E6F0EA] font-serif">{selectedPlan.title}</p>
                      <p className="text-[#D4AF37] font-semibold">{selectedPlan.price}</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#E6F0EA]/40">
                      <span className="font-semibold text-[#D4AF37]">First Session:</span> {selectedService?.title}
                    </div>
                  </>
                ) : (
                  <div className="flex justify-between items-center">
                    <p className="text-lg font-light text-[#E6F0EA] font-serif">{selectedService?.title}</p>
                    <p className="text-[#D4AF37] font-semibold">{selectedService?.price}</p>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                {[
                  { k: 'name', l: 'Full Name', t: 'text' },
                  { k: 'email', l: 'Email Address', t: 'email' },
                  { k: 'phone', l: 'Phone Number', t: 'tel' }
                ].map((f) => (
                  <div key={f.k}>
                    <label className="text-[9px] text-[#E6F0EA]/40 uppercase tracking-[0.2em] block mb-2">{f.l}</label>
                    <input
                      type={f.t}
                      placeholder={f.l}
                      value={(formData as any)[f.k]}
                      onChange={(e) => { setFormData({ ...formData, [f.k]: e.target.value }); if (errors[f.k]) setErrors({ ...errors, [f.k]: '' }); }}
                      className={`w-full bg-transparent border-b py-3 focus:outline-none text-sm font-light placeholder-[#E6F0EA]/20 ${errors[f.k] ? 'border-red-400' : 'border-[#E6F0EA]/10 focus:border-[#D4AF37]'
                        } transition-colors`}
                    />
                    {errors[f.k] && (
                      <p className="text-red-400 text-xs mt-2 flex items-center gap-1 font-light">
                        <AlertCircle className="w-3 h-3" />{errors[f.k]}
                      </p>
                    )}
                  </div>
                ))}
                <div>
                  <p className="text-[9px] text-[#E6F0EA]/40 uppercase tracking-[0.2em] mb-3">Preferred Therapist Gender</p>
                  <div className="flex gap-6">
                    {['Female', 'Male', 'No Preference'].map(opt => (
                      <label key={opt} className="flex gap-2 cursor-pointer items-center">
                        <input
                          type="radio"
                          name="gender"
                          value={opt}
                          checked={formData.gender === opt}
                          onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                          className="accent-[#D4AF37]"
                        />
                        <span className="text-sm text-[#E6F0EA]/60 font-light">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {submitError && (
                <div className="bg-red-50 border border-red-200 p-4 text-red-600 text-sm font-light flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" /> {submitError}
                </div>
              )}

              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full group bg-[#0B231C] text-white py-5 text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-[#D4AF37] hover:text-[#081912] transition-all duration-500 flex items-center justify-center gap-2 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                  </>
                ) : (
                  <>
                    Confirm Request <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
              <button
                onClick={() => selectedPlan ? setStep('sub_select') : setStep(1)}
                className="w-full text-[#E6F0EA]/30 text-xs hover:text-[#E6F0EA] mt-2 transition-colors"
              >
                Go Back
              </button>
            </div>
          )}

          {/* STEP 3: Success */}
          {step === 3 && (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-8">
                <Check className="w-8 h-8 text-[#D4AF37]" />
              </div>
              <h4 className="text-2xl font-light text-[#E6F0EA] mb-4 tracking-tight font-serif">Request Received</h4>
              <p className="text-[#E6F0EA]/40 mb-10 font-light leading-relaxed">
                Thank you, <span className="text-[#E6F0EA]/70 font-medium">{formData.name}</span>. Your booking has been saved. Our concierge will contact you at <span className="text-[#E6F0EA]/70 font-medium">{formData.phone}</span> to finalize your appointment.
              </p>
              <button
                onClick={onClose}
                className="text-[#D4AF37] text-[11px] font-semibold uppercase tracking-[0.25em] border-b border-[#D4AF37]/30 pb-1 hover:border-[#D4AF37] transition-colors"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
