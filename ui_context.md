import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";
import typography from "@tailwindcss/typography";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px'
      }
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))'
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))'
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))'
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))'
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))'
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))'
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },

      borderRadius: {
        lg: 'calc(var(--radius) + 2px)',
        md: 'var(--radius)',
        sm: 'calc(var(--radius) - 2px)'
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'slide-in': {
          from: { transform: 'translateY(10px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fade-in 0.3s ease-out',
        'slide-in': 'slide-in 0.3s ease-out',
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
          },
        },
      },
    }
  },
  plugins: [
    animate,
    typography,
  ],
} satisfies Config;

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 210 40% 98%;
    --foreground: 222.2 84% 4.9%;

    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;

    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;

    --primary: 221 83% 53%;
    --primary-foreground: 210 40% 98%;

    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;

    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;

    --accent: 210 40% 96.1%;
    --accent-foreground: 222.2 47.4% 11.2%;

    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;

    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 221 83% 53%;

    --radius: 0.5rem;

    --sidebar-background: 220 23% 95%;
    --sidebar-foreground: 215 25% 27%;
    --sidebar-primary: 221 83% 53%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 220 14% 90%;
    --sidebar-accent-foreground: 215 25% 27%;
    --sidebar-border: 220 13% 91%;
    --sidebar-ring: 221 83% 53%;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;

    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;

    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;

    --primary: 217.2 91.2% 59.8%;
    --primary-foreground: 222.2 47.4% 11.2%;

    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;

    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;

    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;

    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;

    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 224.3 76.3% 48%;

    --sidebar-background: 215 28% 17%;
    --sidebar-foreground: 210 40% 98%;
    --sidebar-primary: 217.2 91.2% 59.8%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 215 25% 27%;
    --sidebar-accent-foreground: 210 40% 98%;
    --sidebar-border: 215 25% 27%;
    --sidebar-ring: 217.2 91.2% 59.8%;
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground font-sans dark:bg-background dark:text-foreground;
  }

  pre, code {
    @apply font-mono;
  }
}

.markdown-editor {
  @apply font-mono text-base leading-relaxed;
}

.markdown-preview {
  @apply prose max-w-none prose-blue dark:prose-invert;
}

.markdown-preview pre {
  @apply bg-secondary p-4 rounded-md overflow-x-auto;
}

.markdown-preview code {
  @apply text-sm font-mono text-primary;
}

.markdown-preview h1,
.markdown-preview h2,
.markdown-preview h3,
.markdown-preview h4,
.markdown-preview h5,
.markdown-preview h6 {
  @apply font-sans font-semibold text-foreground;
}

.markdown-preview ul,
.markdown-preview ol {
  @apply my-4 ml-6;
}

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider defaultTheme="light">
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute requireAdmin>
                    <Admin />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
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
import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, X, Send } from 'lucide-react';
import { DETAILED_SERVICES } from './data';

interface AiConciergeProps {
  onOpenBooking: () => void;
  onScrollTo: (id: string) => void;
}

const AiConcierge: React.FC<AiConciergeProps> = ({ onOpenBooking, onScrollTo }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{ text: "Namaste! I am your personal wellness concierge. How may I assist you today?", sender: 'bot' as const, action: null as any }]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, isOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isOpen && chatContainerRef.current && !chatContainerRef.current.contains(event.target as Node) && toggleButtonRef.current && !toggleButtonRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const generateGeminiResponse = async (userQuery: string) => {
    const apiKey = "";
    const systemPrompt = `You are the concierge for RestoreRover, a premium at-home wellness service.
    Services: ${DETAILED_SERVICES.map(s => `${s.title}: ${s.price} (${s.duration})`).join(', ')}
    Be concise, warm, luxurious. Under 50 words.`;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
    const payload = { contents: [{ parts: [{ text: userQuery }] }], systemInstruction: { parts: [{ text: systemPrompt }] } };
    const delays = [1000, 2000, 4000, 8000, 16000];
    for (let i = 0; i < 5; i++) {
      try {
        const response = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        if (!response.ok) throw new Error("API Error");
        const data = await response.json();
        return data.candidates?.[0]?.content?.parts?.[0]?.text || "I apologize, I'm having trouble connecting.";
      } catch {
        if (i === 4) return "Our concierge is experiencing high volume. Please call +91 98765 43210.";
        await new Promise(res => setTimeout(res, delays[i]));
      }
    }
    return "Please try again later.";
  };

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim()) return;
    const txt = input;
    const lowerTxt = txt.toLowerCase();
    setMessages(prev => [...prev, { text: txt, sender: 'user' as const, action: null }]);
    setInput("");
    setIsTyping(true);

    let action: any = null;
    if (lowerTxt.match(/book|appointment|reserve/)) action = { t: 'Open Booking', h: onOpenBooking };
    else if (lowerTxt.match(/price|cost|menu|service/)) action = { t: 'View Menu', h: () => onScrollTo('services') };
    else if (lowerTxt.match(/sub|plan|member/)) action = { t: 'View Plans', h: () => onScrollTo('memberships') };
    else if (lowerTxt.match(/contact|phone/)) action = { t: 'Contact Us', h: () => onScrollTo('contact') };

    const aiText = await generateGeminiResponse(txt);
    setMessages(p => [...p, { text: aiText, sender: 'bot' as const, action }]);
    setIsTyping(false);
  };

  return (
    <>
      <button
        ref={toggleButtonRef}
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-8 right-8 z-40 bg-[#0a0a0a] text-[#D4AF37] p-4 shadow-2xl hover:scale-105 transition-all duration-300 border border-[#D4AF37]/20 hover:border-[#D4AF37]/40 ${isOpen ? 'opacity-0 pointer-events-none scale-90' : 'opacity-100 scale-100'}`}
      >
        <Sparkles className="w-6 h-6" />
      </button>

      <div
        ref={chatContainerRef}
        className={`fixed bottom-8 right-8 z-50 w-80 md:w-96 bg-[#FAF7F2] shadow-2xl overflow-hidden transition-all duration-500 origin-bottom-right border border-[#1a1a1a]/5 flex flex-col ${
          isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-10 pointer-events-none'
        }`}
        style={{ maxHeight: '550px', height: '480px' }}
      >
        <div className="bg-[#0a0a0a] p-5 flex justify-between items-center flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#D4AF37]/10 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            </div>
            <div>
              <h4 className="text-white/90 text-sm font-light tracking-wide">Concierge AI</h4>
              <p className="text-white/30 text-[9px] uppercase tracking-[0.2em] flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" /> Online
              </p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-white/30 hover:text-[#D4AF37] transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 p-4 overflow-y-auto space-y-4" style={{ scrollbarWidth: 'thin' }}>
          {messages.map((m, i) => (
            <div key={i} className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`max-w-[85%] p-3.5 text-sm leading-relaxed font-light ${
                m.sender === 'user'
                  ? 'bg-[#0a0a0a] text-white/80 rounded-t-lg rounded-bl-lg'
                  : 'bg-[#1a1a1a]/[0.04] text-[#1a1a1a]/70 rounded-t-lg rounded-br-lg border border-[#1a1a1a]/5'
              }`}>
                {m.text}
              </div>
              {m.action && (
                <button
                  onClick={m.action.h}
                  className="mt-2 text-[9px] bg-[#D4AF37] text-[#0a0a0a] px-4 py-2 font-bold uppercase tracking-[0.2em] hover:bg-[#c9a432] transition-colors"
                >
                  {m.action.t}
                </button>
              )}
            </div>
          ))}
          {isTyping && (
            <div className="flex items-start">
              <div className="bg-[#1a1a1a]/[0.04] border border-[#1a1a1a]/5 p-3 rounded-t-lg rounded-br-lg flex gap-1.5">
                <span className="w-1.5 h-1.5 bg-[#1a1a1a]/20 rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-[#1a1a1a]/20 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                <span className="w-1.5 h-1.5 bg-[#1a1a1a]/20 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <form onSubmit={handleSend} className="p-3 bg-white border-t border-[#1a1a1a]/5 flex gap-2 flex-shrink-0">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask concierge..."
            className="flex-1 bg-[#FAF7F2] px-4 py-2.5 text-sm font-light focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/30 border border-[#1a1a1a]/5"
          />
          <button type="submit" className="bg-[#0a0a0a] text-[#D4AF37] p-2.5 hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-all duration-300">
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </>
  );
};

export default AiConcierge;
import React, { useState, useEffect } from 'react';
import { X, Check, AlertCircle, ChevronDown, ChevronUp, ArrowRight, Loader2 } from 'lucide-react';
import { DETAILED_SERVICES, MEMBERSHIP_PLANS, ServiceType } from './data';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService: any;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, initialService }) => {
  const { user } = useAuth();
  const [step, setStep] = useState<number | string>(1);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [viewingServiceId, setViewingServiceId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', gender: 'No Preference' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (initialService) {
        if (initialService.type === 'subscription') {
          setSelectedPlan(initialService);
          setSelectedService(null);
          setStep('sub_select');
        } else {
          setSelectedService(initialService);
          setSelectedPlan(null);
          setStep(2);
        }
      } else {
        setSelectedPlan(null);
        setSelectedService(null);
        setStep(1);
      }
      setFormData({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        gender: 'No Preference'
      });
      setErrors({});
      setViewingServiceId(null);
      setSubmitError('');
    }
  }, [isOpen, initialService]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.email?.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = "Invalid email";
    if (!formData.phone?.match(/^\+?[0-9]{10,15}$/)) errs.phone = "Invalid phone (10+ digits)";
    if (!formData.name?.trim()) errs.name = "Name required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const { error } = await supabase.from('bookings').insert({
        customer_name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        selected_service: selectedService?.title || 'Not specified',
        service_price: selectedService?.price || '',
        subscription_plan: selectedPlan?.title || null,
        preferred_gender: formData.gender,
        status: 'pending'
      });

      if (error) throw error;
      setStep(3);
    } catch (err: any) {
      setSubmitError(err.message || 'Failed to submit booking. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getModalTitle = () => {
    if (step === 1) return "Select Ritual";
    if (step === 'sub_select') return "Choose First Ritual";
    if (step === 2) return "Your Details";
    return "Confirmed";
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#0a0a0a]/85 backdrop-blur-xl" onClick={onClose} />
      <div className="relative bg-[#FAF7F2] w-full max-w-md overflow-hidden h-[85vh] flex flex-col" style={{ animation: 'fadeInUp 0.5s ease-out' }}>
        {/* Header */}
        <div className="bg-[#0a0a0a] p-8 flex justify-between items-start flex-shrink-0">
          <div className="flex-1 pr-8">
            <span className="text-[#D4AF37] text-[9px] font-bold tracking-[0.4em] uppercase block mb-3">
              Request Appointment
            </span>
            <h3 className="text-2xl font-light text-white/90 tracking-tight font-serif">{getModalTitle()}</h3>
          </div>
          <button onClick={onClose} className="text-white/30 hover:text-[#D4AF37] transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8 overflow-y-auto flex-grow" style={{ scrollbarWidth: 'thin' }}>
          {/* STEP 1: Service Selection */}
          {step === 1 && (
            <div className="space-y-3">
              {DETAILED_SERVICES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => { setSelectedService(s); setStep(2); }}
                  className="w-full flex justify-between items-center p-5 border border-[#1a1a1a]/5 hover:border-[#D4AF37]/30 hover:bg-[#D4AF37]/[0.02] transition-all group text-left"
                >
                  <div>
                    <span className="text-sm font-light text-[#1a1a1a] group-hover:text-[#D4AF37] block transition-colors flex items-center gap-2">
                      {s.title}
                      {s.isNew && <span className="bg-[#D4AF37] text-[#0a0a0a] text-[8px] font-bold px-2 py-0.5 tracking-wider uppercase">New</span>}
                    </span>
                    <span className="text-[10px] text-[#1a1a1a]/30 tracking-[0.15em] uppercase">{s.duration}</span>
                  </div>
                  <span className="text-sm text-[#1a1a1a]/50 group-hover:text-[#D4AF37] font-light transition-colors">{s.price}</span>
                </button>
              ))}

              <div className="pt-6 border-t border-[#1a1a1a]/5">
                <p className="text-[10px] text-[#D4AF37] uppercase tracking-[0.3em] font-semibold text-center mb-4">Subscriptions</p>
                {MEMBERSHIP_PLANS.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => { setSelectedPlan(s); setStep('sub_select'); }}
                    className="w-full flex justify-between items-center p-5 border border-[#D4AF37]/10 bg-[#D4AF37]/[0.02] hover:bg-[#D4AF37]/[0.05] transition-all group text-left mb-2"
                  >
                    <div>
                      <span className="text-sm font-light text-[#1a1a1a] block">{s.title}</span>
                      <span className="text-[10px] text-[#1a1a1a]/30 tracking-[0.15em] uppercase">{s.frequency}</span>
                    </div>
                    <span className="text-sm text-[#D4AF37] font-semibold">{s.price}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP SUB_SELECT */}
          {step === 'sub_select' && (
            <div className="space-y-3">
              <div className="bg-[#1a1a1a]/[0.03] p-5 border-l-2 border-[#D4AF37] mb-6">
                <p className="text-[9px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] mb-1">Your Plan</p>
                <div className="flex justify-between items-center">
                  <p className="text-lg font-light text-[#1a1a1a] font-serif">{selectedPlan?.title}</p>
                  <p className="text-[#D4AF37] font-semibold">{selectedPlan?.price}</p>
                </div>
              </div>
              <p className="text-sm text-[#1a1a1a]/40 font-light mb-4">Select your first included session:</p>

              {DETAILED_SERVICES.map((s) => {
                const isExpanded = viewingServiceId === s.id;
                return (
                  <div key={s.id} className={`border transition-all ${isExpanded ? 'border-[#D4AF37]/30 bg-white' : 'border-[#1a1a1a]/5 hover:border-[#D4AF37]/20'}`}>
                    <button
                      onClick={() => setViewingServiceId(isExpanded ? null : s.id)}
                      className="w-full flex justify-between items-center p-5 text-left"
                    >
                      <div>
                        <span className={`text-sm font-light block ${isExpanded ? 'text-[#D4AF37]' : 'text-[#1a1a1a]'}`}>{s.title}</span>
                        <span className="text-[10px] text-[#1a1a1a]/30 tracking-[0.15em] uppercase">{s.duration}</span>
                      </div>
                      {isExpanded ? <ChevronUp className="w-4 h-4 text-[#D4AF37]" /> : <ChevronDown className="w-4 h-4 text-[#1a1a1a]/20" />}
                    </button>
                    {isExpanded && (
                      <div className="px-5 pb-5" style={{ animation: 'fadeInUp 0.3s ease-out' }}>
                        <p className="text-sm text-[#1a1a1a]/40 leading-relaxed border-t border-[#1a1a1a]/5 pt-3 mb-4 font-light">{s.description}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {s.benefits.slice(0, 3).map((b, i) => (
                            <span key={i} className="text-[9px] text-[#1a1a1a]/30 border border-[#1a1a1a]/5 px-3 py-1 tracking-wider uppercase">{b}</span>
                          ))}
                        </div>
                        <button
                          onClick={() => { setSelectedService(s); setStep(2); }}
                          className="w-full bg-[#1a1a1a] text-white py-3.5 text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-all duration-300"
                        >
                          Select This Ritual
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
              <button onClick={() => { setSelectedPlan(null); setStep(1); }} className="w-full text-[#1a1a1a]/30 text-xs hover:text-[#1a1a1a] mt-4 transition-colors">
                Change Plan
              </button>
            </div>
          )}

          {/* STEP 2: Details */}
          {step === 2 && (
            <div className="space-y-8">
              <div className="bg-[#1a1a1a]/[0.03] p-5 border-l-2 border-[#D4AF37]">
                <p className="text-[9px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] mb-1">Booking Summary</p>
                {selectedPlan ? (
                  <>
                    <div className="flex justify-between items-center mb-1">
                      <p className="text-lg font-light text-[#1a1a1a] font-serif">{selectedPlan.title}</p>
                      <p className="text-[#D4AF37] font-semibold">{selectedPlan.price}</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#1a1a1a]/40">
                      <span className="font-semibold text-[#D4AF37]">First Session:</span> {selectedService?.title}
                    </div>
                  </>
                ) : (
                  <div className="flex justify-between items-center">
                    <p className="text-lg font-light text-[#1a1a1a] font-serif">{selectedService?.title}</p>
                    <p className="text-[#D4AF37] font-semibold">{selectedService?.price}</p>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                {[
                  { k: 'name', l: 'Full Name', t: 'text' },
                  { k: 'email', l: 'Email Address', t: 'email' },
                  { k: 'phone', l: 'Phone Number', t: 'tel' }
                ].map((f) => (
                  <div key={f.k}>
                    <label className="text-[9px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] block mb-2">{f.l}</label>
                    <input
                      type={f.t}
                      placeholder={f.l}
                      value={(formData as any)[f.k]}
                      onChange={(e) => { setFormData({ ...formData, [f.k]: e.target.value }); if (errors[f.k]) setErrors({ ...errors, [f.k]: '' }); }}
                      className={`w-full bg-transparent border-b py-3 focus:outline-none text-sm font-light placeholder-[#1a1a1a]/20 ${errors[f.k] ? 'border-red-400' : 'border-[#1a1a1a]/10 focus:border-[#D4AF37]'
                        } transition-colors`}
                    />
                    {errors[f.k] && (
                      <p className="text-red-400 text-xs mt-2 flex items-center gap-1 font-light">
                        <AlertCircle className="w-3 h-3" />{errors[f.k]}
                      </p>
                    )}
                  </div>
                ))}
                <div>
                  <p className="text-[9px] text-[#1a1a1a]/40 uppercase tracking-[0.2em] mb-3">Preferred Therapist Gender</p>
                  <div className="flex gap-6">
                    {['Female', 'Male', 'No Preference'].map(opt => (
                      <label key={opt} className="flex gap-2 cursor-pointer items-center">
                        <input
                          type="radio"
                          name="gender"
                          value={opt}
                          checked={formData.gender === opt}
                          onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                          className="accent-[#D4AF37]"
                        />
                        <span className="text-sm text-[#1a1a1a]/60 font-light">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {submitError && (
                <div className="bg-red-50 border border-red-200 p-4 text-red-600 text-sm font-light flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" /> {submitError}
                </div>
              )}

              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full group bg-[#1a1a1a] text-white py-5 text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-all duration-500 flex items-center justify-center gap-2 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                  </>
                ) : (
                  <>
                    Confirm Request <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
              <button
                onClick={() => selectedPlan ? setStep('sub_select') : setStep(1)}
                className="w-full text-[#1a1a1a]/30 text-xs hover:text-[#1a1a1a] mt-2 transition-colors"
              >
                Go Back
              </button>
            </div>
          )}

          {/* STEP 3: Success */}
          {step === 3 && (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-8">
                <Check className="w-8 h-8 text-[#D4AF37]" />
              </div>
              <h4 className="text-2xl font-light text-[#1a1a1a] mb-4 tracking-tight font-serif">Request Received</h4>
              <p className="text-[#1a1a1a]/40 mb-10 font-light leading-relaxed">
                Thank you, <span className="text-[#1a1a1a]/70 font-medium">{formData.name}</span>. Your booking has been saved. Our concierge will contact you at <span className="text-[#1a1a1a]/70 font-medium">{formData.phone}</span> to finalize your appointment.
              </p>
              <button
                onClick={onClose}
                className="text-[#D4AF37] text-[11px] font-semibold uppercase tracking-[0.25em] border-b border-[#D4AF37]/30 pb-1 hover:border-[#D4AF37] transition-colors"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
import React, { useState } from 'react';
import { ArrowRight, Phone, Check } from 'lucide-react';
import { useScrollAnimation } from './useScrollAnimation';

interface ContactSectionProps {
  onBookNow: () => void;
  onCallConcierge: () => void;
}

const ContactSection: React.FC<ContactSectionProps> = ({ onBookNow, onCallConcierge }) => {
  const { ref, isVisible } = useScrollAnimation();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setSubscribed(true);
      setTimeout(() => { setSubscribed(false); setEmail(''); }, 4000);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden">
      {/* CTA Band */}
      <div className="relative py-32 bg-[#FAF7F2]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=2000"
            alt="Spa ambiance"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2] via-[#FAF7F2]/90 to-[#FAF7F2]" />

        <div ref={ref} className="max-w-[1400px] mx-auto px-8 relative z-10">
          <div className={`max-w-3xl mx-auto text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="text-[#D4AF37] text-[10px] font-semibold tracking-[0.5em] uppercase block mb-6">
              Begin Your Journey
            </span>
            <h2 className="text-4xl md:text-6xl font-extralight text-[#1a1a1a] mb-8 tracking-tight leading-tight">
              Ready to <span className="italic text-[#8B9D83]">exhale?</span>
            </h2>
            <p className="text-[#1a1a1a]/40 text-lg font-light mb-12 max-w-xl mx-auto leading-relaxed">
              Your sanctuary awaits. Book a session and let us bring the healing to you.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-5">
              <button
                onClick={onBookNow}
                className="group bg-[#1a1a1a] text-white px-12 py-5 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-all duration-500 flex items-center justify-center gap-3"
              >
                Book Your Session
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={onCallConcierge}
                className="group border border-[#1a1a1a]/15 text-[#1a1a1a]/60 px-12 py-5 text-[11px] font-semibold uppercase tracking-[0.25em] hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition-all duration-500 flex items-center justify-center gap-3"
              >
                <Phone className="w-4 h-4" />
                Call Concierge
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="bg-[#1a1a1a] py-20 border-t border-white/[0.04]">
        <div className="max-w-[600px] mx-auto px-8 text-center">
          <h3 className="text-xl font-light text-white/80 mb-3 tracking-wide">Stay in the sanctuary</h3>
          <p className="text-white/30 text-sm font-light mb-8">Receive exclusive offers, wellness tips, and early access to new rituals.</p>
          
          <form onSubmit={handleSubscribe} className="flex gap-0">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 bg-white/[0.04] border border-white/[0.08] border-r-0 px-6 py-4 text-sm text-white/70 placeholder-white/20 focus:outline-none focus:border-[#D4AF37]/30 transition-colors"
            />
            <button
              type="submit"
              className="bg-[#D4AF37] text-[#0a0a0a] px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[#c9a432] transition-colors flex items-center gap-2"
            >
              {subscribed ? (
                <>
                  <Check className="w-4 h-4" /> Subscribed
                </>
              ) : (
                'Subscribe'
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
import React from 'react';
import { Leaf, Activity, Sparkles, Droplet, Heart, Clock } from 'lucide-react';

export function SunIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

export function FootprintsIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5 10 7.89 8 10 8 12h2c0-2 2-4.11 2-6.5C12 3.8 12.63 2 14.5 2 17.51 2 18.97 5.28 19 8c.03 2.5-1 3.5-1 5.62V16" />
      <path d="M7.5 16H4v4.5C4 22.43 5.57 24 7.5 24S11 22.43 11 20.5V16H7.5z" />
      <path d="M16.5 16H13v4.5c0 1.93 1.57 3.5 3.5 3.5S20 22.43 20 20.5V16h-3.5z" />
    </svg>
  );
}

export const NAV_LINKS = ['Services', 'Rituals', 'Memberships', 'Philosophy', 'Specialists', 'Reviews'];

export interface ServiceType {
  id: string;
  title: string;
  price: string;
  duration: string;
  shortDesc: string;
  description: string;
  howItWorks: string;
  benefits: string[];
  image: string;
  icon: any;
  isNew?: boolean;
  category?: string;
}

export const DETAILED_SERVICES: ServiceType[] = [
  {
    id: 'abhyanga', title: "Ayurvedic Abhyanga", price: "â‚¹3,499", duration: "90 Min",
    shortDesc: "Traditional full-body warm oil massage to drain lymphatics and restore inner balance.",
    description: "Abhyanga is a synchronized full-body massage using warm, medicated oils specific to your Dosha (body type). It dislodges toxins and induces deep relaxation.",
    howItWorks: "Rhythmic strokes stimulate blood flow and drain the lymphatic system. Warm herbal oil penetrates deep tissues, lubricating joints.",
    benefits: ["Detoxifies body", "Improves circulation", "Nourishes skin", "Calms nervous system"],
    image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80", icon: Leaf, category: "Massage"
  },
  {
    id: 'deeptissue', title: "Deep Tissue Release", price: "â‚¹2,999", duration: "60 Min",
    shortDesc: "Targeted pressure to release chronic muscle tension performed by certified physios.",
    description: "Targets inner layers of muscles and connective tissues (fascia). Perfect for releasing chronic patterns of tension.",
    howItWorks: "Slow strokes and deep finger pressure break up scar tissue and muscle 'knots' that disrupt circulation.",
    benefits: ["Relieves chronic pain", "Breaks scar tissue", "Improves posture", "Increases motion"],
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80", icon: Activity, category: "Massage"
  },
  {
    id: 'manicure', title: "Luxe Spa Manicure", price: "â‚¹1,599", duration: "60 Min",
    shortDesc: "Complete hand rejuvenation with aromatic soak, organic scrub, and reflexology massage.",
    description: "More than just nail care, this ritual restores the youthfulness of your hands. Includes an aromatic soak, organic scrub, cuticle care, and a reflexology-based hand massage.",
    howItWorks: "We begin with a warm soak to soften skin, followed by precision cuticle work. A sugar scrub exfoliates dead skin before a hydrating mask and massage seal in moisture.",
    benefits: ["Softens dry skin", "Improves circulation", "Nail health", "Relaxation"],
    image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&q=80", icon: Sparkles, isNew: true, category: "Beauty"
  },
  {
    id: 'pedicure', title: "Velvet Sole Pedicure", price: "â‚¹1,899", duration: "75 Min",
    shortDesc: "Deep cleansing and relaxation ritual for tired, overworked feet.",
    description: "Treat your feet to the care they deserve. This extensive pedicure focuses on removing calluses, relieving tension in the arches, and restoring skin texture.",
    howItWorks: "Feet are soaked in Himalayan salt water. We use specialized files for callus removal, followed by a lower leg massage to drain fluid retention.",
    benefits: ["Removes calluses", "Relieves foot pain", "Reduces swelling", "Improves sleep"],
    image: "https://images.unsplash.com/photo-1519415387722-a1c3bbef716c?auto=format&fit=crop&q=80", icon: FootprintsIcon, isNew: true, category: "Beauty"
  },
  {
    id: 'facial', title: "Organic Glow Facial", price: "â‚¹2,999", duration: "75 Min",
    shortDesc: "Customized botanical facial for luminous, radiant skin.",
    description: "A chemical-free facial using potent botanical extracts. Tailored to your skin typeâ€”whether dry, oily, or sensitiveâ€”to restore natural balance and glow.",
    howItWorks: "Double cleansing prepares the skin. Steam and extractions (if needed) clear pores. A lymphatic drainage face massage reduces puffiness before a nutrient-rich mask is applied.",
    benefits: ["Deep cleansing", "Anti-aging", "Reduces puffiness", "Skin hydration"],
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80", icon: SunIcon, isNew: true, category: "Facial"
  },
  {
    id: 'potli', title: "Potli Pain Relief", price: "â‚¹3,299", duration: "75 Min",
    shortDesc: "Herbal pouch fomentation therapy for deep joint and muscle pain.",
    description: "Uses 'Potlis'â€”small cloth bags filled with dried herbs/sandâ€”heated in medicated oils and pressed onto the body.",
    howItWorks: "Heated Potlis are rhythmically tapped over pain points. Heat penetrates deep to reduce inflammation.",
    benefits: ["Reduces inflammation", "Alleviates stiffness", "Good for arthritis", "Relieves spasms"],
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80", icon: SunIcon, category: "Ayurveda"
  },
  {
    id: 'aromatherapy', title: "Aromatherapy Bliss", price: "â‚¹3,199", duration: "75 Min",
    shortDesc: "Essential oil blends to calm the nervous system and elevate mood.",
    description: "Combines Swedish massage with emotional healing of essential oils. Custom blends based on your mood.",
    howItWorks: "Essential oils are inhaled and absorbed. Aromatic molecules interact with the brain's limbic system to lower cortisol.",
    benefits: ["Reduces anxiety", "Improves sleep", "Boosts mood", "Enhances relaxation"],
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80", icon: Droplet, category: "Ayurveda"
  },
  {
    id: 'prenatal', title: "Prenatal Care", price: "â‚¹2,699", duration: "60 Min",
    shortDesc: "Gentle, nurturing care for expectant mothers to reduce swelling and stress.",
    description: "Safe, nurturing massage for expectant mothers (post-1st trimester) using special positioning for comfort.",
    howItWorks: "Gentle, non-invasive techniques focus on stress areas like lower back and ankles to reduce water retention.",
    benefits: ["Reduces swelling", "Alleviates back pain", "Improves sleep", "Lowers stress"],
    image: "https://images.unsplash.com/photo-1531299204812-e6d44d9a185c?auto=format&fit=crop&q=80", icon: Heart, category: "Wellness"
  },
  {
    id: 'sports', title: "Sports Recovery", price: "â‚¹2,899", duration: "60 Min",
    shortDesc: "Focused techniques for athletic recovery, flexibility, and peak performance.",
    description: "For athletes/active individuals. Focuses on preventing/treating injuries via stretching and compression.",
    howItWorks: "Fast-paced strokes flush lactic acid; assisted stretching improves flexibility; friction realigns fibers.",
    benefits: ["Enhances flexibility", "Prevents injuries", "Faster recovery", "Improves performance"],
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80", icon: Clock, category: "Massage"
  }
];

export const MEMBERSHIP_PLANS = [
  {
    title: "The Weekly Ritual",
    price: "â‚¹12,000",
    period: "/ month",
    frequency: "4 Sessions / Month",
    description: "Begin your journey to consistent self-care. Ideal for stress relief and maintenance.",
    features: ["~15% Savings on services", "Rollover unused sessions", "Priority Scheduling", "Complimentary herbal tea kit"],
    popular: false
  },
  {
    title: "Quarterly Balance",
    price: "â‚¹33,000",
    period: "/ quarter",
    frequency: "12 Sessions / 3 Months",
    description: "Build a lasting habit. Perfect for seasonal resets and addressing specific wellness goals.",
    features: ["1 Free Aromatherapy Session", "10% Product Discount", "Dedicated Therapist Choice", "Quarterly wellness assessment"],
    popular: false
  },
  {
    title: "Semiannual Harmony",
    price: "â‚¹60,000",
    period: "/ 6 months",
    frequency: "24 Sessions / 6 Months",
    description: "Deep transformation. Ideal for long-term recovery, athletic training, or chronic pain management.",
    features: ["1 Free Deep Tissue Session", "Weekend Priority Slots", "Family Sharing (2 Users)", "Personalized wellness plan", "15% Product Discount"],
    popular: true
  },
  {
    title: "Annual Restoration",
    price: "â‚¹1,50,000",
    period: "/ year",
    frequency: "60 Sessions / Year",
    description: "The ultimate commitment to your wellbeing. Complete health management for a full year.",
    features: ["1 Free Session Monthly (Any Type)", "All-Access (Any Service)", "Senior Therapist Access", "Complimentary Ayurveda Kit", "Family Sharing (4 Users)", "24/7 Concierge Support"],
    popular: false
  }
];

export const PHILOSOPHY_DATA = [
  { title: "Home Comfort", desc: "Skip the traffic. We transform your living room into a healing space with portable luxury tables and ambient aromatherapy." },
  { title: "Premium Oils", desc: "We use only organic, cold-pressed oils from Kerala infused with therapeutic grade botanicalsâ€”never synthetic fragrances." },
  { title: "Medical Oversight", desc: "Our protocols are designed by medical professionals to ensure safety, therapeutic efficacy, and measurable outcomes." }
];

export const SPECIALISTS_DATA = [
  { name: "Dr. Anjali Menon", role: "Lead Physiotherapist", bio: "15 years of clinical experience in musculoskeletal rehabilitation.", certs: ["BPT (Physiotherapy)", "Manual Therapy Specialist"], image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80" },
  { name: "Rajesh Kumar", role: "Ayurvedic Senior", bio: "Trained in traditional Kerala Ayurveda with 12 years of practice.", certs: ["Dip. Ayurveda Nursing", "AYUSH Certified"], image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80" },
  { name: "Sarah Williams", role: "Sports Specialist", bio: "Former Olympic team therapist specializing in athletic recovery.", certs: ["Certified Massage Therapist", "Sports Rehabilitation"], image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80" },
  { name: "Dr. Priya Sharma", role: "Dermal Therapist", bio: "Expert in organic skincare and facial rejuvenation techniques.", certs: ["MD Dermatology", "Botanical Skincare Cert."], image: "https://images.unsplash.com/photo-1594824476967-48c8b964ac31?auto=format&fit=crop&q=80" },
  { name: "Michael Chen", role: "Aromatherapist", bio: "Certified aromatherapist with training from the London School of Aromatherapy.", certs: ["IFPA Certified", "Essential Oil Formulation"], image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80" },
  { name: "Lakshmi Nair", role: "Prenatal Specialist", bio: "Dedicated to maternal wellness with 8 years of specialized prenatal care.", certs: ["Prenatal Massage Cert.", "Midwifery Training"], image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80" }
];

export const REVIEWS_DATA = [
  { quote: "The most transcendent hour I've had in years. Dr. Anjali's hands carry decades of wisdom. I felt reborn.", author: "Meera R.", service: "Abhyanga", rating: 5 },
  { quote: "Having a deep tissue massage by a BPT certified physio at home is a game changer. No more clinic visits.", author: "Arjun K.", service: "Deep Tissue", rating: 5 },
  { quote: "Elegant, punctual, and incredibly skilled. The attention to detailâ€”from the oils to the musicâ€”is unmatched.", author: "Elena T.", service: "Aromatherapy", rating: 5 },
  { quote: "My pregnancy was so much more comfortable thanks to Lakshmi. She understood exactly what my body needed.", author: "Priya M.", service: "Prenatal Care", rating: 5 },
  { quote: "The Potli treatment completely changed my relationship with chronic back pain. I'm a subscriber for life.", author: "Vikram S.", service: "Potli Relief", rating: 5 },
  { quote: "I've tried every spa in Mumbai. RestoreRover is the only one that feels truly clinical AND luxurious.", author: "Ananya D.", service: "Facial", rating: 5 },
  { quote: "The manicure was unlike anything I've experienced. My hands looked 10 years younger after one session.", author: "Kavita P.", service: "Manicure", rating: 5 },
  { quote: "As a marathon runner, the sports recovery sessions have become essential to my training regimen.", author: "Rohit G.", service: "Sports Recovery", rating: 5 },
  { quote: "The pedicure was heavenly. I walked in with tired feet and walked out floating on clouds.", author: "Sneha L.", service: "Pedicure", rating: 5 },
  { quote: "Their subscription plan is the best investment I've made in my health. Consistent care makes all the difference.", author: "Deepak N.", service: "Membership", rating: 5 },
  { quote: "The organic facial left my skin glowing for weeks. My friends kept asking what I'd done differently.", author: "Riya B.", service: "Facial", rating: 5 },
  { quote: "Professional, warm, and absolutely world-class. This is what wellness should feel like.", author: "James W.", service: "Abhyanga", rating: 5 }
];

export const RITUAL_QUESTIONS = [
  {
    question: "What brings you to us today?",
    options: ["Chronic Pain", "Stress & Anxiety", "Skin Care", "Athletic Recovery", "General Wellness", "Prenatal Care"]
  },
  {
    question: "How would you describe your energy level?",
    options: ["Exhausted & Depleted", "Low but Functional", "Moderate", "High but Tense"]
  },
  {
    question: "What is your preferred intensity?",
    options: ["Gentle & Soothing", "Medium Pressure", "Deep & Firm", "Varies by Area"]
  },
  {
    question: "How much time can you dedicate?",
    options: ["60 Minutes", "75 Minutes", "90 Minutes", "2+ Hours (Combo)"]
  }
];
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useScrollAnimation } from './useScrollAnimation';

interface FeaturedRitualProps {
  onBookNow: () => void;
}

const FeaturedRitual: React.FC<FeaturedRitualProps> = ({ onBookNow }) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="relative bg-[#0a0a0a] overflow-hidden">
      <div ref={ref} className="flex flex-col lg:flex-row min-h-[600px]">
        {/* Image */}
        <div className="w-full lg:w-1/2 relative">
          <img
            src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80&w=1200"
            alt="Signature ritual"
            className="w-full h-[400px] lg:h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a0a0a] hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent lg:hidden" />
        </div>

        {/* Content */}
        <div className="w-full lg:w-1/2 flex items-center relative">
          <div className="absolute inset-0 bg-[#D4AF37]/[0.02]" />
          <div className={`p-12 lg:p-20 relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <span className="text-[#D4AF37] text-[9px] font-bold tracking-[0.5em] uppercase block mb-6">
              Signature Experience
            </span>
            <h2 className="text-3xl lg:text-5xl font-extralight text-white/90 mb-6 tracking-tight leading-tight">
              The Abhyanga <br />
              <span className="italic text-[#D4AF37]/60">Restoration</span>
            </h2>
            <p className="text-white/30 text-sm font-light leading-[1.9] mb-8 max-w-md">
              Our signature 90-minute Ayurvedic full-body massage uses warm, Dosha-specific medicated oils 
              to dislodge toxins, stimulate lymphatic drainage, and induce a state of profound relaxation. 
              This is not just a massageâ€”it's a reset.
            </p>
            <div className="flex items-center gap-8 mb-10">
              <div>
                <p className="text-[#D4AF37] text-2xl font-extralight">â‚¹3,499</p>
                <p className="text-white/20 text-[10px] tracking-[0.2em] uppercase">Per Session</p>
              </div>
              <div className="w-[1px] h-12 bg-white/[0.06]" />
              <div>
                <p className="text-white/60 text-2xl font-extralight">90</p>
                <p className="text-white/20 text-[10px] tracking-[0.2em] uppercase">Minutes</p>
              </div>
            </div>
            <button
              onClick={onBookNow}
              className="group inline-flex items-center gap-3 bg-[#D4AF37] text-[#0a0a0a] px-10 py-4 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-[#c9a432] transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,175,55,0.2)]"
            >
              Book This Ritual
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedRitual;
import React from 'react';
import { Leaf, Instagram, Facebook, Linkedin, ArrowRight } from 'lucide-react';
import { DETAILED_SERVICES } from './data';

interface FooterSectionProps {
  scrollTo: (id: string) => void;
  onOpenDetail: (service: any) => void;
  onShowToast: (title: string, msg: string) => void;
}

const FooterSection: React.FC<FooterSectionProps> = ({ scrollTo, onOpenDetail, onShowToast }) => {
  const handleService = (name: string) => {
    const map: Record<string, string> = {
      'Ayurvedic Abhyanga': 'abhyanga',
      'Deep Tissue Release': 'deeptissue',
      'Potli Pain Relief': 'potli',
      'Prenatal Care': 'prenatal',
      'Luxe Spa Manicure': 'manicure',
      'Velvet Sole Pedicure': 'pedicure',
      'Organic Glow Facial': 'facial',
      'Aromatherapy Bliss': 'aromatherapy',
      'Sports Recovery': 'sports'
    };
    const serviceId = map[name];
    if (serviceId) {
      const service = DETAILED_SERVICES.find(s => s.id === serviceId);
      if (service) onOpenDetail(service);
    }
  };

  const handleCompany = (name: string) => {
    if (name === 'Our Philosophy') scrollTo('philosophy');
    else if (name === 'Contact Us') scrollTo('contact');
    else if (name === 'Our Team') scrollTo('specialists');
    else {
      onShowToast('Coming Soon', `${name} will be available soon.`);
    }
  };

  const handleSocial = (platform: string) => {
    onShowToast(`${platform}`, `Opening ${platform} profile...`);
  };

  return (
    <footer className="bg-[#0a0a0a] text-white/40 relative">
      {/* Main Footer */}
      <div className="max-w-[1400px] mx-auto px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div
              className="flex items-center gap-3 mb-8 cursor-pointer group"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <Leaf className="w-6 h-6 text-[#D4AF37]" />
              <span className="text-xl font-light text-white/80 tracking-[0.3em] uppercase">
                Restore<span className="font-semibold text-[#D4AF37]">Rover</span>
              </span>
            </div>
            <p className="text-sm font-light leading-[1.8] mb-8 max-w-sm">
              Premium Ayurvedic & Physiotherapy wellness, delivered to your doorstep by certified medical professionals. Luxury redefined.
            </p>
            <div className="flex gap-5">
              {[
                { icon: Instagram, name: 'Instagram' },
                { icon: Facebook, name: 'Facebook' },
                { icon: Linkedin, name: 'LinkedIn' }
              ].map(({ icon: Icon, name }) => (
                <button
                  key={name}
                  onClick={() => handleSocial(name)}
                  className="w-10 h-10 border border-white/[0.06] flex items-center justify-center hover:border-[#D4AF37]/30 hover:text-[#D4AF37] transition-all duration-500"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white/70 text-[10px] font-bold uppercase tracking-[0.3em] mb-8">Services</h4>
            <ul className="space-y-4">
              {['Ayurvedic Abhyanga', 'Deep Tissue Release', 'Organic Glow Facial', 'Luxe Spa Manicure', 'Velvet Sole Pedicure', 'Aromatherapy Bliss', 'Sports Recovery'].map(s => (
                <li key={s}>
                  <button
                    onClick={() => handleService(s)}
                    className="text-sm font-light hover:text-[#D4AF37] transition-colors duration-300 text-left"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white/70 text-[10px] font-bold uppercase tracking-[0.3em] mb-8">Company</h4>
            <ul className="space-y-4">
              {['Our Philosophy', 'Our Team', 'Gift Cards', 'Therapist Careers', 'Press & Media', 'Contact Us'].map(s => (
                <li key={s}>
                  <button
                    onClick={() => handleCompany(s)}
                    className="text-sm font-light hover:text-[#D4AF37] transition-colors duration-300 text-left"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white/70 text-[10px] font-bold uppercase tracking-[0.3em] mb-8">Contact</h4>
            <div className="space-y-4 text-sm font-light">
              <p>+91 98765 43210</p>
              <p>hello@restorerover.com</p>
              <p className="leading-relaxed">
                12th Floor, One BKC<br />
                Bandra Kurla Complex<br />
                Mumbai 400051
              </p>
            </div>
            <div className="mt-8">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/20 mb-2">Hours</p>
              <p className="text-sm font-light">Mon â€“ Sun: 7AM â€“ 10PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/[0.04]">
        <div className="max-w-[1400px] mx-auto px-8 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-white/20 font-light tracking-wider">
            Â© {new Date().getFullYear()} RestoreRover LLC. All rights reserved.
          </p>
          <div className="flex gap-8">
            {['Privacy Policy', 'Terms of Service', 'Cookie Preferences'].map(link => (
              <button
                key={link}
                onClick={() => onShowToast('Legal', `${link} page coming soon.`)}
                className="text-[11px] text-white/20 hover:text-[#D4AF37]/50 transition-colors font-light tracking-wider"
              >
                {link}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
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
    <section ref={ref} className="py-20 bg-[#FAF7F2] overflow-hidden">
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
          <span className="font-extralight tracking-wide">Beyond Relaxation.</span>
          <br />
          <span className="italic font-light text-[#D4AF37]/80 tracking-normal">Real Recovery.</span>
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
import React from 'react';
import { Leaf, Award, Clock, Heart } from 'lucide-react';
import { useScrollAnimation } from './useScrollAnimation';

const IntroSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-32 bg-[#FAF7F2] relative overflow-hidden">
      {/* Subtle texture */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, #1a1a1a 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />

      <div ref={ref} className="max-w-[1000px] mx-auto px-8 text-center relative z-10">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <p className="text-2xl md:text-3xl font-extralight text-[#1a1a1a]/70 leading-[1.8] mb-16">
            We believe wellness is not a luxuryâ€”it's a <span className="text-[#D4AF37] italic">birthright</span>. 
            Our certified practitioners bring clinical-grade Ayurvedic and physiotherapy treatments 
            to the sanctuary of your home.
          </p>
        </div>

        <div className={`grid grid-cols-2 md:grid-cols-4 gap-12 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {[
            { icon: Leaf, label: 'Organic Oils', sub: 'Cold-pressed, Kerala' },
            { icon: Award, label: 'Certified', sub: 'Medical professionals' },
            { icon: Clock, label: 'At Your Time', sub: '7AM â€“ 10PM daily' },
            { icon: Heart, label: 'Personalized', sub: 'Dosha-based care' }
          ].map((item, i) => (
            <div key={i} className="group text-center">
              <div className="w-14 h-14 mx-auto mb-4 border border-[#1a1a1a]/5 flex items-center justify-center group-hover:border-[#D4AF37]/30 group-hover:bg-[#D4AF37]/5 transition-all duration-500">
                <item.icon className="w-5 h-5 text-[#D4AF37]/60 group-hover:text-[#D4AF37] transition-colors" />
              </div>
              <p className="text-sm font-light text-[#1a1a1a]/70 mb-1">{item.label}</p>
              <p className="text-[10px] text-[#1a1a1a]/30 tracking-wider uppercase">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
import React from 'react';
import { CheckCircle, Crown, ArrowRight } from 'lucide-react';
import { MEMBERSHIP_PLANS } from './data';
import { useScrollAnimation } from './useScrollAnimation';

interface MembershipsSectionProps {
  onSelectPlan: (plan: any) => void;
}

const MembershipsSection: React.FC<MembershipsSectionProps> = ({ onSelectPlan }) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="memberships" className="py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[#D4AF37]/[0.02] rounded-full blur-[200px]" />
      
      {/* Decorative grid lines */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: 'linear-gradient(rgba(212,175,55,1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,1) 1px, transparent 1px)',
        backgroundSize: '100px 100px'
      }} />

      <div ref={ref} className="max-w-[1400px] mx-auto px-8 relative z-10">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-[#D4AF37] text-[10px] font-semibold tracking-[0.5em] uppercase block mb-6">
            Membership
          </span>
          <h2 className="text-4xl md:text-5xl font-extralight text-white/90 mb-6 tracking-tight">
            Wellness <span className="italic text-[#D4AF37]/70">Subscriptions</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto mb-8" />
          <p className="text-white/30 max-w-xl mx-auto font-light leading-relaxed">
            Consistency is the key to true restoration. Choose a plan that honors your commitment to self-care.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MEMBERSHIP_PLANS.map((plan, i) => (
            <div
              key={i}
              className={`relative group transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'} ${
                plan.popular 
                  ? 'bg-gradient-to-b from-[#D4AF37]/10 to-transparent border border-[#D4AF37]/30' 
                  : 'bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12]'
              } p-8 transition-all duration-500 hover:-translate-y-2`}
              style={{ transitionDelay: `${200 + i * 100}ms` }}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#D4AF37] text-[#0a0a0a] text-[9px] font-bold px-5 py-1.5 tracking-[0.2em] uppercase flex items-center gap-1.5">
                  <Crown className="w-3 h-3" /> Best Value
                </div>
              )}

              <div className="text-center mb-8 pt-4">
                <h3 className="text-lg font-light text-white/90 mb-4 tracking-wide">{plan.title}</h3>
                <div className="mb-2">
                  <span className="text-3xl font-extralight text-[#D4AF37]">{plan.price}</span>
                  <span className="text-white/20 text-xs ml-1">{plan.period}</span>
                </div>
                <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-medium">{plan.frequency}</p>
              </div>

              <p className="text-white/30 text-sm font-light leading-relaxed mb-8 text-center">
                {plan.description}
              </p>

              <div className="w-full h-[1px] bg-white/[0.06] mb-8" />

              <ul className="space-y-4 mb-10">
                {plan.features.map((f, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-white/50 font-light">
                    <CheckCircle className="w-4 h-4 text-[#D4AF37]/60 flex-shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => onSelectPlan({ ...plan, type: 'subscription' })}
                className={`w-full py-4 text-[10px] font-bold uppercase tracking-[0.25em] transition-all duration-500 group/btn flex items-center justify-center gap-2 ${
                  plan.popular
                    ? 'bg-[#D4AF37] text-[#0a0a0a] hover:bg-[#c9a432] hover:shadow-[0_0_40px_rgba(212,175,55,0.2)]'
                    : 'border border-white/10 text-white/60 hover:text-[#D4AF37] hover:border-[#D4AF37]/30'
                }`}
              >
                Choose Plan
                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MembershipsSection;
import React, { useState, useRef, useEffect } from 'react';
import { Leaf, Menu, X, User, LogOut, ChevronDown } from 'lucide-react';
import { NAV_LINKS } from './data';
import { useAuth } from '@/contexts/AuthContext';

interface NavigationProps {
  isScrolled: boolean;
  onBookNow: () => void;
  scrollTo: (id: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ isScrolled, onBookNow, scrollTo }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, isAuthenticated, logout, isAdmin } = useAuth();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
  };

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-1000 ease-out ${isScrolled
        ? 'bg-[#0a0a0a]/80 backdrop-blur-2xl shadow-[0_1px_0_rgba(212,175,55,0.1)] py-4'
        : 'bg-transparent py-8'
        }`}>
        <div className="max-w-[1400px] mx-auto px-8 flex justify-between items-center">
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="relative">
              <Leaf className="w-7 h-7 text-[#D4AF37] group-hover:rotate-12 transition-transform duration-500" />
              <div className="absolute inset-0 bg-[#D4AF37]/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="text-2xl font-light text-white/90 tracking-[0.35em] uppercase">
              Restore<span className="font-semibold text-[#D4AF37]">Rover</span>
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-10">
            {NAV_LINKS.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-[11px] font-medium uppercase tracking-[0.25em] text-white/60 hover:text-[#D4AF37] transition-all duration-500 relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-[#D4AF37] transition-all duration-500 group-hover:w-full" />
              </button>
            ))}
            {!isAdmin && (
              <button
                onClick={onBookNow}
                className="ml-4 bg-transparent border border-[#D4AF37]/40 text-[#D4AF37] px-8 py-2.5 text-[11px] font-semibold uppercase tracking-[0.25em] hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-all duration-500 hover:shadow-[0_0_30px_rgba(212,175,55,0.2)]"
              >
                Reserve
              </button>
            )}

            {/* Auth Button */}
            {isAuthenticated ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 text-white/60 hover:text-[#D4AF37] transition-colors"
                >
                  <div className="w-8 h-8 bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] text-xs font-semibold">
                    {user?.name.charAt(0).toUpperCase()}
                  </div>
                  <ChevronDown className={`w-3 h-3 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {dropdownOpen && (
                  <div
                    className="absolute right-0 top-12 w-52 bg-[#0a0a0a] border border-white/[0.08] shadow-2xl z-50"
                    style={{ animation: 'fadeInUp 0.2s ease-out' }}
                  >
                    <div className="px-4 py-3 border-b border-white/[0.04]">
                      <p className="text-sm text-white/80 font-light truncate">{user?.name}</p>
                      <p className="text-[10px] text-white/30 truncate">{user?.email}</p>
                    </div>
                    <div className="py-1">
                      {isAdmin ? (
                        <a
                          href="/admin"
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-white/50 font-light hover:bg-white/[0.04] hover:text-[#D4AF37] transition-colors"
                        >
                          <User className="w-4 h-4" /> Admin Panel
                        </a>
                      ) : (
                        <a
                          href="/profile"
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-white/50 font-light hover:bg-white/[0.04] hover:text-[#D4AF37] transition-colors"
                        >
                          <User className="w-4 h-4" /> My Profile
                        </a>
                      )}
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-white/50 font-light hover:bg-white/[0.04] hover:text-red-400 transition-colors"
                      >
                        <LogOut className="w-4 h-4" /> Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <a
                href="/login"
                className="text-[11px] font-medium uppercase tracking-[0.25em] text-white/60 hover:text-[#D4AF37] transition-all duration-500"
              >
                Sign In
              </a>
            )}
          </div>

          <button
            className="lg:hidden text-white/80 hover:text-[#D4AF37] transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-[45] bg-[#0a0a0a]/98 backdrop-blur-3xl transition-all duration-700 lg:hidden flex flex-col items-center justify-center gap-8 ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}>
        <button className="absolute top-6 right-8 text-white/60 hover:text-[#D4AF37]" onClick={() => setMobileOpen(false)}>
          <X className="w-7 h-7" />
        </button>
        {NAV_LINKS.map((item, i) => (
          <button
            key={item}
            onClick={() => { scrollTo(item.toLowerCase()); setMobileOpen(false); }}
            className="text-2xl font-light text-white/70 hover:text-[#D4AF37] tracking-[0.2em] uppercase transition-all duration-500"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            {item}
          </button>
        ))}
        {!isAdmin && (
          <button
            onClick={() => { onBookNow(); setMobileOpen(false); }}
            className="mt-4 border border-[#D4AF37]/40 text-[#D4AF37] px-12 py-4 text-sm font-semibold uppercase tracking-[0.25em] hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-all duration-500"
          >
            Reserve Now
          </button>
        )}

        {/* Mobile auth */}
        <div className="mt-4">
          {isAuthenticated ? (
            <div className="flex flex-col items-center gap-4">
              {isAdmin ? (
                <a href="/admin" className="text-white/50 text-sm hover:text-[#D4AF37] transition-colors flex items-center gap-2">
                  <User className="w-4 h-4" /> Admin Panel
                </a>
              ) : (
                <a href="/profile" className="text-white/50 text-sm hover:text-[#D4AF37] transition-colors flex items-center gap-2">
                  <User className="w-4 h-4" /> My Profile
                </a>
              )}
              <button onClick={() => { logout(); setMobileOpen(false); }} className="text-white/30 text-sm hover:text-red-400 transition-colors flex items-center gap-2">
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          ) : (
            <a href="/login" className="text-[#D4AF37] text-sm font-semibold uppercase tracking-[0.2em]">
              Sign In
            </a>
          )}
        </div>
      </div>
    </>
  );
};

export default Navigation;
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
                We realized that genuine wellness isn't a commodityâ€”it requires medical oversight, 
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
import React, { useState } from 'react';
import { ArrowRight, Sparkles, RotateCcw } from 'lucide-react';
import { RITUAL_QUESTIONS, DETAILED_SERVICES, ServiceType } from './data';
import { useScrollAnimation } from './useScrollAnimation';

interface RitualBuilderProps {
  onOpenDetail: (service: ServiceType) => void;
  onBookNow: () => void;
}

function getRecommendations(answers: string[]): ServiceType[] {
  const concern = answers[0] || '';
  const energy = answers[1] || '';
  const intensity = answers[2] || '';

  let scores: Record<string, number> = {};
  DETAILED_SERVICES.forEach(s => { scores[s.id] = 0; });

  // Concern-based scoring
  if (concern === 'Chronic Pain') { scores['deeptissue'] += 3; scores['potli'] += 3; scores['sports'] += 1; }
  if (concern === 'Stress & Anxiety') { scores['aromatherapy'] += 3; scores['abhyanga'] += 2; scores['facial'] += 1; }
  if (concern === 'Skin Care') { scores['facial'] += 3; scores['manicure'] += 2; scores['pedicure'] += 1; }
  if (concern === 'Athletic Recovery') { scores['sports'] += 3; scores['deeptissue'] += 2; scores['potli'] += 1; }
  if (concern === 'General Wellness') { scores['abhyanga'] += 2; scores['aromatherapy'] += 2; scores['facial'] += 1; scores['pedicure'] += 1; }
  if (concern === 'Prenatal Care') { scores['prenatal'] += 5; }

  // Energy-based
  if (energy === 'Exhausted & Depleted') { scores['abhyanga'] += 2; scores['aromatherapy'] += 2; }
  if (energy === 'High but Tense') { scores['deeptissue'] += 2; scores['sports'] += 1; }

  // Intensity-based
  if (intensity === 'Gentle & Soothing') { scores['aromatherapy'] += 2; scores['prenatal'] += 1; scores['manicure'] += 1; }
  if (intensity === 'Deep & Firm') { scores['deeptissue'] += 2; scores['potli'] += 2; scores['sports'] += 1; }

  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const topIds = sorted.slice(0, 3).map(([id]) => id);
  return DETAILED_SERVICES.filter(s => topIds.includes(s.id));
}

const RitualBuilder: React.FC<RitualBuilderProps> = ({ onOpenDetail, onBookNow }) => {
  const { ref, isVisible } = useScrollAnimation();
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [started, setStarted] = useState(false);

  const handleAnswer = (option: string) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);
    if (currentQ < RITUAL_QUESTIONS.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setShowResults(true);
    }
  };

  const reset = () => {
    setCurrentQ(0);
    setAnswers([]);
    setShowResults(false);
    setStarted(false);
  };

  const recommendations = showResults ? getRecommendations(answers) : [];

  return (
    <section className="py-32 bg-[#FAF7F2] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#8B9D83]/[0.04] rounded-full blur-[150px]" />

      <div ref={ref} className="max-w-[800px] mx-auto px-8 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-[#D4AF37] text-[10px] font-semibold tracking-[0.5em] uppercase block mb-6">
            Personalized
          </span>
          <h2 className="text-4xl md:text-5xl font-extralight text-[#1a1a1a] mb-6 tracking-tight">
            Find your <span className="italic text-[#8B9D83]">ritual</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto mb-8" />
          <p className="text-[#1a1a1a]/40 font-light">
            Answer a few questions and we'll recommend the perfect treatment for you.
          </p>
        </div>

        {!started && !showResults && (
          <div className="text-center">
            <button
              onClick={() => setStarted(true)}
              className="group inline-flex items-center gap-3 bg-[#1a1a1a] text-white px-12 py-5 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-all duration-500"
            >
              <Sparkles className="w-4 h-4" />
              Begin Assessment
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}

        {started && !showResults && (
          <div className="bg-white/60 backdrop-blur-sm border border-[#1a1a1a]/5 p-12">
            {/* Progress */}
            <div className="flex gap-2 mb-10">
              {RITUAL_QUESTIONS.map((_, i) => (
                <div key={i} className={`h-[2px] flex-1 transition-all duration-500 ${i <= currentQ ? 'bg-[#D4AF37]' : 'bg-[#1a1a1a]/10'}`} />
              ))}
            </div>

            <p className="text-[10px] text-[#D4AF37] uppercase tracking-[0.3em] font-semibold mb-4">
              Question {currentQ + 1} of {RITUAL_QUESTIONS.length}
            </p>
            <h3 className="text-2xl font-light text-[#1a1a1a] mb-10 tracking-tight">
              {RITUAL_QUESTIONS[currentQ].question}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {RITUAL_QUESTIONS[currentQ].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(opt)}
                  className="text-left p-5 border border-[#1a1a1a]/10 hover:border-[#D4AF37]/40 hover:bg-[#D4AF37]/5 transition-all duration-300 group"
                >
                  <span className="text-sm text-[#1a1a1a]/70 group-hover:text-[#1a1a1a] font-light transition-colors">
                    {opt}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {showResults && (
          <div className="space-y-8">
            <div className="text-center mb-12">
              <div className="w-16 h-16 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-7 h-7 text-[#D4AF37]" />
              </div>
              <h3 className="text-2xl font-light text-[#1a1a1a] mb-3">Your Personalized Recommendations</h3>
              <p className="text-[#1a1a1a]/40 text-sm font-light">Based on your responses, we recommend these rituals:</p>
            </div>

            {recommendations.map((s, i) => (
              <div
                key={s.id}
                className="flex flex-col sm:flex-row gap-6 bg-white/60 backdrop-blur-sm border border-[#1a1a1a]/5 p-6 hover:border-[#D4AF37]/20 transition-all duration-500 group cursor-pointer"
                onClick={() => onOpenDetail(s)}
              >
                <img src={s.image} alt={s.title} className="w-full sm:w-40 h-32 object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700" />
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] bg-[#D4AF37]/10 text-[#D4AF37] px-3 py-1 font-bold tracking-wider uppercase">
                      #{i + 1} Match
                    </span>
                    {s.isNew && <span className="text-[9px] bg-[#1a1a1a] text-white px-3 py-1 font-bold tracking-wider uppercase">New</span>}
                  </div>
                  <h4 className="text-lg font-light text-[#1a1a1a] group-hover:text-[#D4AF37] transition-colors">{s.title}</h4>
                  <p className="text-[#1a1a1a]/40 text-sm font-light">{s.shortDesc}</p>
                  <div className="flex items-center gap-4 text-[10px] text-[#1a1a1a]/30 tracking-wider uppercase">
                    <span>{s.duration}</span>
                    <span className="w-1 h-1 bg-[#D4AF37]/30 rounded-full" />
                    <span className="text-[#D4AF37] font-semibold">{s.price}</span>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <button
                onClick={onBookNow}
                className="bg-[#D4AF37] text-[#0a0a0a] px-10 py-4 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-[#c9a432] transition-all duration-500"
              >
                Book Now
              </button>
              <button
                onClick={reset}
                className="flex items-center justify-center gap-2 border border-[#1a1a1a]/10 text-[#1a1a1a]/50 px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.25em] hover:text-[#1a1a1a] hover:border-[#1a1a1a]/20 transition-all duration-500"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Retake
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default RitualBuilder;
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
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/40 via-transparent to-transparent" />
        
        {/* Floating price */}
        <div className={`absolute bottom-8 ${isEven ? 'right-8' : 'left-8'} bg-white/10 backdrop-blur-xl border border-white/20 px-6 py-3`}>
          <span className="text-white text-xs tracking-[0.2em] uppercase font-light">{service.duration}</span>
          <span className="mx-4 text-white/30">|</span>
          <span className="text-[#D4AF37] font-semibold tracking-wider">{service.price}</span>
        </div>
      </div>

      {/* Content */}
      <div className="w-full lg:w-1/2 bg-[#FAF7F2] flex items-center">
        <div className="p-12 lg:p-20 space-y-8 max-w-xl">
          <div>
            <span className="text-[#D4AF37] text-[9px] font-bold tracking-[0.4em] uppercase block mb-4">
              {service.category || 'Ritual'} {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="text-3xl lg:text-4xl font-light text-[#1a1a1a] tracking-tight leading-tight">
              {service.title}
            </h3>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-[#1a1a1a] font-semibold text-[10px] uppercase tracking-[0.3em] mb-3 flex items-center gap-2">
                <Info className="w-3.5 h-3.5 text-[#D4AF37]" /> The Experience
              </h4>
              <p className="text-[#1a1a1a]/50 text-sm leading-[1.8] font-light">{service.description}</p>
            </div>

            <div>
              <h4 className="text-[#1a1a1a] font-semibold text-[10px] uppercase tracking-[0.3em] mb-3 flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-[#D4AF37]" /> The Method
              </h4>
              <p className="text-[#1a1a1a]/50 text-sm leading-[1.8] font-light">{service.howItWorks}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {service.benefits.map((b, i) => (
              <span key={i} className="text-[10px] text-[#1a1a1a]/40 border border-[#1a1a1a]/10 px-4 py-1.5 tracking-wider uppercase">
                {b}
              </span>
            ))}
          </div>

          <button
            onClick={() => onOpenDetail(service)}
            className="group/btn inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#1a1a1a] hover:text-[#D4AF37] transition-colors duration-500"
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
    <section id="rituals" className="bg-[#FAF7F2]">
      {/* Section Header */}
      <div ref={ref} className={`py-32 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <span className="text-[#D4AF37] text-[10px] font-semibold tracking-[0.5em] uppercase block mb-6">
          The Art of Healing
        </span>
        <h2 className="text-4xl md:text-6xl font-extralight text-[#1a1a1a] mb-6 tracking-tight">
          Each ritual, <span className="italic text-[#8B9D83]">a ceremony</span>
        </h2>
        <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto mb-8" />
        <p className="text-[#1a1a1a]/40 max-w-xl mx-auto font-light">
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
    <section id="services" className="py-32 bg-[#FAF7F2] relative overflow-hidden">
      {/* Subtle organic shape */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#D4AF37]/[0.03] rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-[#8B9D83]/[0.05] rounded-full blur-3xl" />

      <div ref={ref} className="max-w-[1400px] mx-auto px-8">
        {/* Section Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-[#D4AF37] text-[10px] font-semibold tracking-[0.5em] uppercase block mb-6">
            Our Offerings
          </span>
          <h2 className="text-4xl md:text-5xl font-light text-[#1a1a1a] mb-6 tracking-tight">
            Therapeutic <span className="italic text-[#8B9D83]">Rituals</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto mb-8" />
          <p className="text-[#1a1a1a]/50 max-w-xl mx-auto font-light leading-relaxed">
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
                  ? 'bg-[#1a1a1a] text-white'
                  : 'bg-transparent text-[#1a1a1a]/40 hover:text-[#1a1a1a]/70 border border-[#1a1a1a]/10 hover:border-[#1a1a1a]/20'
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Price badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 text-[10px] font-bold text-[#1a1a1a] tracking-wider">
                  {s.price}
                </div>

                {/* New badge */}
                {s.isNew && (
                  <div className="absolute top-4 left-4 bg-[#D4AF37] px-3 py-1 text-[9px] font-bold text-[#0a0a0a] tracking-[0.2em] uppercase">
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
                  <h3 className="text-lg font-light text-[#1a1a1a] group-hover:text-[#D4AF37] transition-colors duration-500 tracking-wide">
                    {s.title}
                  </h3>
                  <ArrowRight className="w-4 h-4 text-[#1a1a1a]/20 group-hover:text-[#D4AF37] group-hover:translate-x-1 transition-all duration-500" />
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[10px] text-[#1a1a1a]/40 tracking-[0.2em] uppercase font-medium">{s.duration}</span>
                  <span className="w-1 h-1 bg-[#D4AF37]/40 rounded-full" />
                  <span className="text-[10px] text-[#1a1a1a]/40 tracking-[0.2em] uppercase font-medium">{s.category}</span>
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
import React from 'react';

interface WaveDividerProps {
  from?: string;
  to?: string;
  flip?: boolean;
}

const WaveDivider: React.FC<WaveDividerProps> = ({ from = '#FAF7F2', to = '#0a0a0a', flip = false }) => {
  return (
    <div className={`relative w-full overflow-hidden ${flip ? 'rotate-180' : ''}`} style={{ marginTop: '-1px', marginBottom: '-1px' }}>
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block"
        preserveAspectRatio="none"
      >
        <path
          d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z"
          fill={to}
        />
        <path
          d="M0,80 C360,40 720,100 1080,60 C1260,40 1380,70 1440,80 L1440,120 L0,120 Z"
          fill={to}
          opacity="0.5"
        />
      </svg>
    </div>
  );
};

export default WaveDivider;