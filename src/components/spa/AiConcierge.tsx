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
        className={`fixed bottom-8 right-8 z-40 bg-[#081912] text-[#D4AF37] p-4 shadow-2xl hover:scale-105 transition-all duration-300 border border-[#D4AF37]/20 hover:border-[#D4AF37]/40 ${isOpen ? 'opacity-0 pointer-events-none scale-90' : 'opacity-100 scale-100'}`}
      >
        <Sparkles className="w-6 h-6" />
      </button>

      <div
        ref={chatContainerRef}
        className={`fixed bottom-8 right-8 z-50 w-80 md:w-96 bg-[#0F2B22] shadow-2xl overflow-hidden transition-all duration-500 origin-bottom-right border border-[#E6F0EA]/5 flex flex-col ${
          isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-10 pointer-events-none'
        }`}
        style={{ maxHeight: '550px', height: '480px' }}
      >
        <div className="bg-[#081912] p-5 flex justify-between items-center flex-shrink-0">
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
                  ? 'bg-[#081912] text-white/80 rounded-t-lg rounded-bl-lg'
                  : 'bg-[#0B231C]/[0.04] text-[#E6F0EA]/70 rounded-t-lg rounded-br-lg border border-[#E6F0EA]/5'
              }`}>
                {m.text}
              </div>
              {m.action && (
                <button
                  onClick={m.action.h}
                  className="mt-2 text-[9px] bg-[#D4AF37] text-[#081912] px-4 py-2 font-bold uppercase tracking-[0.2em] hover:bg-[#c9a432] transition-colors"
                >
                  {m.action.t}
                </button>
              )}
            </div>
          ))}
          {isTyping && (
            <div className="flex items-start">
              <div className="bg-[#0B231C]/[0.04] border border-[#E6F0EA]/5 p-3 rounded-t-lg rounded-br-lg flex gap-1.5">
                <span className="w-1.5 h-1.5 bg-[#0B231C]/20 rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-[#0B231C]/20 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                <span className="w-1.5 h-1.5 bg-[#0B231C]/20 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <form onSubmit={handleSend} className="p-3 bg-[#14372C] border-t border-[#E6F0EA]/5 flex gap-2 flex-shrink-0">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask concierge..."
            className="flex-1 bg-[#0F2B22] px-4 py-2.5 text-sm font-light focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/30 border border-[#E6F0EA]/5"
          />
          <button type="submit" className="bg-[#081912] text-[#D4AF37] p-2.5 hover:bg-[#D4AF37] hover:text-[#081912] transition-all duration-300">
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </>
  );
};

export default AiConcierge;
