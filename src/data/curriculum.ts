export type TrackCategory = 'all' | 'junior' | 'ol' | 'al';

export interface GradeProgram {
  id: string;
  gradeCode: string;
  category: Exclude<TrackCategory, 'all'>;
  title: string;
  levelLabel: string;
  audience: string;
  featured?: boolean;
  summary: string;
  syllabusTopics: string[];
  sessionFormat: string;
  weeklyHours: string;
}

export interface ZoomBatch {
  id: string;
  gradeKey: 'g6' | 'g7' | 'g8' | 'g9' | 'ol' | 'al';
  gradeLabel: string;
  batchTitle: string;
  day: string;
  timeSlst: string;
  focus: string;
  platform: string;
}

export interface ProvinceReach {
  id: string;
  name: string;
  capital: string;
  districts: string[];
  highlight: string;
}

export const GRADE_PROGRAMS: GradeProgram[] = [
  {
    id: 'al-ict',
    gradeCode: 'Grade 12 – 13',
    category: 'al',
    title: 'G.C.E. A/L Information & Communication Technology',
    levelLabel: 'Advanced Level · National Syllabus',
    audience: '2026 / 2027 A/L Candidates',
    featured: true,
    summary:
      'Complete coverage of all 13 A/L ICT competency units, combining rigorous theory, structured essay writing, and timed past-paper problem solving on Zoom.',
    syllabusTopics: [
      'Boolean Algebra, Logic Gates & K-Maps',
      'Operating Systems & Memory Management',
      'Computer Networks, IPv4 Subnetting & Protocols',
      'Relational Databases, Normalization & SQL',
      'Python Programming & Algorithm Design',
      'Web Development (HTML5, CSS3, PHP & MySQL)',
    ],
    sessionFormat: 'Live Zoom Theory + Practical Lab',
    weeklyHours: '4.0 hrs / week',
  },
  {
    id: 'ol-ict',
    gradeCode: 'Grade 10 – 11',
    category: 'ol',
    title: 'G.C.E. O/L Information & Communication Technology',
    levelLabel: 'Ordinary Level · National Syllabus',
    audience: 'Grade 10 & Grade 11 Students',
    featured: true,
    summary:
      'Step-by-step mastery of the Grade 10 & 11 syllabus engineered for top examination results through live practical demonstrations and unit revision clinics.',
    syllabusTopics: [
      'Number Systems (Binary, Octal, Hexadecimal)',
      'Logic Gates & Truth Table Construction',
      'Word Processing, Spreadsheets & Databases',
      'Pascal & Flowcharts / Pseudocode Logic',
      'HTML Web Authoring & Multimedia Design',
      '10-Year O/L Past Paper Discussion',
    ],
    sessionFormat: 'Live Zoom + Past Paper Clinic',
    weeklyHours: '2.5 hrs / week',
  },
  {
    id: 'grade-8-9',
    gradeCode: 'Grade 08 – 09',
    category: 'junior',
    title: 'Upper Junior ICT & Pre-O/L Logic',
    levelLabel: 'Junior Secondary · Foundation',
    audience: 'Grade 8 & Grade 9 Students',
    summary:
      'Bridges school ICT fundamentals with O/L readiness—introducing algorithmic thinking, Scratch-to-Python transitions, spreadsheets, and safe networking.',
    syllabusTopics: [
      'Binary Arithmetic & Data Representation',
      'Flowcharts, Pseudocode & Visual Coding',
      'Spreadsheet Formulas & Data Charting',
      'Network Topologies & Cyber Safety',
    ],
    sessionFormat: 'Interactive Zoom Workshop',
    weeklyHours: '2.0 hrs / week',
  },
  {
    id: 'grade-6-7',
    gradeCode: 'Grade 06 – 07',
    category: 'junior',
    title: 'Junior ICT Essentials & Digital Literacy',
    levelLabel: 'Middle School · Core Skills',
    audience: 'Grade 6 & Grade 7 Students',
    summary:
      'Builds confident computer literacy from the ground up—covering hardware architecture, operating systems, productivity suites, and guided school term tests.',
    syllabusTopics: [
      'Computer Architecture & Input/Output Devices',
      'File Management & Operating System Basics',
      'Document Formatting & Presentation Design',
      'Introductory Logic & Term Test Revision',
    ],
    sessionFormat: 'Guided Live Zoom Class',
    weeklyHours: '1.5 hrs / week',
  },
];

export const ZOOM_TIMETABLE: ZoomBatch[] = [
  {
    id: 'batch-g6',
    gradeKey: 'g6',
    gradeLabel: 'Grade 6',
    batchTitle: 'Grade 6 — Digital Foundations',
    day: 'Saturday',
    timeSlst: '08:30 – 10:00 AM',
    focus: 'Core Theory & Practicals',
    platform: 'Zoom Live + PDF Tute',
  },
  {
    id: 'batch-g7',
    gradeKey: 'g7',
    gradeLabel: 'Grade 7',
    batchTitle: 'Grade 7 — Computing Essentials',
    day: 'Saturday',
    timeSlst: '10:30 – 12:00 PM',
    focus: 'Core Theory & Term Revision',
    platform: 'Zoom Live + PDF Tute',
  },
  {
    id: 'batch-g8',
    gradeKey: 'g8',
    gradeLabel: 'Grade 8',
    batchTitle: 'Grade 8 — Logic & Spreadsheets',
    day: 'Sunday',
    timeSlst: '08:30 – 10:30 AM',
    focus: 'Theory & Practical Labs',
    platform: 'Zoom Live + Recording',
  },
  {
    id: 'batch-g9',
    gradeKey: 'g9',
    gradeLabel: 'Grade 9',
    batchTitle: 'Grade 9 — Pre-O/L Coding & Systems',
    day: 'Sunday',
    timeSlst: '11:00 – 01:00 PM',
    focus: 'Algorithms & Exam Prep',
    platform: 'Zoom Live + Recording',
  },
  {
    id: 'batch-ol-10',
    gradeKey: 'ol',
    gradeLabel: 'O/L (Gr 10)',
    batchTitle: 'Grade 10 — G.C.E. O/L ICT',
    day: 'Tuesday & Thursday',
    timeSlst: '06:30 – 08:00 PM',
    focus: 'Syllabus Units 01 – 09',
    platform: 'Zoom Live + Replay',
  },
  {
    id: 'batch-ol-11',
    gradeKey: 'ol',
    gradeLabel: 'O/L (Gr 11)',
    batchTitle: 'Grade 11 — G.C.E. O/L Revision & Paper',
    day: 'Wednesday & Friday',
    timeSlst: '06:30 – 08:00 PM',
    focus: 'Programming, Web & Past Papers',
    platform: 'Zoom Live + Replay',
  },
  {
    id: 'batch-al-theory',
    gradeKey: 'al',
    gradeLabel: 'A/L (Gr 12)',
    batchTitle: 'G.C.E. A/L — First Year Theory & Lab',
    day: 'Monday & Wednesday',
    timeSlst: '08:15 – 10:15 PM',
    focus: 'Architecture, Logic, SQL & Python',
    platform: 'Zoom Live + Full Archive',
  },
  {
    id: 'batch-al-revision',
    gradeKey: 'al',
    gradeLabel: 'A/L (Gr 13)',
    batchTitle: 'G.C.E. A/L — Final Revision & Structured Essay',
    day: 'Saturday & Sunday',
    timeSlst: '07:00 – 09:00 PM',
    focus: 'Networking, PHP & Past Paper Drills',
    platform: 'Zoom Live + Full Archive',
  },
];

export const TEACHING_METHODOLOGY = [
  {
    step: '01.',
    title: 'Live Concept Instruction on Zoom',
    detail:
      'Every lesson is taught live by S.N. Vithoo with annotated whiteboards, step-by-step logic traces, and direct student microphone/chat Q&A.',
  },
  {
    step: '02.',
    title: 'Real-Time Coding & Practical Screen-Shares',
    detail:
      'Rather than memorizing theory slides, students watch Python, SQL, PHP, HTML, and spreadsheet formulas executed live and debugged in real time.',
  },
  {
    step: '03.',
    title: 'Past Paper & Marking Scheme Drills',
    detail:
      'O/L and A/L cohorts practice official past paper questions every unit, learning exactly how examiners award full marks on structured essays.',
  },
  {
    step: '04.',
    title: 'Digital Tutes & Session Replay Access',
    detail:
      'Missed a class due to school activities or power cuts? Structured PDF handouts and session recordings keep every islandwide student on track.',
  },
];

export const SRI_LANKA_PROVINCES: ProvinceReach[] = [
  {
    id: 'western',
    name: 'Western Province',
    capital: 'Colombo',
    districts: ['Colombo', 'Gampaha', 'Kalutara'],
    highlight: 'High-school O/L and A/L evening cohorts joining after school hours without Colombo traffic.',
  },
  {
    id: 'central',
    name: 'Central Province',
    capital: 'Kandy',
    districts: ['Kandy', 'Matale', 'Nuwara Eliya'],
    highlight: 'Direct access to specialized A/L Python, Database, and Networking tutorials from hill-country towns.',
  },
  {
    id: 'southern',
    name: 'Southern Province',
    capital: 'Galle',
    districts: ['Galle', 'Matara', 'Hambantota'],
    highlight: 'Weekend junior foundation and weekday O/L paper classes streamed directly to home devices.',
  },
  {
    id: 'northern',
    name: 'Northern Province',
    capital: 'Jaffna',
    districts: ['Jaffna', 'Kilinochchi', 'Mannar', 'Mullaitivu', 'Vavuniya'],
    highlight: 'Interactive islandwide Zoom classrooms connecting northern scholars directly with S.N. Vithoo.',
  },
  {
    id: 'eastern',
    name: 'Eastern Province',
    capital: 'Trincomalee',
    districts: ['Batticaloa', 'Ampara', 'Trincomalee'],
    highlight: 'Consistent weekly instruction with downloadable PDF tutes and replay support for uninterrupted study.',
  },
  {
    id: 'north-western',
    name: 'North Western Province',
    capital: 'Kurunegala',
    districts: ['Kurunegala', 'Puttalam'],
    highlight: 'Structured Grade 6 to 13 progression helping students build strong coding fundamentals early.',
  },
  {
    id: 'north-central',
    name: 'North Central Province',
    capital: 'Anuradhapura',
    districts: ['Anuradhapura', 'Polonnaruwa'],
    highlight: 'Equal exam preparation access for students across regional national and provincial schools.',
  },
  {
    id: 'uva',
    name: 'Uva Province',
    capital: 'Badulla',
    districts: ['Badulla', 'Monaragala'],
    highlight: 'Low-bandwidth friendly Zoom delivery plus recorded revision packs for reliable exam readiness.',
  },
  {
    id: 'sabaragamuwa',
    name: 'Sabaragamuwa Province',
    capital: 'Ratnapura',
    districts: ['Ratnapura', 'Kegalle'],
    highlight: 'Live interactive practicals and monthly progress evaluations accessible from anywhere in the province.',
  },
];

export const ALL_DISTRICTS: string[] = SRI_LANKA_PROVINCES.flatMap((p) => p.districts).sort();
