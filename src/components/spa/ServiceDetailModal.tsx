import React from 'react';
import { X, Info, Activity, CheckCircle, ArrowRight } from 'lucide-react';
import { ServiceType } from './data';

interface ServiceDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: ServiceType | null;
  onBook: (service: ServiceType) => void;
}

const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({ isOpen, onClose, service, onBook }) => {
  if (!isOpen || !service) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#0a0a0a]/90 backdrop-blur-xl" onClick={onClose} />
      <div className="relative bg-[#FAF7F2] w-full max-w-5xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]" style={{ animation: 'fadeInUp 0.5s ease-out' }}>
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 w-10 h-10 bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition-all duration-300"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Side */}
        <div className="w-full md:w-1/2 relative h-72 md:h-auto flex-shrink-0">
          <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 via-transparent to-transparent" />
          
          {/* Mobile title overlay */}
          <div className="absolute bottom-6 left-6 right-6 md:hidden">
            <h3 className="text-2xl font-light text-white mb-2">{service.title}</h3>
            <div className="flex gap-3 text-sm text-white/60">
              <span>{service.duration}</span>
              <span className="text-[#D4AF37]">{service.price}</span>
            </div>
          </div>

          {service.isNew && (
            <div className="absolute top-6 left-6 bg-[#D4AF37] px-4 py-1.5 text-[9px] font-bold text-[#0a0a0a] tracking-[0.2em] uppercase">
              New Ritual
            </div>
          )}
        </div>

        {/* Content Side */}
        <div className="w-full md:w-1/2 p-10 md:p-16 overflow-y-auto bg-[#FAF7F2]" style={{ scrollbarWidth: 'thin' }}>
          {/* Desktop title */}
          <div className="hidden md:block mb-10">
            <span className="text-[#D4AF37] text-[9px] font-bold tracking-[0.4em] uppercase block mb-4">
              {service.category || 'Ritual'}
            </span>
            <h3 className="text-3xl font-light text-[#1a1a1a] mb-3 tracking-tight">{service.title}</h3>
            <div className="flex items-center gap-4 text-[11px] tracking-[0.2em] uppercase">
              <span className="text-[#1a1a1a]/40">{service.duration}</span>
              <span className="w-1 h-1 bg-[#D4AF37]/40 rounded-full" />
              <span className="text-[#D4AF37] font-semibold">{service.price}</span>
            </div>
          </div>

          <div className="space-y-10">
            {[
              { icon: Info, title: "The Experience", text: service.description },
              { icon: Activity, title: "The Method", text: service.howItWorks }
            ].map((section, i) => (
              <div key={i}>
                <h4 className="text-[#1a1a1a] font-semibold text-[10px] uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                  <section.icon className="w-3.5 h-3.5 text-[#D4AF37]" /> {section.title}
                </h4>
                <p className="text-[#1a1a1a]/50 text-sm leading-[1.9] font-light">{section.text}</p>
              </div>
            ))}

            <div>
              <h4 className="text-[#1a1a1a] font-semibold text-[10px] uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-[#D4AF37]" /> Key Benefits
              </h4>
              <div className="grid grid-cols-1 gap-3">
                {service.benefits.map((b, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-[#1a1a1a]/50 font-light">
                    <div className="w-1.5 h-1.5 bg-[#D4AF37]/50 rounded-full flex-shrink-0" />
                    {b}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-[#1a1a1a]/5">
            <button
              onClick={() => onBook(service)}
              className="w-full group bg-[#1a1a1a] text-white py-5 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-all duration-500 flex items-center justify-center gap-3"
            >
              Book This Ritual
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetailModal;
