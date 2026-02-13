import React, { useState, useEffect } from 'react';
import Navigation from './spa/Navigation';
import HeroSection from './spa/HeroSection';
import IntroSection from './spa/IntroSection';
import ServicesSection from './spa/ServicesSection';
import FeaturedRitual from './spa/FeaturedRitual';
import RitualsSection from './spa/RitualsSection';
import MembershipsSection from './spa/MembershipsSection';
import PhilosophySection from './spa/PhilosophySection';
import SpecialistsSection from './spa/SpecialistsSection';
import RitualBuilder from './spa/RitualBuilder';
import ReviewsSection from './spa/ReviewsSection';
import ContactSection from './spa/ContactSection';
import GalleryStrip from './spa/GalleryStrip';
import FooterSection from './spa/FooterSection';
import ServiceDetailModal from './spa/ServiceDetailModal';
import BookingModal from './spa/BookingModal';
import AiConcierge from './spa/AiConcierge';
import WaveDivider from './spa/WaveDivider';
import { ServiceType } from './spa/data';

const AppLayout: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastText, setToastText] = useState({ title: '', msg: '' });
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [activeService, setActiveService] = useState<ServiceType | null>(null);
  const [preSelected, setPreSelected] = useState<any>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const openDetail = (s: ServiceType) => {
    setActiveService(s);
    setDetailModalOpen(true);
  };

  const handleBook = (s: ServiceType) => {
    setDetailModalOpen(false);
    setPreSelected(s);
    setIsModalOpen(true);
  };

  const handleSelectPlan = (plan: any) => {
    setPreSelected(plan);
    setIsModalOpen(true);
  };

  const callConcierge = () => {
    showToastMessage('Concierge', 'Connecting you to +91 98765 43210...');
  };

  const showToastMessage = (title: string, msg: string) => {
    setToastText({ title, msg });
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] font-sans text-[#1a1a1a] selection:bg-[#D4AF37] selection:text-white relative">
      {/* Global Styles */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .animate-marquee {
          animation: marquee 40s linear infinite;
        }

        .animate-marquee:hover {
          animation-play-state: paused;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(212, 175, 55, 0.2); border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(212, 175, 55, 0.4); }

        /* Smooth scroll */
        html { scroll-behavior: smooth; }
      `}</style>


      {/* Modals */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setPreSelected(null); }}
        initialService={preSelected}
      />
      <ServiceDetailModal
        isOpen={detailModalOpen}
        onClose={() => setDetailModalOpen(false)}
        service={activeService}
        onBook={handleBook}
      />

      {/* AI Concierge */}
      <AiConcierge onOpenBooking={() => setIsModalOpen(true)} onScrollTo={scrollTo} />

      {/* Toast */}
      <div className={`fixed bottom-8 left-8 bg-[#0a0a0a] text-white px-8 py-5 shadow-2xl z-40 flex items-center gap-4 transition-all duration-500 transform border border-white/[0.06] ${
        showToast ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'
      }`}>
        <div className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse" />
        <div>
          <p className="text-sm font-light text-white/80">{toastText.title}</p>
          <p className="text-[11px] text-white/30 font-light">{toastText.msg}</p>
        </div>
      </div>

      {/* Navigation */}
      <Navigation isScrolled={isScrolled} onBookNow={() => setIsModalOpen(true)} scrollTo={scrollTo} />

      {/* Hero */}
      <HeroSection onBookNow={() => setIsModalOpen(true)} scrollTo={scrollTo} />

      {/* Intro */}
      <IntroSection />

      {/* Services */}
      <ServicesSection onOpenDetail={openDetail} />

      {/* Featured Ritual */}
      <FeaturedRitual onBookNow={() => setIsModalOpen(true)} />

      {/* Gallery Strip */}
      <GalleryStrip />

      {/* Rituals Editorial */}
      <RitualsSection onOpenDetail={openDetail} />

      {/* Wave Divider */}
      <WaveDivider from="#FAF7F2" to="#0a0a0a" />

      {/* Memberships */}
      <MembershipsSection onSelectPlan={handleSelectPlan} />

      {/* Wave Divider (flipped) */}
      <WaveDivider from="#0a0a0a" to="#FAF7F2" flip />

      {/* Philosophy */}
      <PhilosophySection />

      {/* Specialists */}
      <SpecialistsSection onBookNow={() => setIsModalOpen(true)} />

      {/* Ritual Builder */}
      <RitualBuilder onOpenDetail={openDetail} onBookNow={() => setIsModalOpen(true)} />

      {/* Wave Divider */}
      <WaveDivider from="#FAF7F2" to="#0a0a0a" />

      {/* Reviews */}
      <ReviewsSection />

      {/* Wave Divider (flipped) */}
      <WaveDivider from="#0a0a0a" to="#FAF7F2" flip />

      {/* Contact CTA */}
      <ContactSection onBookNow={() => setIsModalOpen(true)} onCallConcierge={callConcierge} />

      {/* Footer */}
      <FooterSection scrollTo={scrollTo} onOpenDetail={openDetail} onShowToast={showToastMessage} />
    </div>
  );
};

export default AppLayout;
