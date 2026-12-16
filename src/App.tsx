import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CurriculumSection from './components/CurriculumSection';
import TimetableSection, { type TimetableFilterKey } from './components/TimetableSection';
import EducatorAndReachSection from './components/EducatorAndReachSection';
import EnrollmentSection from './components/EnrollmentSection';
import Footer from './components/Footer';
import type { TrackCategory, ZoomBatch } from './data/curriculum';

export default function App() {
  const [timetableFilter, setTimetableFilter] = useState<TimetableFilterKey>('all');
  const [preselectedBatch, setPreselectedBatch] = useState<string>('');
  const [preselectedDistrict, setPreselectedDistrict] = useState<string>('');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectTrackForTimetable = (category: Exclude<TrackCategory, 'all'>) => {
    if (category === 'junior') {
      setTimetableFilter('g6');
    } else if (category === 'ol') {
      setTimetableFilter('ol');
    } else {
      setTimetableFilter('al');
    }
    scrollToSection('timetable');
  };

  const handleSelectTrackForEnroll = (programTitle: string) => {
    if (programTitle.includes('A/L')) {
      setPreselectedBatch('G.C.E. A/L — First Year Theory & Lab (Grade 12)');
    } else if (programTitle.includes('O/L')) {
      setPreselectedBatch('Grade 10 — G.C.E. O/L ICT');
    } else if (programTitle.includes('08') || programTitle.includes('8')) {
      setPreselectedBatch('Grade 8 — Logic & Spreadsheets');
    } else {
      setPreselectedBatch('Grade 6 — Digital Foundations');
    }
    scrollToSection('enroll');
  };

  const handleSelectBatchFromTimetable = (batch: ZoomBatch) => {
    setPreselectedBatch(batch.batchTitle);
    scrollToSection('enroll');
  };

  const handleEnrollFromRegion = (district?: string) => {
    if (district) {
      setPreselectedDistrict(district);
    }
    scrollToSection('enroll');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar onEnrollClick={() => scrollToSection('enroll')} />

      <main className="flex-1">
        <HeroSection
          onEnrollClick={() => scrollToSection('enroll')}
          onExploreTimetable={() => scrollToSection('timetable')}
        />

        <CurriculumSection
          onSelectTrackForTimetable={handleSelectTrackForTimetable}
          onSelectTrackForEnroll={handleSelectTrackForEnroll}
        />

        <TimetableSection
          activeFilter={timetableFilter}
          onFilterChange={setTimetableFilter}
          onSelectBatch={handleSelectBatchFromTimetable}
        />

        <EducatorAndReachSection onEnrollClick={handleEnrollFromRegion} />

        <EnrollmentSection
          preselectedBatch={preselectedBatch}
          preselectedDistrict={preselectedDistrict}
        />
      </main>

      <Footer />
    </div>
  );
}
