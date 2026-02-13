import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useParallax } from './useScrollAnimation';

interface HeroProps {
  onBookNow: () => void;
  scrollTo: (id: string) => void;
}

const HeroSection: React.FC<HeroProps> = ({ onBookNow, scrollTo }) => {
  const scrollY = useParallax();

  return (
    <header className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 z-0"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      >
        <img
          src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000"
          alt="Spa ambiance"
          className="w-full h-[120%] object-cover opacity-50 scale-110"
        />
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a] z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/60 via-transparent to-[#0a0a0a]/60 z-[1]" />
      
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D4AF37]/5 rounded-full blur-[200px] z-[1]" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-8">
        {/* Decorative line */}
        <div className="flex items-center justify-center gap-6 mb-12 opacity-0 animate-[fadeInUp_1s_0.2s_forwards]">
          <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#D4AF37]/60" />
          <span className="text-[#D4AF37] text-[10px] font-semibold tracking-[0.5em] uppercase">
            Luxury Mobile Wellness
          </span>
          <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#D4AF37]/60" />
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl text-white/95 leading-[0.95] mb-8 opacity-0 animate-[fadeInUp_1s_0.4s_forwards]">
          <span className="font-extralight tracking-wide">Silence the noise.</span>
          <br />
          <span className="italic font-light text-[#D4AF37]/80 tracking-normal">Heal at home.</span>
        </h1>

        <p className="text-white/40 text-lg md:text-xl max-w-2xl mx-auto mb-16 font-light leading-relaxed opacity-0 animate-[fadeInUp_1s_0.6s_forwards]">
          Premium Ayurvedic & Physiotherapy wellness, delivered to your doorstep 
          by certified medical professionals.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6 opacity-0 animate-[fadeInUp_1s_0.8s_forwards]">
          <button
            onClick={onBookNow}
            className="group relative bg-[#D4AF37] text-[#0a0a0a] px-14 py-5 text-[11px] font-bold uppercase tracking-[0.3em] overflow-hidden transition-all duration-500 hover:shadow-[0_0_60px_rgba(212,175,55,0.3)]"
          >
            <span className="relative z-10 flex items-center justify-center gap-3">
              Book Your Session
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </button>
          <button
            onClick={() => scrollTo('services')}
            className="text-white/50 border border-white/15 px-14 py-5 text-[11px] font-semibold uppercase tracking-[0.3em] hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition-all duration-500"
          >
            Explore Rituals
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div 
        onClick={() => scrollTo('services')} 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 cursor-pointer z-10 group"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="text-white/20 text-[9px] tracking-[0.4em] uppercase group-hover:text-[#D4AF37]/50 transition-colors">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#FAF7F2] to-transparent z-[2]" />
    </header>
  );
};

export default HeroSection;
