import { Calendar, Video, ArrowRight } from 'lucide-react';
import { TEACHING_METHODOLOGY, ZOOM_TIMETABLE, type ZoomBatch } from '../data/curriculum';

export type TimetableFilterKey = 'all' | ZoomBatch['gradeKey'];

interface TimetableSectionProps {
  activeFilter: TimetableFilterKey;
  onFilterChange: (key: TimetableFilterKey) => void;
  onSelectBatch: (batch: ZoomBatch) => void;
}

const GRADE_FILTERS: { id: TimetableFilterKey; label: string }[] = [
  { id: 'all', label: 'All Grades' },
  { id: 'g6', label: 'Grade 6' },
  { id: 'g7', label: 'Grade 7' },
  { id: 'g8', label: 'Grade 8' },
  { id: 'g9', label: 'Grade 9' },
  { id: 'ol', label: 'O/L (Gr 10–11)' },
  { id: 'al', label: 'A/L (Gr 12–13)' },
];

export default function TimetableSection({
  activeFilter,
  onFilterChange,
  onSelectBatch,
}: TimetableSectionProps) {
  const filteredBatches =
    activeFilter === 'all'
      ? ZOOM_TIMETABLE
      : ZOOM_TIMETABLE.filter((batch) => batch.gradeKey === activeFilter);

  return (
    <section className="bg-white border-b border-slate-200">
      {/* Part 1: Weekly Zoom Timetable */}
      <div id="timetable" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#D97706] mb-2">
              Live Zoom Class Schedule · Sri Lanka Standard Time (SLST)
            </p>
            <h2
              className="font-['Outfit'] text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]"
              style={{ textWrap: 'balance' }}
            >
              Weekly Islandwide Zoom Timetable
            </h2>
            <p className="mt-3 text-slate-600 text-base leading-relaxed">
              Evening and weekend batches scheduled around Sri Lankan school hours. Select any
              grade below to reserve your seat.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 font-medium shrink-0">
            <Video className="w-4 h-4 text-[#172A5E]" />
            <span>Zoom Meetings · Direct Q&amp;A Enabled</span>
          </div>
        </div>

        {/* Grade Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter weekly Zoom timetable by grade"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-lg mb-6"
        >
          {GRADE_FILTERS.map((filter) => {
            const active = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => onFilterChange(filter.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#172A5E] ${
                  active
                    ? 'bg-white text-[#13234E] font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Responsive Structured Timetable */}
        <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-5 whitespace-nowrap">Grade</th>
                  <th className="py-3.5 px-5 whitespace-nowrap">Batch &amp; Focus</th>
                  <th className="py-3.5 px-5 whitespace-nowrap">Day</th>
                  <th className="py-3.5 px-5 whitespace-nowrap">Time (SLST)</th>
                  <th className="py-3.5 px-5 whitespace-nowrap">Delivery</th>
                  <th className="py-3.5 px-5 text-right whitespace-nowrap">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {filteredBatches.map((batch) => (
                  <tr
                    key={batch.id}
                    className="hover:bg-slate-50/80 transition-colors duration-150"
                  >
                    <td className="py-4 px-5 font-mono font-semibold text-[#172A5E] whitespace-nowrap tabular-nums">
                      {batch.gradeLabel}
                    </td>
                    <td className="py-4 px-5">
                      <p className="font-semibold text-slate-900">{batch.batchTitle}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{batch.focus}</p>
                    </td>
                    <td className="py-4 px-5 text-slate-700 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                        <span>{batch.day}</span>
                      </span>
                    </td>
                    <td className="py-4 px-5 font-mono text-slate-800 whitespace-nowrap tabular-nums">
                      {batch.timeSlst}
                    </td>
                    <td className="py-4 px-5 text-slate-600 whitespace-nowrap text-xs sm:text-sm">
                      {batch.platform}
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onSelectBatch(batch)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#172A5E] hover:bg-[#13234E] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                      >
                        <span>Select Batch</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#F59E0B]" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Part 2: 4-Step Teaching Mechanism */}
      <div
        id="methodology"
        className="border-t border-slate-200 bg-slate-50/60 py-16 lg:py-20"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs sm:text-sm font-semibold text-[#D97706] mb-2">
              How Every Zoom Class Runs
            </p>
            <h2
              className="font-['Outfit'] text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]"
              style={{ textWrap: 'balance' }}
            >
              Built for Active Understanding, Not Passive Watching
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEACHING_METHODOLOGY.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-sm font-semibold text-[#D97706] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="font-['Outfit'] text-lg font-bold text-[#0F172A] mt-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
