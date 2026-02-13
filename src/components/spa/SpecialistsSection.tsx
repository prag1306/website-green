import React from 'react';
import { Award } from 'lucide-react';
import { SPECIALISTS_DATA } from './data';
import { useScrollAnimation } from './useScrollAnimation';

interface SpecialistsSectionProps {
  onBookNow: () => void;
}

const SpecialistsSection: React.FC<SpecialistsSectionProps> = ({ onBookNow }) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="specialists" className="py-32 bg-[#FAF7F2] relative overflow-hidden">
      <div className="absolute -top-20 right-0 w-[400px] h-[400px] bg-[#D4AF37]/[0.03] rounded-full blur-3xl" />

      <div ref={ref} className="max-w-[1400px] mx-auto px-8">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-[#D4AF37] text-[10px] font-semibold tracking-[0.5em] uppercase block mb-6">
            Our Team
          </span>
          <h2 className="text-4xl md:text-5xl font-extralight text-[#1a1a1a] mb-6 tracking-tight">
            Master <span className="italic text-[#8B9D83]">Practitioners</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto mb-8" />
          <p className="text-[#1a1a1a]/40 max-w-xl mx-auto font-light leading-relaxed">
            We don't hire freelancers. We employ licensed medical professionals with verified credentials and years of clinical experience.
          </p>
        </div>

        {/* Specialists Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SPECIALISTS_DATA.map((s, i) => (
            <div
              key={i}
              className={`group cursor-pointer transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${200 + i * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden mb-6 aspect-[3/4]">
                <img
                  src={s.image}
                  alt={s.name}
                  className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-[#0a0a0a]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Hover content */}
                <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-white/60 text-sm font-light leading-relaxed mb-4">{s.bio}</p>
                  <div className="space-y-2">
                    {s.certs.map((c, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-[11px] text-[#D4AF37]/80">
                        <Award className="w-3.5 h-3.5" />
                        <span>{c}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); onBookNow(); }}
                    className="mt-6 text-[10px] font-bold uppercase tracking-[0.25em] text-[#D4AF37] border border-[#D4AF37]/30 px-6 py-2.5 hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-all duration-300"
                  >
                    Book with {s.name.split(' ')[0]}
                  </button>
                </div>
              </div>

              {/* Name */}
              <div className="space-y-1">
                <h3 className="text-lg font-light text-[#1a1a1a] tracking-wide group-hover:text-[#D4AF37] transition-colors duration-500">
                  {s.name}
                </h3>
                <p className="text-[10px] text-[#D4AF37]/70 uppercase tracking-[0.25em] font-semibold">{s.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialistsSection;
