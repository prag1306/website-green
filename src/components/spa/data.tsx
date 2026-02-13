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
    id: 'abhyanga', title: "Ayurvedic Abhyanga", price: "₹3,499", duration: "90 Min",
    shortDesc: "Traditional full-body warm oil massage to drain lymphatics and restore inner balance.",
    description: "Abhyanga is a synchronized full-body massage using warm, medicated oils specific to your Dosha (body type). It dislodges toxins and induces deep relaxation.",
    howItWorks: "Rhythmic strokes stimulate blood flow and drain the lymphatic system. Warm herbal oil penetrates deep tissues, lubricating joints.",
    benefits: ["Detoxifies body", "Improves circulation", "Nourishes skin", "Calms nervous system"],
    image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80", icon: Leaf, category: "Massage"
  },
  {
    id: 'deeptissue', title: "Deep Tissue Release", price: "₹2,999", duration: "60 Min",
    shortDesc: "Targeted pressure to release chronic muscle tension performed by certified physios.",
    description: "Targets inner layers of muscles and connective tissues (fascia). Perfect for releasing chronic patterns of tension.",
    howItWorks: "Slow strokes and deep finger pressure break up scar tissue and muscle 'knots' that disrupt circulation.",
    benefits: ["Relieves chronic pain", "Breaks scar tissue", "Improves posture", "Increases motion"],
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80", icon: Activity, category: "Massage"
  },
  {
    id: 'manicure', title: "Luxe Spa Manicure", price: "₹1,599", duration: "60 Min",
    shortDesc: "Complete hand rejuvenation with aromatic soak, organic scrub, and reflexology massage.",
    description: "More than just nail care, this ritual restores the youthfulness of your hands. Includes an aromatic soak, organic scrub, cuticle care, and a reflexology-based hand massage.",
    howItWorks: "We begin with a warm soak to soften skin, followed by precision cuticle work. A sugar scrub exfoliates dead skin before a hydrating mask and massage seal in moisture.",
    benefits: ["Softens dry skin", "Improves circulation", "Nail health", "Relaxation"],
    image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&q=80", icon: Sparkles, isNew: true, category: "Beauty"
  },
  {
    id: 'pedicure', title: "Velvet Sole Pedicure", price: "₹1,899", duration: "75 Min",
    shortDesc: "Deep cleansing and relaxation ritual for tired, overworked feet.",
    description: "Treat your feet to the care they deserve. This extensive pedicure focuses on removing calluses, relieving tension in the arches, and restoring skin texture.",
    howItWorks: "Feet are soaked in Himalayan salt water. We use specialized files for callus removal, followed by a lower leg massage to drain fluid retention.",
    benefits: ["Removes calluses", "Relieves foot pain", "Reduces swelling", "Improves sleep"],
    image: "https://images.unsplash.com/photo-1519415387722-a1c3bbef716c?auto=format&fit=crop&q=80", icon: FootprintsIcon, isNew: true, category: "Beauty"
  },
  {
    id: 'facial', title: "Organic Glow Facial", price: "₹2,999", duration: "75 Min",
    shortDesc: "Customized botanical facial for luminous, radiant skin.",
    description: "A chemical-free facial using potent botanical extracts. Tailored to your skin type—whether dry, oily, or sensitive—to restore natural balance and glow.",
    howItWorks: "Double cleansing prepares the skin. Steam and extractions (if needed) clear pores. A lymphatic drainage face massage reduces puffiness before a nutrient-rich mask is applied.",
    benefits: ["Deep cleansing", "Anti-aging", "Reduces puffiness", "Skin hydration"],
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80", icon: SunIcon, isNew: true, category: "Facial"
  },
  {
    id: 'potli', title: "Potli Pain Relief", price: "₹3,299", duration: "75 Min",
    shortDesc: "Herbal pouch fomentation therapy for deep joint and muscle pain.",
    description: "Uses 'Potlis'—small cloth bags filled with dried herbs/sand—heated in medicated oils and pressed onto the body.",
    howItWorks: "Heated Potlis are rhythmically tapped over pain points. Heat penetrates deep to reduce inflammation.",
    benefits: ["Reduces inflammation", "Alleviates stiffness", "Good for arthritis", "Relieves spasms"],
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80", icon: SunIcon, category: "Ayurveda"
  },
  {
    id: 'aromatherapy', title: "Aromatherapy Bliss", price: "₹3,199", duration: "75 Min",
    shortDesc: "Essential oil blends to calm the nervous system and elevate mood.",
    description: "Combines Swedish massage with emotional healing of essential oils. Custom blends based on your mood.",
    howItWorks: "Essential oils are inhaled and absorbed. Aromatic molecules interact with the brain's limbic system to lower cortisol.",
    benefits: ["Reduces anxiety", "Improves sleep", "Boosts mood", "Enhances relaxation"],
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80", icon: Droplet, category: "Ayurveda"
  },
  {
    id: 'prenatal', title: "Prenatal Care", price: "₹2,699", duration: "60 Min",
    shortDesc: "Gentle, nurturing care for expectant mothers to reduce swelling and stress.",
    description: "Safe, nurturing massage for expectant mothers (post-1st trimester) using special positioning for comfort.",
    howItWorks: "Gentle, non-invasive techniques focus on stress areas like lower back and ankles to reduce water retention.",
    benefits: ["Reduces swelling", "Alleviates back pain", "Improves sleep", "Lowers stress"],
    image: "https://images.unsplash.com/photo-1531299204812-e6d44d9a185c?auto=format&fit=crop&q=80", icon: Heart, category: "Wellness"
  },
  {
    id: 'sports', title: "Sports Recovery", price: "₹2,899", duration: "60 Min",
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
    price: "₹12,000",
    period: "/ month",
    frequency: "4 Sessions / Month",
    description: "Begin your journey to consistent self-care. Ideal for stress relief and maintenance.",
    features: ["~15% Savings on services", "Rollover unused sessions", "Priority Scheduling", "Complimentary herbal tea kit"],
    popular: false
  },
  {
    title: "Quarterly Balance",
    price: "₹33,000",
    period: "/ quarter",
    frequency: "12 Sessions / 3 Months",
    description: "Build a lasting habit. Perfect for seasonal resets and addressing specific wellness goals.",
    features: ["1 Free Aromatherapy Session", "10% Product Discount", "Dedicated Therapist Choice", "Quarterly wellness assessment"],
    popular: false
  },
  {
    title: "Semiannual Harmony",
    price: "₹60,000",
    period: "/ 6 months",
    frequency: "24 Sessions / 6 Months",
    description: "Deep transformation. Ideal for long-term recovery, athletic training, or chronic pain management.",
    features: ["1 Free Deep Tissue Session", "Weekend Priority Slots", "Family Sharing (2 Users)", "Personalized wellness plan", "15% Product Discount"],
    popular: true
  },
  {
    title: "Annual Restoration",
    price: "₹1,50,000",
    period: "/ year",
    frequency: "60 Sessions / Year",
    description: "The ultimate commitment to your wellbeing. Complete health management for a full year.",
    features: ["1 Free Session Monthly (Any Type)", "All-Access (Any Service)", "Senior Therapist Access", "Complimentary Ayurveda Kit", "Family Sharing (4 Users)", "24/7 Concierge Support"],
    popular: false
  }
];

export const PHILOSOPHY_DATA = [
  { title: "Home Comfort", desc: "Skip the traffic. We transform your living room into a healing space with portable luxury tables and ambient aromatherapy." },
  { title: "Premium Oils", desc: "We use only organic, cold-pressed oils from Kerala infused with therapeutic grade botanicals—never synthetic fragrances." },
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
  { quote: "Elegant, punctual, and incredibly skilled. The attention to detail—from the oils to the music—is unmatched.", author: "Elena T.", service: "Aromatherapy", rating: 5 },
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
