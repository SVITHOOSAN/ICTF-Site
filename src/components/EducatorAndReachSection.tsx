import { useState } from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { SRI_LANKA_PROVINCES } from '../data/curriculum';
import SriLankaMap from './SriLankaMap';

interface EducatorAndReachSectionProps {
  onEnrollClick: (district?: string) => void;
}

export default function EducatorAndReachSection({ onEnrollClick }: EducatorAndReachSectionProps) {
  const [selectedProvinceId, setSelectedProvinceId] = useState<string>('western');
  const [portraitError, setPortraitError] = useState(false);

  const selectedProvince =
    SRI_LANKA_PROVINCES.find((p) => p.id === selectedProvinceId) ?? SRI_LANKA_PROVINCES[0];

  return (
    <section className="bg-[#0F1E42] text-white">
      {/* Part A: Educator Spotlight */}
      <div id="educator" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Educator Portrait + Brand Emblem */}
          <div className="lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden border border-white/15 bg-[#13234E] aspect-[4/5]">
              {!portraitError ? (
                <img
                  src="/assets/aistudio/IMG_4212_2_837fb569.PNG"
                  alt="S.N. Vithoo — Founder and Lead ICT Educator at ICTF Online School"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center">
                  <p className="font-['Outfit'] text-2xl font-bold">S.N. Vithoo</p>
                </div>
              )}

              {/* Crisp White Plate for the ICTF Logo Mark */}
              <div className="absolute top-4 left-4 bg-white rounded-lg px-3 py-2 shadow-sm border border-slate-200">
                <img
                  src="/assets/aistudio/logo_eceacc64.png"
                  alt="ICTF Online School Logo"
                  referrerPolicy="no-referrer"
                  className="h-7 w-auto object-contain"
                />
              </div>
            </div>
          </div>

          {/* Right: Educator Story & Classroom Standards */}
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-semibold text-[#F59E0B] mb-3 tracking-wide">
              Meet Your Lead Educator
            </p>
            <h2
              className="font-['Outfit'] text-3xl sm:text-4xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              S.N. Vithoo — Dedicated to Clear, Practical ICT Education Across Sri Lanka
            </h2>

            <p className="mt-5 text-slate-200 text-base sm:text-lg leading-relaxed max-w-[65ch]">
              At <strong className="text-white font-semibold">ICTF Online School</strong>, every
              student—whether in a metropolitan school in Colombo or a regional town in Jaffna,
              Batticaloa, or Badulla—receives the exact same structured ICT mentorship.
            </p>
            <p className="mt-4 text-slate-300 text-base leading-relaxed max-w-[65ch]">
              Classes conducted via Zoom focus on breaking down challenging topics like binary
              logic, SQL normalization, Python algorithms, and networking into intuitive,
              step-by-step demonstrations so students never rely on blind memorization.
            </p>

            {/* 3 Clean Classroom Commitments */}
            <div className="mt-8 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-['Outfit'] text-lg font-bold text-white">Live Q&amp;A</p>
                <p className="mt-1 text-sm text-slate-300 leading-snug">
                  Students ask questions directly on Zoom during every lesson.
                </p>
              </div>
              <div>
                <p className="font-['Outfit'] text-lg font-bold text-white">Unit Assessments</p>
                <p className="mt-1 text-sm text-slate-300 leading-snug">
                  Regular MCQ and structured essay checks aligned to marking schemes.
                </p>
              </div>
              <div>
                <p className="font-['Outfit'] text-lg font-bold text-white">Parent Clarity</p>
                <p className="mt-1 text-sm text-slate-300 leading-snug">
                  Predictable schedules, safe home learning, and recorded revision access.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Part B: Islandwide 9-Province Zoom Coverage Explorer */}
      <div id="islandwide" className="border-t border-white/15 bg-[#0B1633]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs sm:text-sm font-semibold text-[#F59E0B] mb-2">
                Islandwide Coverage · All 9 Provinces · All 25 Districts
              </p>
              <h2
                className="font-['Outfit'] text-3xl sm:text-4xl font-bold tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                One Live Zoom Classroom Connecting Every Corner of Sri Lanka
              </h2>
              <p className="mt-4 text-slate-300 text-base leading-relaxed">
                Select a province to view covered districts and see how students join ICTF Online
                School seamlessly from any device—laptop, tablet, or smartphone.
              </p>

              {/* Province Selector Buttons */}
              <div className="mt-6 flex flex-wrap gap-2">
                {SRI_LANKA_PROVINCES.map((province) => {
                  const isSelected = province.id === selectedProvince.id;
                  return (
                    <button
                      key={province.id}
                      type="button"
                      onClick={() => setSelectedProvinceId(province.id)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                        isSelected
                          ? 'bg-[#F59E0B] border-[#F59E0B] text-[#0B1633] font-semibold'
                          : 'bg-white/5 border-white/15 text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      {province.name.replace(' Province', '')}
                    </button>
                  );
                })}
              </div>

              {/* Active Province Details Card */}
              <div className="mt-6 rounded-xl border border-white/15 bg-[#13234E] p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-['Outfit'] text-xl font-bold text-white">
                      {selectedProvince.name}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                      Provincial Hub: {selectedProvince.capital} ·{' '}
                      <span className="font-mono tabular-nums">
                        {selectedProvince.districts.length} Districts
                      </span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onEnrollClick(selectedProvince.districts[0])}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0B1633] bg-[#F59E0B] hover:bg-amber-400 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Join from {selectedProvince.capital}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="mt-4 text-sm text-slate-200 leading-relaxed">
                  {selectedProvince.highlight}
                </p>

                <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2 text-xs text-slate-300">
                  <MapPin className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" aria-hidden="true" />
                  <span className="font-semibold text-white">Covered Districts:</span>
                  <span>{selectedProvince.districts.join(' · ')}</span>
                </div>
              </div>
            </div>

            {/* Right: Detailed Cartographic Sri Lanka Map */}
            <div className="lg:col-span-6 flex justify-center">
              <SriLankaMap
                selectedProvinceId={selectedProvinceId}
                onSelectProvince={setSelectedProvinceId}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
