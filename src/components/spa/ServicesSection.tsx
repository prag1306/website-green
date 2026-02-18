import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DETAILED_SERVICES, ServiceType } from './data';
import { useScrollAnimation } from './useScrollAnimation';

interface ServicesSectionProps {
  onOpenDetail: (service: ServiceType) => void;
}

const categories = ['All', 'Massage', 'Ayurveda', 'Beauty', 'Facial', 'Wellness'];

const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenDetail }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const { ref, isVisible } = useScrollAnimation();

  const filteredServices = activeCategory === 'All' 
    ? DETAILED_SERVICES 
    : DETAILED_SERVICES.filter(s => s.category === activeCategory);

  return (
    <section id="services" className="py-32 bg-[#0F2B22] relative overflow-hidden">
      {/* Subtle organic shape */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#D4AF37]/[0.03] rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-[#7CDEAB]/[0.05] rounded-full blur-3xl" />

      <div ref={ref} className="max-w-[1400px] mx-auto px-8">
        {/* Section Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-[#D4AF37] text-[10px] font-semibold tracking-[0.5em] uppercase block mb-6">
            Our Offerings
          </span>
          <h2 className="text-4xl md:text-5xl font-light text-[#E6F0EA] mb-6 tracking-tight">
            Therapeutic <span className="italic text-[#7CDEAB]">Rituals</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto mb-8" />
          <p className="text-[#E6F0EA]/50 max-w-xl mx-auto font-light leading-relaxed">
            Each treatment is a carefully orchestrated ceremony, blending ancient wisdom with modern clinical precision.
          </p>
        </div>

        {/* Category Filters */}
        <div className={`flex flex-wrap justify-center gap-3 mb-16 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.25em] transition-all duration-500 ${
                activeCategory === cat
                  ? 'bg-[#0B231C] text-white'
                  : 'bg-transparent text-[#E6F0EA]/40 hover:text-[#E6F0EA]/70 border border-[#E6F0EA]/10 hover:border-[#E6F0EA]/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((s, i) => (
            <div
              key={s.id}
              onClick={() => onOpenDetail(s)}
              className={`group cursor-pointer transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${300 + i * 100}ms` }}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden mb-6 aspect-[4/3]">
                <img
                  src={s.image}
                  alt={s.title}
                  className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081912]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Price badge */}
                <div className="absolute top-4 right-4 bg-[#081912]/80 backdrop-blur-sm px-4 py-1.5 text-[10px] font-bold text-[#E6F0EA] tracking-wider">
                  {s.price}
                </div>

                {/* New badge */}
                {s.isNew && (
                  <div className="absolute top-4 left-4 bg-[#D4AF37] px-3 py-1 text-[9px] font-bold text-[#081912] tracking-[0.2em] uppercase">
                    New
                  </div>
                )}

                {/* Hover overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-white/80 text-xs font-light leading-relaxed">{s.shortDesc}</span>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-light text-[#E6F0EA] group-hover:text-[#D4AF37] transition-colors duration-500 tracking-wide">
                    {s.title}
                  </h3>
                  <ArrowRight className="w-4 h-4 text-[#E6F0EA]/20 group-hover:text-[#D4AF37] group-hover:translate-x-1 transition-all duration-500" />
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[10px] text-[#E6F0EA]/40 tracking-[0.2em] uppercase font-medium">{s.duration}</span>
                  <span className="w-1 h-1 bg-[#D4AF37]/40 rounded-full" />
                  <span className="text-[10px] text-[#E6F0EA]/40 tracking-[0.2em] uppercase font-medium">{s.category}</span>
                </div>
                <div className="w-0 group-hover:w-full h-[1px] bg-[#D4AF37]/30 transition-all duration-700" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
