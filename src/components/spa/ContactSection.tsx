import React, { useState } from 'react';
import { ArrowRight, Phone, Check } from 'lucide-react';
import { useScrollAnimation } from './useScrollAnimation';

interface ContactSectionProps {
  onBookNow: () => void;
  onCallConcierge: () => void;
}

const ContactSection: React.FC<ContactSectionProps> = ({ onBookNow, onCallConcierge }) => {
  const { ref, isVisible } = useScrollAnimation();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setSubscribed(true);
      setTimeout(() => { setSubscribed(false); setEmail(''); }, 4000);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden">
      {/* CTA Band */}
      <div className="relative py-32 bg-[#0F2B22]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=2000"
            alt="Spa ambiance"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F2B22] via-[#0F2B22]/90 to-[#0F2B22]" />

        <div ref={ref} className="max-w-[1400px] mx-auto px-8 relative z-10">
          <div className={`max-w-3xl mx-auto text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="text-[#D4AF37] text-[10px] font-semibold tracking-[0.5em] uppercase block mb-6">
              Begin Your Journey
            </span>
            <h2 className="text-4xl md:text-6xl font-extralight text-[#E6F0EA] mb-8 tracking-tight leading-tight">
              Ready to <span className="italic text-[#7CDEAB]">exhale?</span>
            </h2>
            <p className="text-[#E6F0EA]/40 text-lg font-light mb-12 max-w-xl mx-auto leading-relaxed">
              Your sanctuary awaits. Book a session and let us bring the healing to you.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-5">
              <button
                onClick={onBookNow}
                className="group bg-[#0B231C] text-white px-12 py-5 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-[#D4AF37] hover:text-[#081912] transition-all duration-500 flex items-center justify-center gap-3"
              >
                Book Your Session
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={onCallConcierge}
                className="group border border-[#E6F0EA]/15 text-[#E6F0EA]/60 px-12 py-5 text-[11px] font-semibold uppercase tracking-[0.25em] hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition-all duration-500 flex items-center justify-center gap-3"
              >
                <Phone className="w-4 h-4" />
                Call Concierge
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="bg-[#0B231C] py-20 border-t border-white/[0.04]">
        <div className="max-w-[600px] mx-auto px-8 text-center">
          <h3 className="text-xl font-light text-white/80 mb-3 tracking-wide">Stay in the sanctuary</h3>
          <p className="text-white/30 text-sm font-light mb-8">Receive exclusive offers, wellness tips, and early access to new rituals.</p>
          
          <form onSubmit={handleSubscribe} className="flex gap-0">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 bg-white/[0.04] border border-white/[0.08] border-r-0 px-6 py-4 text-sm text-white/70 placeholder-white/20 focus:outline-none focus:border-[#D4AF37]/30 transition-colors"
            />
            <button
              type="submit"
              className="bg-[#D4AF37] text-[#081912] px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[#c9a432] transition-colors flex items-center gap-2"
            >
              {subscribed ? (
                <>
                  <Check className="w-4 h-4" /> Subscribed
                </>
              ) : (
                'Subscribe'
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
