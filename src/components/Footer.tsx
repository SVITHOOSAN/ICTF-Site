export default function Footer() {
  return (
    <footer className="bg-white text-slate-600 py-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-slate-200">
          <div className="flex items-center gap-3.5">
            <img
              src="/assets/aistudio/logo_eceacc64.png"
              alt="ICTF Online School logo"
              referrerPolicy="no-referrer"
              className="h-9 w-auto object-contain"
            />
            <div>
              <p className="font-['Outfit'] text-base font-bold text-[#13234E]">
                ICTF — ICT Online School
              </p>
              <p className="text-xs sm:text-sm text-slate-500">
                Educator: S.N. Vithoo · Grade 6 to G.C.E. A/L · Live via Zoom Islandwide, Sri Lanka
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#programs" className="hover:text-[#13234E] transition-colors">
              Programs
            </a>
            <a href="#timetable" className="hover:text-[#13234E] transition-colors">
              Timetable
            </a>
            <a href="#methodology" className="hover:text-[#13234E] transition-colors">
              Methodology
            </a>
            <a href="#educator" className="hover:text-[#13234E] transition-colors">
              Educator
            </a>
            <a href="#enroll" className="hover:text-[#13234E] transition-colors">
              Enroll
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} ICTF Online School · Sri Lanka. All rights reserved.</p>
          <a
            href="mailto:ictforum.institute@gmail.com"
            className="hover:text-[#13234E] transition-colors font-medium"
          >
            ictforum.institute@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
