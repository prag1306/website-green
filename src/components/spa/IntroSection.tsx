import React from 'react';
import { Leaf, Award, Clock, Heart } from 'lucide-react';
import { useScrollAnimation } from './useScrollAnimation';

const IntroSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-32 bg-[#0F2B22] relative overflow-hidden">
      {/* Subtle texture */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, #1a1a1a 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />

      <div ref={ref} className="max-w-[1000px] mx-auto px-8 text-center relative z-10">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <p className="text-2xl md:text-3xl font-extralight text-[#E6F0EA]/70 leading-[1.8] mb-16">
            We believe wellness is not a luxury—it's a <span className="text-[#D4AF37] italic">birthright</span>. 
            Our certified practitioners bring clinical-grade Ayurvedic and physiotherapy treatments 
            to the sanctuary of your home.
          </p>
        </div>

        <div className={`grid grid-cols-2 md:grid-cols-4 gap-12 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {[
            { icon: Leaf, label: 'Organic Oils', sub: 'Cold-pressed, Kerala' },
            { icon: Award, label: 'Certified', sub: 'Medical professionals' },
            { icon: Clock, label: 'At Your Time', sub: '7AM – 10PM daily' },
            { icon: Heart, label: 'Personalized', sub: 'Dosha-based care' }
          ].map((item, i) => (
            <div key={i} className="group text-center">
              <div className="w-14 h-14 mx-auto mb-4 border border-[#E6F0EA]/5 flex items-center justify-center group-hover:border-[#D4AF37]/30 group-hover:bg-[#D4AF37]/5 transition-all duration-500">
                <item.icon className="w-5 h-5 text-[#D4AF37]/60 group-hover:text-[#D4AF37] transition-colors" />
              </div>
              <p className="text-sm font-light text-[#E6F0EA]/70 mb-1">{item.label}</p>
              <p className="text-[10px] text-[#E6F0EA]/30 tracking-wider uppercase">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
