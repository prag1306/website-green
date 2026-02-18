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
    <section className="py-32 bg-[#0F2B22] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#7CDEAB]/[0.04] rounded-full blur-[150px]" />

      <div ref={ref} className="max-w-[800px] mx-auto px-8 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-[#D4AF37] text-[10px] font-semibold tracking-[0.5em] uppercase block mb-6">
            Personalized
          </span>
          <h2 className="text-4xl md:text-5xl font-extralight text-[#E6F0EA] mb-6 tracking-tight">
            Find your <span className="italic text-[#7CDEAB]">ritual</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto mb-8" />
          <p className="text-[#E6F0EA]/40 font-light">
            Answer a few questions and we'll recommend the perfect treatment for you.
          </p>
        </div>

        {!started && !showResults && (
          <div className="text-center">
            <button
              onClick={() => setStarted(true)}
              className="group inline-flex items-center gap-3 bg-[#0B231C] text-white px-12 py-5 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-[#D4AF37] hover:text-[#081912] transition-all duration-500"
            >
              <Sparkles className="w-4 h-4" />
              Begin Assessment
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}

        {started && !showResults && (
          <div className="bg-[#081912]/40 backdrop-blur-sm border border-[#E6F0EA]/5 p-12">
            {/* Progress */}
            <div className="flex gap-2 mb-10">
              {RITUAL_QUESTIONS.map((_, i) => (
                <div key={i} className={`h-[2px] flex-1 transition-all duration-500 ${i <= currentQ ? 'bg-[#D4AF37]' : 'bg-[#0B231C]/10'}`} />
              ))}
            </div>

            <p className="text-[10px] text-[#D4AF37] uppercase tracking-[0.3em] font-semibold mb-4">
              Question {currentQ + 1} of {RITUAL_QUESTIONS.length}
            </p>
            <h3 className="text-2xl font-light text-[#E6F0EA] mb-10 tracking-tight">
              {RITUAL_QUESTIONS[currentQ].question}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {RITUAL_QUESTIONS[currentQ].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(opt)}
                  className="text-left p-5 border border-[#E6F0EA]/10 hover:border-[#D4AF37]/40 hover:bg-[#D4AF37]/5 transition-all duration-300 group"
                >
                  <span className="text-sm text-[#E6F0EA]/70 group-hover:text-[#E6F0EA] font-light transition-colors">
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
              <h3 className="text-2xl font-light text-[#E6F0EA] mb-3">Your Personalized Recommendations</h3>
              <p className="text-[#E6F0EA]/40 text-sm font-light">Based on your responses, we recommend these rituals:</p>
            </div>

            {recommendations.map((s, i) => (
              <div
                key={s.id}
                className="flex flex-col sm:flex-row gap-6 bg-[#081912]/40 backdrop-blur-sm border border-[#E6F0EA]/5 p-6 hover:border-[#D4AF37]/20 transition-all duration-500 group cursor-pointer"
                onClick={() => onOpenDetail(s)}
              >
                <img src={s.image} alt={s.title} className="w-full sm:w-40 h-32 object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700" />
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] bg-[#D4AF37]/10 text-[#D4AF37] px-3 py-1 font-bold tracking-wider uppercase">
                      #{i + 1} Match
                    </span>
                    {s.isNew && <span className="text-[9px] bg-[#0B231C] text-white px-3 py-1 font-bold tracking-wider uppercase">New</span>}
                  </div>
                  <h4 className="text-lg font-light text-[#E6F0EA] group-hover:text-[#D4AF37] transition-colors">{s.title}</h4>
                  <p className="text-[#E6F0EA]/40 text-sm font-light">{s.shortDesc}</p>
                  <div className="flex items-center gap-4 text-[10px] text-[#E6F0EA]/30 tracking-wider uppercase">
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
                className="bg-[#D4AF37] text-[#081912] px-10 py-4 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-[#c9a432] transition-all duration-500"
              >
                Book Now
              </button>
              <button
                onClick={reset}
                className="flex items-center justify-center gap-2 border border-[#E6F0EA]/10 text-[#E6F0EA]/50 px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.25em] hover:text-[#E6F0EA] hover:border-[#E6F0EA]/20 transition-all duration-500"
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
