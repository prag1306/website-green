import React from 'react';
import { CheckCircle, Crown, ArrowRight } from 'lucide-react';
import { MEMBERSHIP_PLANS } from './data';
import { useScrollAnimation } from './useScrollAnimation';

interface MembershipsSectionProps {
  onSelectPlan: (plan: any) => void;
}

const MembershipsSection: React.FC<MembershipsSectionProps> = ({ onSelectPlan }) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="memberships" className="py-32 bg-[#081912] relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[#D4AF37]/[0.02] rounded-full blur-[200px]" />
      
      {/* Decorative grid lines */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: 'linear-gradient(rgba(212,175,55,1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,1) 1px, transparent 1px)',
        backgroundSize: '100px 100px'
      }} />

      <div ref={ref} className="max-w-[1400px] mx-auto px-8 relative z-10">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-[#D4AF37] text-[10px] font-semibold tracking-[0.5em] uppercase block mb-6">
            Membership
          </span>
          <h2 className="text-4xl md:text-5xl font-extralight text-white/90 mb-6 tracking-tight">
            Wellness <span className="italic text-[#D4AF37]/70">Subscriptions</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto mb-8" />
          <p className="text-white/30 max-w-xl mx-auto font-light leading-relaxed">
            Consistency is the key to true restoration. Choose a plan that honors your commitment to self-care.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MEMBERSHIP_PLANS.map((plan, i) => (
            <div
              key={i}
              className={`relative group transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'} ${
                plan.popular 
                  ? 'bg-gradient-to-b from-[#D4AF37]/10 to-transparent border border-[#D4AF37]/30' 
                  : 'bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12]'
              } p-8 transition-all duration-500 hover:-translate-y-2`}
              style={{ transitionDelay: `${200 + i * 100}ms` }}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#D4AF37] text-[#081912] text-[9px] font-bold px-5 py-1.5 tracking-[0.2em] uppercase flex items-center gap-1.5">
                  <Crown className="w-3 h-3" /> Best Value
                </div>
              )}

              <div className="text-center mb-8 pt-4">
                <h3 className="text-lg font-light text-white/90 mb-4 tracking-wide">{plan.title}</h3>
                <div className="mb-2">
                  <span className="text-3xl font-extralight text-[#D4AF37]">{plan.price}</span>
                  <span className="text-white/20 text-xs ml-1">{plan.period}</span>
                </div>
                <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-medium">{plan.frequency}</p>
              </div>

              <p className="text-white/30 text-sm font-light leading-relaxed mb-8 text-center">
                {plan.description}
              </p>

              <div className="w-full h-[1px] bg-white/[0.06] mb-8" />

              <ul className="space-y-4 mb-10">
                {plan.features.map((f, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-white/50 font-light">
                    <CheckCircle className="w-4 h-4 text-[#D4AF37]/60 flex-shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => onSelectPlan({ ...plan, type: 'subscription' })}
                className={`w-full py-4 text-[10px] font-bold uppercase tracking-[0.25em] transition-all duration-500 group/btn flex items-center justify-center gap-2 ${
                  plan.popular
                    ? 'bg-[#D4AF37] text-[#081912] hover:bg-[#c9a432] hover:shadow-[0_0_40px_rgba(212,175,55,0.2)]'
                    : 'border border-white/10 text-white/60 hover:text-[#D4AF37] hover:border-[#D4AF37]/30'
                }`}
              >
                Choose Plan
                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MembershipsSection;
