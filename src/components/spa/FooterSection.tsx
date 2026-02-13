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
              <p className="text-sm font-light">Mon – Sun: 7AM – 10PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/[0.04]">
        <div className="max-w-[1400px] mx-auto px-8 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-white/20 font-light tracking-wider">
            © {new Date().getFullYear()} RestoreRover LLC. All rights reserved.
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
