import React from 'react';
import { Info, Activity, ArrowRight } from 'lucide-react';
import { DETAILED_SERVICES, ServiceType } from './data';
import { useScrollAnimation } from './useScrollAnimation';

interface RitualsSectionProps {
  onOpenDetail: (service: ServiceType) => void;
}

const RitualItem: React.FC<{ service: ServiceType; index: number; onOpenDetail: (s: ServiceType) => void }> = ({ service, index, onOpenDetail }) => {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-0 items-stretch transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
      }`}
    >
      {/* Image */}
      <div className="w-full lg:w-1/2 relative group overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-[500px] lg:h-[600px] object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[2s]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#081912]/40 via-transparent to-transparent" />
        
        {/* Floating price */}
        <div className={`absolute bottom-8 ${isEven ? 'right-8' : 'left-8'} bg-white/10 backdrop-blur-xl border border-white/20 px-6 py-3`}>
          <span className="text-white text-xs tracking-[0.2em] uppercase font-light">{service.duration}</span>
          <span className="mx-4 text-white/30">|</span>
          <span className="text-[#D4AF37] font-semibold tracking-wider">{service.price}</span>
        </div>
      </div>

      {/* Content */}
      <div className="w-full lg:w-1/2 bg-[#0F2B22] flex items-center">
        <div className="p-12 lg:p-20 space-y-8 max-w-xl">
          <div>
            <span className="text-[#D4AF37] text-[9px] font-bold tracking-[0.4em] uppercase block mb-4">
              {service.category || 'Ritual'} {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="text-3xl lg:text-4xl font-light text-[#E6F0EA] tracking-tight leading-tight">
              {service.title}
            </h3>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-[#E6F0EA] font-semibold text-[10px] uppercase tracking-[0.3em] mb-3 flex items-center gap-2">
                <Info className="w-3.5 h-3.5 text-[#D4AF37]" /> The Experience
              </h4>
              <p className="text-[#E6F0EA]/50 text-sm leading-[1.8] font-light">{service.description}</p>
            </div>

            <div>
              <h4 className="text-[#E6F0EA] font-semibold text-[10px] uppercase tracking-[0.3em] mb-3 flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-[#D4AF37]" /> The Method
              </h4>
              <p className="text-[#E6F0EA]/50 text-sm leading-[1.8] font-light">{service.howItWorks}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {service.benefits.map((b, i) => (
              <span key={i} className="text-[10px] text-[#E6F0EA]/40 border border-[#E6F0EA]/10 px-4 py-1.5 tracking-wider uppercase">
                {b}
              </span>
            ))}
          </div>

          <button
            onClick={() => onOpenDetail(service)}
            className="group/btn inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#E6F0EA] hover:text-[#D4AF37] transition-colors duration-500"
          >
            View Full Details
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform duration-500" />
          </button>
        </div>
      </div>
    </div>
  );
};

const RitualsSection: React.FC<RitualsSectionProps> = ({ onOpenDetail }) => {
  const { ref, isVisible } = useScrollAnimation();
  // Show first 5 services in editorial layout
  const featuredServices = DETAILED_SERVICES.slice(0, 5);

  return (
    <section id="rituals" className="bg-[#0F2B22]">
      {/* Section Header */}
      <div ref={ref} className={`py-32 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <span className="text-[#D4AF37] text-[10px] font-semibold tracking-[0.5em] uppercase block mb-6">
          The Art of Healing
        </span>
        <h2 className="text-4xl md:text-6xl font-extralight text-[#E6F0EA] mb-6 tracking-tight">
          Each ritual, <span className="italic text-[#7CDEAB]">a ceremony</span>
        </h2>
        <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto mb-8" />
        <p className="text-[#E6F0EA]/40 max-w-xl mx-auto font-light">
          Discover the philosophy and technique behind every treatment we offer.
        </p>
      </div>

      {/* Editorial Layout */}
      <div className="space-y-0">
        {featuredServices.map((service, i) => (
          <RitualItem key={service.id} service={service} index={i} onOpenDetail={onOpenDetail} />
        ))}
      </div>
    </section>
  );
};

export default RitualsSection;
