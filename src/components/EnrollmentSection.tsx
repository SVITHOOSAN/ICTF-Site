import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, RotateCcw } from 'lucide-react';
import { ALL_DISTRICTS, ZOOM_TIMETABLE } from '../data/curriculum';

interface EnrollmentSectionProps {
  preselectedBatch: string;
  preselectedDistrict: string;
}

const GRADE_OPTIONS = [
  'Grade 6 — Digital Foundations',
  'Grade 7 — Computing Essentials',
  'Grade 8 — Logic & Spreadsheets',
  'Grade 9 — Pre-O/L Coding & Systems',
  'Grade 10 — G.C.E. O/L ICT',
  'Grade 11 — G.C.E. O/L Revision & Paper',
  'G.C.E. A/L — First Year Theory & Lab (Grade 12)',
  'G.C.E. A/L — Final Revision & Structured Essay (Grade 13)',
];

function isValidSriLankaPhone(value: string): boolean {
  const cleaned = value.replace(/[\s\-()]/g, '');
  return /^(?:0|\+94|94)?7[0-8]\d{7}$/.test(cleaned);
}

export default function EnrollmentSection({
  preselectedBatch,
  preselectedDistrict,
}: EnrollmentSectionProps) {
  const [studentName, setStudentName] = useState('');
  const [selectedGrade, setSelectedGrade] = useState(GRADE_OPTIONS[4]);
  const [district, setDistrict] = useState('Colombo');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedBatch) {
      const matchedOption = GRADE_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(preselectedBatch.toLowerCase())
      );
      if (matchedOption) {
        setSelectedGrade(matchedOption);
      } else {
        setSelectedGrade(preselectedBatch);
      }
      setSubmitted(false);
    }
  }, [preselectedBatch]);

  useEffect(() => {
    if (preselectedDistrict && ALL_DISTRICTS.includes(preselectedDistrict)) {
      setDistrict(preselectedDistrict);
      setSubmitted(false);
    }
  }, [preselectedDistrict]);

  const matchedBatch = ZOOM_TIMETABLE.find((b) =>
    selectedGrade.toLowerCase().includes(b.gradeLabel.toLowerCase())
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!studentName.trim() || studentName.trim().length < 2) {
      nextErrors.studentName = 'Please enter the student’s full name.';
    }

    if (!isValidSriLankaPhone(whatsapp)) {
      nextErrors.whatsapp = 'Enter a valid Sri Lankan mobile number (e.g., 077 123 4567).';
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave this field blank.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const summaryText = [
    'ICTF Online School — Zoom Admission Request',
    `Educator: S.N. Vithoo`,
    `Student Name: ${studentName.trim()}`,
    `Selected Class: ${selectedGrade}`,
    `District: ${district}`,
    `WhatsApp / Mobile: ${whatsapp.trim()}`,
    email.trim() ? `Email: ${email.trim()}` : null,
    notes.trim() ? `Notes: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const mailtoHref = `mailto:ictforum.institute@gmail.com?subject=${encodeURIComponent(
    `Zoom Class Admission — ${selectedGrade} (${studentName.trim()})`
  )}&body=${encodeURIComponent(summaryText)}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setCopied(false);
  };

  return (
    <section id="enroll" className="bg-slate-50 py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Admission Instructions */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-semibold text-[#D97706] mb-2">
              Islandwide Zoom Admission
            </p>
            <h2
              className="font-['Outfit'] text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]"
              style={{ textWrap: 'balance' }}
            >
              Reserve Your Seat in S.N. Vithoo’s Next Zoom Batch
            </h2>
            <p className="mt-4 text-slate-600 text-base leading-relaxed">
              Complete the admission request to prepare your class registration details. Once
              confirmed, you will receive the weekly Zoom meeting link, digital tutes, and
              class guidelines.
            </p>

            <div className="mt-8 pt-6 border-t border-slate-200 space-y-5 text-sm">
              <div>
                <p className="font-semibold text-slate-900">01. Choose Your Grade Track</p>
                <p className="text-slate-600 mt-1">
                  Classes run separately for Grades 6, 7, 8, 9, G.C.E. O/L (Grades 10–11), and
                  G.C.E. A/L (Grades 12–13).
                </p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">02. Receive Your Zoom Access</p>
                <p className="text-slate-600 mt-1">
                  Zoom links and downloadable PDF lesson packs are shared ahead of each weekly
                  session.
                </p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Direct Institute Email</p>
                <a
                  href="mailto:ictforum.institute@gmail.com"
                  className="inline-flex items-center gap-2 mt-1 font-medium text-[#172A5E] hover:underline underline-offset-4"
                >
                  <Mail className="w-4 h-4 text-[#D97706]" />
                  <span>ictforum.institute@gmail.com</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Enrollment Form or Confirmation Card */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              {!submitted ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                    <h3 className="font-['Outfit'] text-xl font-bold text-[#0F172A]">
                      Student Registration Form
                    </h3>
                    {matchedBatch && (
                      <span className="text-xs font-mono text-slate-500 tabular-nums">
                        {matchedBatch.day} · {matchedBatch.timeSlst}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="student-name"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        Student Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="student-name"
                        type="text"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder="e.g., Kavindu Perera"
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#172A5E] focus:border-[#172A5E]"
                      />
                      {errors.studentName && (
                        <p className="mt-1.5 text-xs text-red-600 font-medium">
                          {errors.studentName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="whatsapp-number"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        WhatsApp / Mobile Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="whatsapp-number"
                        type="tel"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="e.g., 077 123 4567"
                        className="w-full px-3.5 py-2.5 text-sm font-mono text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#172A5E] focus:border-[#172A5E]"
                      />
                      {errors.whatsapp && (
                        <p className="mt-1.5 text-xs text-red-600 font-medium">{errors.whatsapp}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="grade-batch"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        Grade &amp; Class Track <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="grade-batch"
                        value={selectedGrade}
                        onChange={(e) => setSelectedGrade(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#172A5E] focus:border-[#172A5E]"
                      >
                        {GRADE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                        {!GRADE_OPTIONS.includes(selectedGrade) && (
                          <option value={selectedGrade}>{selectedGrade}</option>
                        )}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="district-select"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        Sri Lankan District <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="district-select"
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#172A5E] focus:border-[#172A5E]"
                      >
                        {ALL_DISTRICTS.map((dist) => (
                          <option key={dist} value={dist}>
                            {dist}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="student-email"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Email Address (Optional, for PDF Tutes)
                    </label>
                    <input
                      id="student-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="student@example.com"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#172A5E] focus:border-[#172A5E]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-600 font-medium">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="student-notes"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      School or Exam Year Note (Optional)
                    </label>
                    <textarea
                      id="student-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share your school name, exam sitting year, or specific ICT units you need help with."
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#172A5E] focus:border-[#172A5E]"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-slate-500">
                      Classes are conducted via Zoom for students islandwide.
                    </p>
                    <button
                      type="submit"
                      className="px-6 py-3 text-sm font-semibold text-white bg-[#172A5E] hover:bg-[#13234E] active:translate-y-px rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2"
                    >
                      Prepare Zoom Admission
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#172A5E] text-white flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5 text-[#F59E0B]" />
                    </div>
                    <div>
                      <h3 className="font-['Outfit'] text-xl font-bold text-[#0F172A]">
                        Admission Summary Ready
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">
                        Send your prepared details directly to{' '}
                        <span className="font-semibold text-slate-900">
                          ictforum.institute@gmail.com
                        </span>{' '}
                        or copy them to share with educator S.N. Vithoo.
                      </p>
                    </div>
                  </div>

                  <dl className="bg-slate-50 border border-slate-200 rounded-lg p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Student Name</dt>
                      <dd className="font-semibold text-slate-900 mt-0.5">{studentName}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">WhatsApp / Mobile</dt>
                      <dd className="font-mono font-semibold text-slate-900 mt-0.5">{whatsapp}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Selected Class</dt>
                      <dd className="font-semibold text-[#172A5E] mt-0.5">{selectedGrade}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">District</dt>
                      <dd className="font-semibold text-slate-900 mt-0.5">{district}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#172A5E] hover:bg-[#13234E] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4 text-[#F59E0B]" />
                      <span>Email Registration to ICTF</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Copy className="w-4 h-4" />
                      <span>{copied ? 'Copied Details' : 'Copy Details'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Edit Form</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
