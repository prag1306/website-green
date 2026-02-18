import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useScrollAnimation } from './useScrollAnimation';

interface FeaturedRitualProps {
  onBookNow: () => void;
}

const FeaturedRitual: React.FC<FeaturedRitualProps> = ({ onBookNow }) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="relative bg-[#081912] overflow-hidden">
      <div ref={ref} className="flex flex-col lg:flex-row min-h-[600px]">
        {/* Image */}
        <div className="w-full lg:w-1/2 relative">
          <img
            src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80&w=1200"
            alt="Signature ritual"
            className="w-full h-[400px] lg:h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#081912] hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081912] to-transparent lg:hidden" />
        </div>

        {/* Content */}
        <div className="w-full lg:w-1/2 flex items-center relative">
          <div className="absolute inset-0 bg-[#D4AF37]/[0.02]" />
          <div className={`p-12 lg:p-20 relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <span className="text-[#D4AF37] text-[9px] font-bold tracking-[0.5em] uppercase block mb-6">
              Signature Experience
            </span>
            <h2 className="text-3xl lg:text-5xl font-extralight text-white/90 mb-6 tracking-tight leading-tight">
              The Abhyanga <br />
              <span className="italic text-[#D4AF37]/60">Restoration</span>
            </h2>
            <p className="text-white/30 text-sm font-light leading-[1.9] mb-8 max-w-md">
              Our signature 90-minute Ayurvedic full-body massage uses warm, Dosha-specific medicated oils 
              to dislodge toxins, stimulate lymphatic drainage, and induce a state of profound relaxation. 
              This is not just a massage—it's a reset.
            </p>
            <div className="flex items-center gap-8 mb-10">
              <div>
                <p className="text-[#D4AF37] text-2xl font-extralight">₹3,499</p>
                <p className="text-white/20 text-[10px] tracking-[0.2em] uppercase">Per Session</p>
              </div>
              <div className="w-[1px] h-12 bg-white/[0.06]" />
              <div>
                <p className="text-white/60 text-2xl font-extralight">90</p>
                <p className="text-white/20 text-[10px] tracking-[0.2em] uppercase">Minutes</p>
              </div>
            </div>
            <button
              onClick={onBookNow}
              className="group inline-flex items-center gap-3 bg-[#D4AF37] text-[#081912] px-10 py-4 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-[#c9a432] transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,175,55,0.2)]"
            >
              Book This Ritual
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedRitual;
