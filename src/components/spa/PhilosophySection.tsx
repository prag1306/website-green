import React from 'react';
import { CheckCircle } from 'lucide-react';
import { PHILOSOPHY_DATA } from './data';
import { useScrollAnimation } from './useScrollAnimation';

const PhilosophySection: React.FC = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: storyRef, isVisible: storyVisible } = useScrollAnimation();
  const { ref: valuesRef, isVisible: valuesVisible } = useScrollAnimation();

  return (
    <section id="philosophy" className="bg-[#FAF7F2] relative overflow-hidden">
      {/* Organic shapes */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#8B9D83]/[0.04] rounded-l-[50%] translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-[#D4AF37]/[0.02] rounded-r-[50%] -translate-x-1/4" />

      {/* Founding Story */}
      <div ref={headerRef} className="py-32 relative z-10">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className={`max-w-3xl mx-auto text-center transition-all duration-1000 ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="text-[#D4AF37] text-[10px] font-semibold tracking-[0.5em] uppercase block mb-6">
              Our Story
            </span>
            <h2 className="text-4xl md:text-5xl font-extralight text-[#1a1a1a] mb-8 tracking-tight leading-tight">
              Born from a belief that <br />
              <span className="italic text-[#8B9D83]">healing deserves reverence</span>
            </h2>
            <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto mb-12" />
            <div className="space-y-6 text-[#1a1a1a]/50 text-lg font-light leading-[1.9]">
              <p>
                We started RestoreRover because we saw what was missing. While generalist platforms 
                connect you to service providers, they often lack the depth of true therapeutic care.
              </p>
              <p>
                We realized that genuine wellness isn't a commodity—it requires medical oversight, 
                authentic Ayurvedic traditions, and therapists who aren't just "gig workers" but 
                <strong className="text-[#1a1a1a]/70"> master practitioners</strong>. We built this to offer what others couldn't: 
                clinical precision wrapped in the luxury of a spa, right where you need it most.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Visual + Values */}
      <div ref={storyRef} className="pb-32 relative z-10">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className={`flex flex-col lg:flex-row items-stretch gap-0 transition-all duration-1000 ${storyVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            {/* Image */}
            <div className="w-full lg:w-1/2 relative group overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=1200"
                alt="Premium oils"
                className="w-full h-[500px] lg:h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-[2s]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-12">
                <p className="text-[#D4AF37] italic text-xl lg:text-2xl font-light leading-relaxed">
                  "The body heals when the mind is quiet."
                </p>
                <div className="w-8 h-[1px] bg-[#D4AF37]/40 mt-4" />
              </div>
            </div>

            {/* Values */}
            <div className="w-full lg:w-1/2 bg-[#1a1a1a] flex items-center">
              <div className="p-12 lg:p-20 space-y-10">
                <div>
                  <span className="text-[#D4AF37] text-[9px] font-bold tracking-[0.4em] uppercase block mb-4">
                    The Experience
                  </span>
                  <h3 className="text-3xl lg:text-4xl font-extralight text-white/90 tracking-tight leading-tight">
                    Serenity in <br />
                    <span className="italic text-[#8B9D83]/80">your space</span>
                  </h3>
                </div>

                <div className="space-y-8">
                  {PHILOSOPHY_DATA.map((p, i) => (
                    <div key={i} className="flex gap-5 group">
                      <div className="flex-shrink-0 mt-1">
                        <div className="w-8 h-8 border border-[#D4AF37]/20 flex items-center justify-center group-hover:bg-[#D4AF37]/10 transition-colors duration-500">
                          <CheckCircle className="w-4 h-4 text-[#D4AF37]/60" />
                        </div>
                      </div>
                      <div>
                        <h4 className="text-white/80 font-light text-lg mb-2 tracking-wide">{p.title}</h4>
                        <p className="text-white/30 text-sm font-light leading-[1.8]">{p.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div ref={valuesRef} className="bg-[#1a1a1a] border-t border-white/[0.04]">
        <div className={`max-w-[1400px] mx-auto px-8 py-20 transition-all duration-1000 ${valuesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { num: '15,000+', label: 'Sessions Delivered' },
              { num: '98%', label: 'Client Satisfaction' },
              { num: '50+', label: 'Certified Practitioners' },
              { num: '12', label: 'Cities Served' }
            ].map((stat, i) => (
              <div key={i} className="group">
                <p className="text-3xl md:text-4xl font-extralight text-[#D4AF37] mb-2 tracking-tight group-hover:scale-105 transition-transform duration-500">
                  {stat.num}
                </p>
                <p className="text-[10px] text-white/30 uppercase tracking-[0.3em] font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
