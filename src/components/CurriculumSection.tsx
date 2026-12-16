import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { GRADE_PROGRAMS, type GradeProgram, type TrackCategory } from '../data/curriculum';

interface CurriculumSectionProps {
  onSelectTrackForTimetable: (category: Exclude<TrackCategory, 'all'>) => void;
  onSelectTrackForEnroll: (programTitle: string) => void;
}

const FILTER_TABS: { id: TrackCategory; label: string }[] = [
  { id: 'all', label: 'All Tracks' },
  { id: 'al', label: 'G.C.E. A/L' },
  { id: 'ol', label: 'G.C.E. O/L' },
  { id: 'junior', label: 'Grades 6 – 9' },
];

export default function CurriculumSection({
  onSelectTrackForTimetable,
  onSelectTrackForEnroll,
}: CurriculumSectionProps) {
  const [activeCategory, setActiveCategory] = useState<TrackCategory>('all');

  const visiblePrograms =
    activeCategory === 'all'
      ? GRADE_PROGRAMS
      : GRADE_PROGRAMS.filter((item) => item.category === activeCategory);

  return (
    <section id="programs" className="bg-slate-50 py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Header + Segmented Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#D97706] mb-2">
              Structured National Curriculum Tracks
            </p>
            <h2
              className="font-['Outfit'] text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]"
              style={{ textWrap: 'balance' }}
            >
              From Grade 6 Foundations to G.C.E. A/L Mastery
            </h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              Every cohort follows the Sri Lankan school ICT syllabus step by step, pairing
              conceptual explanations with live practical screen-shares and exam drills.
            </p>
          </div>

          {/* Interactive Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter ICT programs by grade level"
            className="inline-flex items-center gap-1 p-1 bg-slate-200/75 rounded-lg self-start lg:self-auto overflow-x-auto max-w-full"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#172A5E] ${
                    isActive
                      ? 'bg-white text-[#13234E] font-semibold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {visiblePrograms.map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
              isWide={activeCategory === 'all' && program.id === 'al-ict'}
              onViewTimetable={() => onSelectTrackForTimetable(program.category)}
              onEnroll={() => onSelectTrackForEnroll(program.title)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface ProgramCardProps {
  program: GradeProgram;
  isWide: boolean;
  onViewTimetable: () => void;
  onEnroll: () => void;
}

function ProgramCard({ program, isWide, onViewTimetable, onEnroll }: ProgramCardProps) {
  return (
    <article
      className={`bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-150 hover:border-slate-300 ${
        isWide ? 'lg:col-span-2' : ''
      }`}
    >
      <div>
        {/* Clean unboxed metadata row */}
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 font-medium">
          <span className="font-mono font-semibold text-[#172A5E] tabular-nums">
            {program.gradeCode}
          </span>
          <span aria-hidden="true">·</span>
          <span>{program.levelLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums text-slate-600">{program.weeklyHours}</span>
        </div>

        <div className={`mt-4 grid gap-6 ${isWide ? 'lg:grid-cols-12 lg:items-start' : ''}`}>
          <div className={isWide ? 'lg:col-span-6' : ''}>
            <h3 className="font-['Outfit'] text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight leading-snug">
              {program.title}
            </h3>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              {program.summary}
            </p>
            <div className="mt-4 text-xs sm:text-sm text-slate-500 flex flex-wrap items-center gap-2">
              <span className="font-medium text-slate-700">{program.audience}</span>
              <span aria-hidden="true">·</span>
              <span>{program.sessionFormat}</span>
            </div>
          </div>

          {/* Syllabus Units */}
          <div className={isWide ? 'lg:col-span-6 lg:pl-6 lg:border-l lg:border-slate-200' : ''}>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
              Key Syllabus Modules Covered
            </p>
            <ul
              className={`grid gap-2.5 text-sm text-slate-700 ${
                isWide ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'
              }`}
            >
              {program.syllabusTopics.map((topic) => (
                <li key={topic} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="leading-snug">{topic}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onViewTimetable}
          className="text-sm font-semibold text-slate-700 hover:text-[#172A5E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          See Zoom Timetable
        </button>

        <button
          type="button"
          onClick={onEnroll}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#172A5E] bg-slate-100 hover:bg-[#172A5E] hover:text-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#172A5E]"
        >
          <span>Enroll in Track</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
}
