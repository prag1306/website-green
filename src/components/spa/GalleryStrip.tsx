import React from 'react';
import { useScrollAnimation } from './useScrollAnimation';

const images = [
  "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1531299204812-e6d44d9a185c?auto=format&fit=crop&q=80&w=600",
];

const GalleryStrip: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation(0.05);

  return (
    <section ref={ref} className="py-20 bg-[#0F2B22] overflow-hidden">
      <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="flex gap-4 animate-marquee">
          {[...images, ...images].map((img, i) => (
            <div key={i} className="flex-shrink-0 w-[300px] md:w-[400px] h-[250px] md:h-[300px] overflow-hidden group">
              <img
                src={img}
                alt={`Gallery ${i + 1}`}
                className="w-full h-full object-cover grayscale-[40%] hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleryStrip;
