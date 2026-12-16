import { useState } from 'react';
import { ArrowRight, Video } from 'lucide-react';

interface HeroSectionProps {
  onEnrollClick: () => void;
  onExploreTimetable: () => void;
}

const TRUST_FACTS = [
  {
    value: 'Grade 06 – 13',
    label: 'National ICT Syllabus (Junior, O/L & A/L)',
  },
  {
    value: '25 Districts',
    label: 'Live Islandwide Access Across Sri Lanka',
  },
  {
    value: '100% Live Zoom',
    label: 'Interactive Theory, Coding & Paper Drills',
  },
  {
    value: 'Replay + PDFs',
    label: 'Recorded Sessions & Structured Study Tutes',
  },
];

export default function HeroSection({ onEnrollClick, onExploreTimetable }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Core Proposition */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs sm:text-sm font-medium text-slate-600 mb-5 flex flex-wrap items-center gap-2">
                <span className="font-semibold text-[#172A5E]">Sri Lanka Islandwide</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>Live via Zoom</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>Grade 6 to G.C.E. A/L</span>
              </p>

              <h1
                className="font-['Outfit'] font-bold tracking-tight text-[#0F172A] leading-[1.08] max-w-2xl"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)', textWrap: 'balance' }}
              >
                Master ICT from Grade 6 to A/L, Live from Anywhere in Sri Lanka.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-[62ch]">
                Structured National Curriculum ICT classes conducted live via Zoom by educator{' '}
                <strong className="font-semibold text-slate-900">S.N. Vithoo</strong>. Build deep
                conceptual clarity in programming, databases, networking, and past-paper technique
                from the comfort of your home.
              </p>

              {/* Single Primary CTA + Clean Text Secondary Action */}
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={onEnrollClick}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#172A5E] hover:bg-[#13234E] active:translate-y-px rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
                >
                  <span>Enroll in a Zoom Batch</span>
                  <ArrowRight className="w-4 h-4 text-[#F59E0B]" />
                </button>

                <button
                  type="button"
                  onClick={onExploreTimetable}
                  className="inline-flex items-center gap-2 px-3 py-2.5 text-sm sm:text-base font-semibold text-[#172A5E] hover:text-[#13234E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#172A5E] rounded-md"
                >
                  <Video className="w-4 h-4 text-[#D97706]" />
                  <span>View Class Timetable</span>
                </button>
              </div>
            </div>

            {/* Quiet Educator Attribution Line */}
            <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src="/assets/aistudio/logo_eceacc64.png"
                  alt="ICTF mark"
                  referrerPolicy="no-referrer"
                  className="h-9 w-auto object-contain"
                />
                <div className="text-sm">
                  <p className="font-semibold text-slate-900">Lead Educator: S.N. Vithoo</p>
                  <p className="text-slate-500 text-xs sm:text-sm">
                    ICTF Online School · Islandwide Sri Lankan Student Network
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Educator Portrait */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full min-h-[420px] lg:min-h-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              {!imgError ? (
                <img
                  src="/assets/aistudio/IMG_4212_2_837fb569.PNG"
                  alt="Educator S.N. Vithoo — Lead ICT Instructor at ICTF Online School"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full lg:absolute lg:inset-0 object-cover object-top"
                />
              ) : (
                <div className="w-full h-full min-h-[420px] flex flex-col items-center justify-center p-8 bg-[#13234E] text-white text-center">
                  <img
                    src="/assets/aistudio/logo_eceacc64.png"
                    alt="ICTF Logo"
                    className="h-16 w-auto mb-4 bg-white p-2 rounded-lg"
                  />
                  <p className="font-['Outfit'] text-2xl font-bold">S.N. Vithoo</p>
                  <p className="text-sm text-slate-300 mt-1">Lead ICT Educator · Sri Lanka</p>
                </div>
              )}

              {/* Measured Bottom Contrast Scrim */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1633]/90 via-[#0B1633]/50 to-transparent pt-20 pb-5 px-6 text-white">
                <p className="text-xs font-medium text-[#F59E0B] tracking-wide">
                  Lead ICT Educator
                </p>
                <p className="font-['Outfit'] text-xl sm:text-2xl font-bold tracking-tight mt-0.5">
                  S.N. Vithoo
                </p>
                <p className="text-xs sm:text-sm text-slate-200 mt-1">
                  Grade 6 – 11 (O/L) &amp; G.C.E. A/L ICT · Live Zoom Islandwide
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Key Facts Strip Below Hero Split */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {TRUST_FACTS.map((fact) => (
            <div key={fact.value} className="flex flex-col">
              <span className="font-['Outfit'] text-xl font-bold text-[#13234E] tabular-nums">
                {fact.value}
              </span>
              <span className="text-sm text-slate-600 mt-1 leading-snug">{fact.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
