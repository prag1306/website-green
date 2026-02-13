import React, { useState, useEffect, useCallback } from 'react';
import { ArrowRight, Star, User } from 'lucide-react';
import { REVIEWS_DATA } from './data';
import { useScrollAnimation } from './useScrollAnimation';

const ReviewsSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const reviewsPerPage = 3;
  const totalPages = Math.ceil(REVIEWS_DATA.length / reviewsPerPage);

  const nextPage = useCallback(() => {
    setActiveIndex(prev => (prev + 1) % totalPages);
  }, [totalPages]);

  const prevPage = useCallback(() => {
    setActiveIndex(prev => (prev - 1 + totalPages) % totalPages);
  }, [totalPages]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextPage, 6000);
    return () => clearInterval(timer);
  }, [isPaused, nextPage]);

  const currentReviews = REVIEWS_DATA.slice(
    activeIndex * reviewsPerPage,
    activeIndex * reviewsPerPage + reviewsPerPage
  );

  return (
    <section id="reviews" className="py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#D4AF37]/[0.02] rounded-full blur-[200px]" />

      <div ref={ref} className="max-w-[1400px] mx-auto px-8">
        {/* Header */}
        <div className={`flex flex-col md:flex-row justify-between items-start md:items-end mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div>
            <span className="text-[#D4AF37] text-[10px] font-semibold tracking-[0.5em] uppercase block mb-6">
              Testimonials
            </span>
            <h2 className="text-4xl md:text-5xl font-extralight text-white/90 tracking-tight">
              Quiet whispers from <br />
              <span className="italic text-[#D4AF37]/60">our clients</span>
            </h2>
          </div>
          <div className="flex items-center gap-4 mt-8 md:mt-0">
            <button
              onClick={prevPage}
              className="w-12 h-12 border border-white/10 flex items-center justify-center hover:border-[#D4AF37]/30 hover:text-[#D4AF37] text-white/30 transition-all duration-300"
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
            </button>
            <button
              onClick={nextPage}
              className="w-12 h-12 border border-white/10 flex items-center justify-center hover:border-[#D4AF37]/30 hover:text-[#D4AF37] text-white/30 transition-all duration-300"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Reviews Grid */}
        <div
          className="grid md:grid-cols-3 gap-8"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {currentReviews.map((r, i) => (
            <div
              key={`${activeIndex}-${i}`}
              className={`bg-white/[0.02] border border-white/[0.06] p-10 relative group hover:border-[#D4AF37]/20 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${300 + i * 150}ms`, animation: 'fadeInUp 0.6s ease-out forwards' }}
            >
              {/* Quote mark */}
              <div className="text-[#D4AF37]/10 text-[80px] font-serif absolute top-2 left-6 leading-none select-none">
                "
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6 relative z-10">
                {Array.from({ length: r.rating }).map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" />
                ))}
              </div>

              <p className="text-white/50 text-sm font-light leading-[1.9] mb-8 relative z-10 italic">
                {r.quote}
              </p>

              <div className="flex items-center gap-4 relative z-10">
                <div className="w-10 h-10 bg-[#D4AF37]/10 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-[#D4AF37]/60" />
                </div>
                <div>
                  <p className="text-white/70 text-sm font-light">{r.author}</p>
                  <p className="text-[10px] text-[#D4AF37]/50 uppercase tracking-[0.2em]">{r.service}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Page indicators */}
        <div className="flex justify-center gap-3 mt-16">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`h-[2px] transition-all duration-500 ${
                i === activeIndex ? 'w-12 bg-[#D4AF37]' : 'w-6 bg-white/10 hover:bg-white/20'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
