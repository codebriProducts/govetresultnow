import { SSC_CGL_2020_SHIFT2_QUESTIONS } from './sscCgl2020Shift2';
import { EXAM_SPECIFIC_QUESTIONS } from './examSpecificQuestions';

export type SubjectName =
  | 'Indian Polity'
  | 'Modern History'
  | 'Indian Economy'
  | 'Geography'
  | 'Environment & Science'
  | 'Quantitative Aptitude'
  | 'General Awareness'
  | 'Reasoning Ability'
  | 'English Comprehension'
  | 'Banking Awareness'
  | 'General Science'
  | 'Physics'
  | 'Chemistry'
  | 'Mathematics'
  | 'Biology'
  | 'Computer Science'
  | 'Pedagogy & EVS';

export interface ExamInfo {
  id: string;
  name: string;
  authority: string;
  description: string;
  subjects: SubjectName[];
}

export interface OfficialNotice {
  id: string;
  examId: string;
  examLabel: string;
  windowLabel: string;
  title: string;
  summary: string;
}

export interface UpcomingMock {
  id: string;
  inDaysText: string;
  title: string;
  exam: 'UPSC' | 'SSC' | 'Banking' | 'Railways';
  dateLabel: string;
  durationMins: number;
  questionsCount: number;
  registeredCount: number;
}

export interface PracticeQuestion {
  id: number;
  examId?: string;
  section?: string;
  chapter?: string;
  questionType?: 'mcq' | 'numerical';
  numericalAnswer?: string;
  marks?: { positive: number; negative: number };
  title: string;
  subject: SubjectName;
  examRef: string;
  objective: string;
  year: number;
  questionId?: string;
  hasFigureNote?: boolean;
  accuracy: number;
  frequency: number;
  question: string;
  statements?: string[];
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export const ASSETS = {
  brandLogo: '/src/assets/images/govresultnow_logo_1797157991378.jpg',
  promoCrashCourse: '/src/assets/images/promo_crash_course_1797154355381.jpg',
  trophyGold: '/src/assets/images/trophy_contest_gold_1797154355249.jpg',
  officialEmblem: '/src/assets/images/avatar_official_emblem_1797154356573.jpg',
  heroExamLibrary: '/src/assets/images/hero_exam_library_1797157382393.jpg',
  featureExamBooks: '/src/assets/images/feature_exam_books_1797157382579.jpg',
} as const;

export const EXAM_CATALOG: ExamInfo[] = [
  {
    id: 'upsc-cse',
    name: 'UPSC CSE (IAS / IPS)',
    authority: 'Union Public Service Commission · Prelims & Mains',
    description:
      'Civil Services GS Paper-I PYQs across Constitutional Polity, Modern History, Economy, Geography, and Ecology.',
    subjects: [
      'Indian Polity',
      'Modern History',
      'Indian Economy',
      'Geography',
      'Environment & Science',
    ],
  },
  {
    id: 'ssc-cgl',
    name: 'SSC CGL',
    authority: 'Staff Selection Commission · Tier-I & Tier-II',
    description:
      'High-frequency Quantitative Aptitude, Reasoning, English Grammar, and Static GK previous year papers.',
    subjects: [
      'Quantitative Aptitude',
      'General Awareness',
      'Reasoning Ability',
      'English Comprehension',
    ],
  },
  {
    id: 'ibps-po',
    name: 'IBPS & SBI PO',
    authority: 'Institute of Banking Personnel Selection',
    description:
      'RBI Monetary Policy, Banking Awareness, Arithmetic & Data Interpretation, Reasoning, and English PYQs.',
    subjects: [
      'Banking Awareness',
      'Quantitative Aptitude',
      'Reasoning Ability',
      'English Comprehension',
    ],
  },
  {
    id: 'rrb-ntpc',
    name: 'RRB NTPC & ALP',
    authority: 'Railway Recruitment Board · CBT-1 & CBT-2',
    description:
      'NCERT Class 9–10 General Science, Arithmetic, Reasoning, and Railway General Awareness question sets.',
    subjects: [
      'General Science',
      'Quantitative Aptitude',
      'General Awareness',
      'Reasoning Ability',
    ],
  },
  {
    id: 'nda-cds',
    name: 'NDA & CDS',
    authority: 'UPSC Combined Defence Services',
    description:
      'Defence General Ability Test covering Indian Polity, Modern History, Geography, and Elementary Maths.',
    subjects: [
      'Indian Polity',
      'Modern History',
      'Geography',
      'Quantitative Aptitude',
    ],
  },
  {
    id: 'state-psc',
    name: 'State PCS (UPPSC / BPSC)',
    authority: 'UPPSC · BPSC · MPPSC · RAS Prelims',
    description:
      'State Civil Services GS previous papers covering Constitution, Freedom Struggle, Budget, and Physical Geography.',
    subjects: [
      'Indian Polity',
      'Modern History',
      'Indian Economy',
      'Geography',
    ],
  },
  {
    id: 'ssc-chsl',
    name: 'SSC CHSL (10+2)',
    authority: 'Staff Selection Commission · Tier-I & II',
    description:
      'LDC & DEO combined higher secondary papers covering Quant, Reasoning, English, and General Awareness.',
    subjects: [
      'Quantitative Aptitude',
      'Reasoning Ability',
      'English Comprehension',
      'General Awareness',
    ],
  },
  {
    id: 'ssc-cpo',
    name: 'SSC CPO (Delhi Police SI)',
    authority: 'Staff Selection Commission · SI & CAPF',
    description:
      'Sub-Inspector Paper-I & Paper-II previous questions in English, Reasoning, Quant, and Indian Polity.',
    subjects: [
      'English Comprehension',
      'Quantitative Aptitude',
      'Reasoning Ability',
      'General Awareness',
      'Indian Polity',
    ],
  },
  {
    id: 'ssc-mts-gd',
    name: 'SSC MTS & GD Constable',
    authority: 'Staff Selection Commission · Level-1 & CAPF',
    description:
      'Multi-Tasking Staff & Constable GD objective sets in Elementary Maths, Reasoning, Science, and GK.',
    subjects: [
      'Quantitative Aptitude',
      'Reasoning Ability',
      'General Awareness',
      'General Science',
      'English Comprehension',
    ],
  },
  {
    id: 'ibps-clerk',
    name: 'IBPS & SBI Clerk',
    authority: 'Banking Clerical Cadre · Junior Associate',
    description:
      'Speed-focused Banking Prelims & Mains drills for Numerical Ability, Reasoning, English, and Banking GK.',
    subjects: [
      'Quantitative Aptitude',
      'Reasoning Ability',
      'English Comprehension',
      'Banking Awareness',
    ],
  },
  {
    id: 'ibps-rrb',
    name: 'IBPS RRB PO & Clerk',
    authority: 'Regional Rural Banks · Scale-I & Office Asst',
    description:
      'Grameen Bank officer & assistant PYQs covering Priority Sector Banking, Quant, Reasoning, and GK.',
    subjects: [
      'Banking Awareness',
      'Quantitative Aptitude',
      'Reasoning Ability',
      'General Awareness',
    ],
  },
  {
    id: 'rbi-grade-b',
    name: 'RBI Grade B & Assistant',
    authority: 'Reserve Bank of India · Phase-I & II',
    description:
      'Economic & Social Issues, Monetary Policy, Finance & Banking Awareness, Reasoning, and Quant MCQs.',
    subjects: [
      'Indian Economy',
      'Banking Awareness',
      'Quantitative Aptitude',
      'Reasoning Ability',
      'English Comprehension',
    ],
  },
  {
    id: 'lic-aao',
    name: 'LIC AAO & NIACL AO',
    authority: 'Public Sector Insurance Recruitment',
    description:
      'Administrative Officer papers covering Insurance & Financial Awareness, Quant, Reasoning, and English.',
    subjects: [
      'Banking Awareness',
      'Quantitative Aptitude',
      'Reasoning Ability',
      'English Comprehension',
    ],
  },
  {
    id: 'rrb-group-d',
    name: 'RRB Group D & RPF',
    authority: 'Railway Recruitment Board · Level-1 & Constable',
    description:
      'NCERT Physics, Chemistry & Biology numericals with Railway Arithmetic, Reasoning, and Static GK.',
    subjects: [
      'General Science',
      'Quantitative Aptitude',
      'Reasoning Ability',
      'General Awareness',
    ],
  },
  {
    id: 'upsc-capf',
    name: 'UPSC CAPF (AC)',
    authority: 'Union Public Service Commission · Paper-I',
    description:
      'Assistant Commandant General Mental Ability & General Studies across Polity, History, Science, and Geography.',
    subjects: [
      'Indian Polity',
      'Modern History',
      'Geography',
      'General Science',
      'Environment & Science',
    ],
  },
  {
    id: 'afcat-agniveer',
    name: 'AFCAT & Agniveer',
    authority: 'Indian Air Force · Army · Navy Selection',
    description:
      'Defence entrance practice across Military GK, Verbal Ability, Numerical Ability, Reasoning, and Science.',
    subjects: [
      'General Awareness',
      'Quantitative Aptitude',
      'Reasoning Ability',
      'English Comprehension',
      'General Science',
    ],
  },
  {
    id: 'police-si',
    name: 'State Police SI & Constable',
    authority: 'UP Police · Bihar Police · MP & Rajasthan SI',
    description:
      'State Sub-Inspector & Constable PYQs covering Constitutional Law, Polity, History, Quant, and Reasoning.',
    subjects: [
      'Indian Polity',
      'General Awareness',
      'Quantitative Aptitude',
      'Reasoning Ability',
      'Modern History',
    ],
  },
  {
    id: 'ctet-teaching',
    name: 'CTET & KVS PRT / TGT',
    authority: 'CBSE CTET · Kendriya & Navodaya Vidyalaya',
    description:
      'Teacher Eligibility & KVS Paper-I sets covering Child Development, Pedagogy, EVS, NCERT Science, and Maths.',
    subjects: [
      'Pedagogy & EVS',
      'Environment & Science',
      'General Science',
      'Quantitative Aptitude',
      'Reasoning Ability',
      'English Comprehension',
    ],
  },
  {
    id: 'ctet-paper-1',
    name: 'CTET Paper 1',
    authority: 'CBSE CTET · Primary Stage (Classes I–V)',
    description:
      'Child Development & Pedagogy, Environmental Studies (EVS), and Primary Mathematics PYQs.',
    subjects: ['Pedagogy & EVS', 'Environment & Science'],
  },
  {
    id: 'ctet-paper-2',
    name: 'CTET Paper 2',
    authority: 'CBSE CTET · Elementary Stage (Classes VI–VIII)',
    description:
      'Child Development & Pedagogy, Mathematics & Science, and Social Studies PYQs.',
    subjects: ['Pedagogy & EVS', 'General Science'],
  },
  {
    id: 'epfo-eo',
    name: 'UPSC EPFO EO / SSA',
    authority: 'Employees’ Provident Fund Organisation',
    description:
      'Enforcement Officer & SSA practice covering Freedom Struggle, Indian Polity, Economy, Accounting & Quant.',
    subjects: [
      'Modern History',
      'Indian Polity',
      'Indian Economy',
      'Banking Awareness',
      'Quantitative Aptitude',
      'English Comprehension',
    ],
  },
  {
    id: 'ugc-net',
    name: 'UGC NET Paper-I & SET',
    authority: 'National Testing Agency · General Paper',
    description:
      'Higher Education System, People & Environment, Logical Reasoning, Data Interpretation, and Comprehension.',
    subjects: [
      'Reasoning Ability',
      'Quantitative Aptitude',
      'Environment & Science',
      'English Comprehension',
      'Indian Polity',
    ],
  },
  {
    id: 'jee-main',
    name: 'JEE Main',
    authority: 'National Testing Agency · B.E. / B.Tech',
    description:
      'Joint Entrance Examination Main chapter-wise and shift-wise PYQs across Physics, Chemistry, and Mathematics.',
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
  },
  {
    id: 'jee-advanced',
    name: 'JEE Advanced',
    authority: 'IIT Joint Admission Board · Paper 1 & 2',
    description:
      'IIT entrance previous year questions covering multi-concept Physics, Chemistry, and Mathematics.',
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
  },
  {
    id: 'mht-cet',
    name: 'MHT CET',
    authority: 'State CET Cell Maharashtra · PCM',
    description:
      'Maharashtra Engineering entrance previous year papers across Physics, Chemistry, and Mathematics.',
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
  },
  {
    id: 'bitsat',
    name: 'BITSAT',
    authority: 'BITS Pilani Admission Test',
    description:
      'Speed-focused Physics, Chemistry, Mathematics, English, and Logical Reasoning past paper questions.',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Reasoning Ability', 'English Comprehension'],
  },
  {
    id: 'comedk',
    name: 'COMEDK',
    authority: 'Consortium of Medical, Engineering & Dental Colleges',
    description:
      'Karnataka UGET engineering PYQs across Physics, Chemistry, and Mathematics.',
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
  },
  {
    id: 'wb-jee',
    name: 'WB JEE',
    authority: 'West Bengal Joint Entrance Examinations Board',
    description:
      'Paper-I Mathematics and Paper-II Physics & Chemistry solved previous year sets.',
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
  },
  {
    id: 'kcet',
    name: 'KCET',
    authority: 'Karnataka Examinations Authority',
    description:
      'Karnataka Common Entrance Test chapter-wise Physics, Chemistry, and Mathematics PYQs.',
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
  },
  {
    id: 'viteee',
    name: 'VITEEE',
    authority: 'VIT Engineering Entrance Examination',
    description:
      'Objective PYQs across Physics, Chemistry, Mathematics, and Aptitude.',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Quantitative Aptitude'],
  },
  {
    id: 'ap-eapcet',
    name: 'AP EAPCET',
    authority: 'JNTUK / APSCHE Engineering',
    description:
      'Andhra Pradesh EAPCET shift-wise Physics, Chemistry, and Mathematics papers.',
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
  },
  {
    id: 'ts-eamcet',
    name: 'TS EAMCET',
    authority: 'JNTUH / TSCHE Engineering',
    description:
      'Telangana EAMCET previous shift questions across Physics, Chemistry, and Mathematics.',
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
  },
  {
    id: 'iat-iiser',
    name: 'IAT (IISER)',
    authority: 'IISER Aptitude Test',
    description:
      'Research aptitude PYQs across Physics, Chemistry, Mathematics, and Biology.',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology'],
  },
  {
    id: 'nest-niser',
    name: 'NEST (NISER)',
    authority: 'National Entrance Screening Test',
    description:
      'NISER & UM-DAE CEBS previous questions in Physics, Chemistry, Mathematics, and Biology.',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology'],
  },
  {
    id: 'kvpy-sa',
    name: 'KVPY SA',
    authority: 'Kishore Vaigyanik Protsahan Yojana · Class 11',
    description:
      'Fellowship aptitude papers covering Physics, Chemistry, Mathematics, and Biology.',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology'],
  },
  {
    id: 'kvpy-sb-sx',
    name: 'KVPY SB/SX',
    authority: 'Kishore Vaigyanik Protsahan Yojana · Class 12',
    description:
      'Senior stream science fellowship PYQs across Physics, Chemistry, Mathematics, and Biology.',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology'],
  },
  {
    id: 'met-manipal',
    name: 'MET (Manipal)',
    authority: 'Manipal Entrance Test',
    description:
      'Engineering entrance questions across Physics, Chemistry, Mathematics, and English.',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'English Comprehension'],
  },
  {
    id: 'neet',
    name: 'NEET',
    authority: 'National Testing Agency · Medical UG',
    description:
      'NEET UG chapter-wise and year-wise PYQs across Biology, Physics, and Chemistry.',
    subjects: ['Biology', 'Physics', 'Chemistry'],
  },
  {
    id: 'mht-cet-biology',
    name: 'MHT CET (Biology)',
    authority: 'State CET Cell Maharashtra · PCB',
    description:
      'Maharashtra Pharmacy & Health Sciences PYQs in Biology, Physics, and Chemistry.',
    subjects: ['Biology', 'Physics', 'Chemistry'],
  },
  {
    id: 'aiims',
    name: 'AIIMS',
    authority: 'All India Institute of Medical Sciences',
    description:
      'AIIMS MBBS past papers across Biology, Physics, Chemistry, and General Knowledge.',
    subjects: ['Biology', 'Physics', 'Chemistry', 'General Awareness'],
  },
  {
    id: 'jipmer',
    name: 'JIPMER',
    authority: 'Jawaharlal Institute of Postgraduate Medical Education',
    description:
      'Medical entrance previous year questions in Biology, Physics, Chemistry, and English.',
    subjects: ['Biology', 'Physics', 'Chemistry', 'English Comprehension'],
  },
  {
    id: 'gate-cse',
    name: 'GATE CSE',
    authority: 'IIT / IISc · Computer Science & IT',
    description:
      'GATE CS & IT previous papers covering Algorithms, OS, DBMS, Engineering Maths, and Aptitude.',
    subjects: ['Computer Science', 'Mathematics', 'Quantitative Aptitude', 'Reasoning Ability'],
  },
  {
    id: 'gate-ece',
    name: 'GATE ECE',
    authority: 'IIT / IISc · Electronics & Communication',
    description:
      'GATE Electronics PYQs across Physics, Engineering Mathematics, and General Aptitude.',
    subjects: ['Physics', 'Mathematics', 'Quantitative Aptitude', 'Reasoning Ability'],
  },
  {
    id: 'gate-ee',
    name: 'GATE EE',
    authority: 'IIT / IISc · Electrical Engineering',
    description:
      'GATE Electrical Engineering solved papers in Electromagnetics, Maths, and Aptitude.',
    subjects: ['Physics', 'Mathematics', 'Quantitative Aptitude', 'Reasoning Ability'],
  },
  {
    id: 'gate-me',
    name: 'GATE ME',
    authority: 'IIT / IISc · Mechanical Engineering',
    description:
      'GATE Mechanical Engineering previous papers across Mechanics, Thermodynamics, Maths, and Aptitude.',
    subjects: ['Physics', 'Mathematics', 'Quantitative Aptitude', 'Reasoning Ability'],
  },
  {
    id: 'gate-ce',
    name: 'GATE CE',
    authority: 'IIT / IISc · Civil Engineering',
    description:
      'GATE Civil Engineering PYQs covering Structural Mechanics, Environmental Science, Maths, and Aptitude.',
    subjects: ['Physics', 'Mathematics', 'Environment & Science', 'Quantitative Aptitude'],
  },
  {
    id: 'gate-pi',
    name: 'GATE PI',
    authority: 'IIT / IISc · Production & Industrial',
    description:
      'GATE Production & Industrial Engineering papers across Maths, Mechanics, and Quantitative Aptitude.',
    subjects: ['Mathematics', 'Physics', 'Quantitative Aptitude', 'Reasoning Ability'],
  },
  {
    id: 'gate-in',
    name: 'GATE IN',
    authority: 'IIT / IISc · Instrumentation Engineering',
    description:
      'GATE Instrumentation previous year papers across Physics, Mathematics, and General Aptitude.',
    subjects: ['Physics', 'Mathematics', 'Quantitative Aptitude', 'Reasoning Ability'],
  },
  {
    id: 'gate-da',
    name: 'GATE Data Science and Artificial Intelligence',
    authority: 'IIT / IISc · DA Paper',
    description:
      'GATE Data Science & AI PYQs covering Algorithms, Databases, Linear Algebra, and Aptitude.',
    subjects: ['Computer Science', 'Mathematics', 'Quantitative Aptitude', 'Reasoning Ability'],
  },
  {
    id: 'cbse-class-12',
    name: 'Class 12',
    authority: 'Central Board of Secondary Education · Board PYQs',
    description:
      'CBSE Class 12 Board previous year questions across Physics, Chemistry, Mathematics, Biology, and Computer Science.',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'Computer Science'],
  },
];

export const UPCOMING_MOCKS: UpcomingMock[] = [
  {
    id: 'mock-upsc-42',
    inDaysText: 'in 5 days',
    title: 'Biweekly All-India UPSC Prelims GS-I Mock 42',
    exam: 'UPSC',
    dateLabel: 'Sunday, 9:30 AM IST',
    durationMins: 120,
    questionsCount: 100,
    registeredCount: 48320,
  },
  {
    id: 'mock-ssc-118',
    inDaysText: 'in 7 days',
    title: 'Weekly SSC CGL Tier-II Mega Test 118',
    exam: 'SSC',
    dateLabel: 'Tuesday, 8:00 PM IST',
    durationMins: 135,
    questionsCount: 130,
    registeredCount: 64190,
  },
  {
    id: 'mock-ibps-29',
    inDaysText: 'in 10 days',
    title: 'IBPS PO Mains Sectional & DI Challenge 29',
    exam: 'Banking',
    dateLabel: 'Friday, 7:00 PM IST',
    durationMins: 90,
    questionsCount: 80,
    registeredCount: 31450,
  },
  {
    id: 'mock-rrb-14',
    inDaysText: 'in 12 days',
    title: 'RRB NTPC CBT-2 Full-Length National Mock 14',
    exam: 'Railways',
    dateLabel: 'Next Sunday, 10:00 AM IST',
    durationMins: 90,
    questionsCount: 120,
    registeredCount: 52800,
  },
];

export const OFFICIAL_NOTICES: OfficialNotice[] = [
  {
    id: 'notice-upsc',
    examId: 'upsc-cse',
    examLabel: 'UPSC CSE',
    windowLabel: 'Prelims & Mains',
    title: 'UPSC Civil Services Examination — GS Paper-I & CSAT PYQ Practice',
    summary:
      'Practice previous year questions across Indian Polity, Modern History, Indian Economy, Geography, and Environment & Science.',
  },
  {
    id: 'notice-ssc',
    examId: 'ssc-cgl',
    examLabel: 'SSC CGL',
    windowLabel: 'Tier-I & Tier-II',
    title: 'Staff Selection Commission CGL — Quantitative Aptitude, Reasoning & GK',
    summary:
      'Drill high-frequency Tier-I and Tier-II previous year questions with accuracy percentages and shortcut explanations.',
  },
  {
    id: 'notice-ibps',
    examId: 'ibps-po',
    examLabel: 'IBPS & SBI PO',
    windowLabel: 'Prelims & Mains',
    title: 'Banking Probationary Officer — RBI Monetary Policy, DI & Reasoning',
    summary:
      'Solve Banking Awareness, Priority Sector Lending, Quantitative Aptitude, and Reasoning Ability objective MCQs.',
  },
  {
    id: 'notice-rrb',
    examId: 'rrb-ntpc',
    examLabel: 'RRB NTPC & ALP',
    windowLabel: 'CBT-1 & CBT-2',
    title: 'Indian Railways Recruitment — NCERT General Science, Maths & GK',
    summary:
      'Prepare with Class 9–10 NCERT Physics, Chemistry, Arithmetic, and Railway General Awareness previous year sets.',
  },
  {
    id: 'notice-nda',
    examId: 'nda-cds',
    examLabel: 'NDA & CDS',
    windowLabel: 'Defence Services',
    title: 'UPSC Defence Exams — General Ability Test & Elementary Mathematics',
    summary:
      'Focused PYQ bank covering Constitutional Polity, Freedom Struggle, Indian Geography, and Quantitative Maths.',
  },
  {
    id: 'notice-pcs',
    examId: 'state-psc',
    examLabel: 'State PCS',
    windowLabel: 'UPPSC · BPSC · RAS',
    title: 'State Civil Services Prelims — Core General Studies Question Bank',
    summary:
      'Combined previous year questions for state public service commission examinations across GS Core subjects.',
  },
];

const BASE_PRACTICE_QUESTIONS: PracticeQuestion[] = [
  // Indian Polity
  {
    id: 1,
    title: 'Money Bill & Joint Sitting Provisions (Article 108 & 110)',
    subject: 'Indian Polity',
    examRef: 'UPSC CSE 2023',
    objective: 'Parliamentary legislative procedure & bicameral deadlocks',
    year: 2023,
    accuracy: 64.2,
    frequency: 6,
    question:
      'With reference to the Parliament of India, consider the following statements regarding a Money Bill:',
    statements: [
      'A Money Bill cannot be introduced in the Rajya Sabha.',
      'The Rajya Sabha cannot amend or reject a Money Bill; it can only return it within 14 days.',
      'There is no provision for a joint sitting under Article 108 to resolve a deadlock over a Money Bill.',
    ],
    options: [
      '1 and 2 only',
      '2 and 3 only',
      '1 and 3 only',
      '1, 2 and 3',
    ],
    correctIndex: 3,
    explanation:
      'All three statements are correct. Under Article 109–110, a Money Bill originates only in Lok Sabha, Rajya Sabha has 14 days with recommendatory powers only, and Article 108 joint sitting does not apply to Money Bills.',
  },
  {
    id: 2,
    title: '42nd vs 44th Constitutional Amendment Emergency Safeguards',
    subject: 'Indian Polity',
    examRef: 'UPSC / CDS 2022',
    objective: 'Emergency provisions (Article 352) & Constitutional Amendments',
    year: 2022,
    accuracy: 49.8,
    frequency: 5,
    question:
      'Which Constitutional Amendment replaced the phrase "internal disturbance" with "armed rebellion" as a ground for declaring National Emergency under Article 352?',
    options: [
      '42nd Amendment Act, 1976',
      '44th Amendment Act, 1978',
      '52nd Amendment Act, 1985',
      '86th Amendment Act, 2002',
    ],
    correctIndex: 1,
    explanation:
      'The 44th Constitutional Amendment Act, 1978 introduced safeguards against misuse of Emergency powers, replacing "internal disturbance" with "armed rebellion" and requiring written Cabinet advice.',
  },
  {
    id: 3,
    title: 'Writ Jurisdiction of Supreme Court & High Courts (Art 32 / 226)',
    subject: 'Indian Polity',
    examRef: 'State PCS 2024',
    objective: 'Fundamental Rights enforcement & Judicial Writs',
    year: 2024,
    accuracy: 71.4,
    frequency: 5,
    question:
      'Under the Constitution of India, which writ is issued by a higher court to a lower court or tribunal to prevent it from exceeding its jurisdiction?',
    options: ['Mandamus', 'Quo-Warranto', 'Prohibition', 'Habeas Corpus'],
    correctIndex: 2,
    explanation:
      'Prohibition ("to forbid") is issued by a higher court to a lower court or quasi-judicial tribunal to prevent it from exceeding its jurisdiction.',
  },
  {
    id: 4,
    title: 'Fundamental Rights Available Exclusively to Indian Citizens',
    subject: 'Indian Polity',
    examRef: 'UPSC CSE 2021',
    objective: 'Distinction between Articles 15, 16, 19, 29, 30 vs universal rights',
    year: 2021,
    accuracy: 58.6,
    frequency: 6,
    question:
      'Which of the following sets of Fundamental Rights are guaranteed ONLY to citizens of India and NOT to foreigners?',
    options: [
      'Articles 14, 20, 21 and 21A',
      'Articles 15, 16, 19, 29 and 30',
      'Articles 17, 23, 24 and 25',
      'Articles 22, 26, 27 and 28',
    ],
    correctIndex: 1,
    explanation:
      'Articles 15, 16, 19, 29, and 30 are exclusively available to citizens of India, while Articles 14, 20, 21, 21A, 22, 23, 24, 25, 26, 27, and 28 apply to both citizens and foreigners (except enemy aliens).',
  },
  {
    id: 5,
    title: 'Parliamentary Committees: Estimates vs Public Accounts',
    subject: 'Indian Polity',
    examRef: 'UPSC / SSC CGL 2023',
    objective: 'Financial oversight committees & composition rules',
    year: 2023,
    accuracy: 54.0,
    frequency: 4,
    question:
      'Consider the following statements about Financial Committees of Parliament:',
    statements: [
      'All 30 members of the Estimates Committee are drawn exclusively from the Lok Sabha.',
      'The Public Accounts Committee consists of 15 members from Lok Sabha and 7 from Rajya Sabha.',
    ],
    options: [
      '1 only',
      '2 only',
      'Both 1 and 2',
      'Neither 1 nor 2',
    ],
    correctIndex: 2,
    explanation:
      'Both statements are accurate. The Estimates Committee (30 members) is purely a Lok Sabha committee, while PAC has 22 members (15 LS + 7 RS).',
  },

  // Modern History
  {
    id: 6,
    title: '1907 Surat Split & Moderate-Extremist Ideologies',
    subject: 'Modern History',
    examRef: 'UPSC CSE 2021',
    objective: 'Swadeshi Movement & Indian National Congress factional split',
    year: 2021,
    accuracy: 61.3,
    frequency: 5,
    question:
      'The famous "Surat Split" of the Indian National Congress in 1907 occurred primarily over differences regarding:',
    options: [
      'Whether to support the Partition of Bengal or accept Morley-Minto Reforms.',
      'The scope and methods of the Swadeshi and Boycott Movement and the choice of Congress President.',
      'The signing of the Lucknow Pact with the All-India Muslim League.',
      'Acceptance of the Gandhi-Irwin Pact prior to the Second Round Table Conference.',
    ],
    correctIndex: 1,
    explanation:
      'At the 1907 Surat Session, Moderates led by Rash Behari Ghosh wanted to confine Swadeshi and Boycott to Bengal, while Extremists (Lal-Bal-Pal) wanted to extend it nationwide.',
  },
  {
    id: 7,
    title: 'Ilbert Bill Controversy & Judicial Equality (1883)',
    subject: 'Modern History',
    examRef: 'UPSC / CDS 2023',
    objective: 'Lord Ripon reforms & growth of organized nationalism',
    year: 2023,
    accuracy: 56.1,
    frequency: 4,
    question:
      'During the viceroyalty of Lord Ripon, the Ilbert Bill (1883) was introduced to:',
    options: [
      'Abolish the Vernacular Press Act across British provinces.',
      'Empower Indian District Magistrates and Sessions Judges to try European British subjects.',
      'Reduce the maximum age limit for the Indian Civil Service examination.',
      'Establish provincial legislative councils with elected majority.',
    ],
    correctIndex: 1,
    explanation:
      'Introduced by C.P. Ilbert in 1883 under Lord Ripon, the Ilbert Bill sought to remove racial disqualification by allowing senior Indian judges to try European British subjects.',
  },
  {
    id: 8,
    title: 'Government of India Act 1919 & Dyarchy in Provinces',
    subject: 'Modern History',
    examRef: 'UPSC CSE 2022',
    objective: 'Montagu-Chelmsford Reforms & constitutional evolution',
    year: 2022,
    accuracy: 45.7,
    frequency: 6,
    question:
      'Under the Montagu-Chelmsford Reforms (Government of India Act, 1919), which subjects were classified as "Reserved" in the provinces?',
    statements: [
      'Law and order, Police, and Land Revenue',
      'Local Self-Government and Public Health',
      'Education and Agriculture',
    ],
    options: [
      '1 only',
      '1 and 2 only',
      '2 and 3 only',
      '1, 2 and 3',
    ],
    correctIndex: 0,
    explanation:
      'Under Dyarchy (1919 Act), critical subjects like Finance, Law & Order, Police, and Land Revenue were Reserved under the Governor, while Local Self-Government, Health, and Education were Transferred to Indian ministers.',
  },
  {
    id: 9,
    title: 'Chronology of Gandhian Satyagrahas (1917–1918)',
    subject: 'Modern History',
    examRef: 'State PCS 2023',
    objective: 'Early mass mobilization: Champaran, Ahmedabad Mill, Kheda',
    year: 2023,
    accuracy: 77.2,
    frequency: 5,
    question:
      'Which was Mahatma Gandhi’s first Civil Disobedience movement in India against the Tinkathia indigo system?',
    options: [
      'Kheda Satyagraha',
      'Champaran Satyagraha',
      'Ahmedabad Mill Strike',
      'Bardoli Satyagraha',
    ],
    correctIndex: 1,
    explanation:
      'Champaran Satyagraha (1917) in Bihar was Gandhi’s first Civil Disobedience movement in India, followed by Ahmedabad Mill Strike (Hunger Strike, 1918) and Kheda Satyagraha (Non-Cooperation, 1918).',
  },

  // Indian Economy
  {
    id: 10,
    title: 'Fiscal Deficit vs Primary Deficit Calculation',
    subject: 'Indian Economy',
    examRef: 'UPSC / UPPSC 2023',
    objective: 'Union Budget accounting & debt servicing indicators',
    year: 2023,
    accuracy: 73.5,
    frequency: 5,
    question:
      'In Union Government budgeting, "Primary Deficit" is mathematically defined as:',
    options: [
      'Revenue Deficit minus Capital Expenditure',
      'Fiscal Deficit minus Interest Payments',
      'Total Expenditure minus Total Revenue Receipts',
      'Monetized Deficit plus External Borrowings',
    ],
    correctIndex: 1,
    explanation:
      'Primary Deficit = Fiscal Deficit − Interest Payments on previous borrowings. It measures current borrowing required excluding past debt servicing.',
  },
  {
    id: 11,
    title: 'Balance of Payments: Current vs Capital Account',
    subject: 'Indian Economy',
    examRef: 'UPSC CSE 2022',
    objective: 'External sector accounting & FDI/remittance classification',
    year: 2022,
    accuracy: 49.1,
    frequency: 5,
    question:
      'Which of the following is NOT included under the Current Account of India’s Balance of Payments (BoP)?',
    options: [
      'Merchandise exports and imports',
      'Remittances sent by Indians working abroad',
      'Foreign Direct Investment (FDI) inflows into Indian startups',
      'Net export of software and IT services',
    ],
    correctIndex: 2,
    explanation:
      'FDI and Foreign Portfolio Investment (FPI) are recorded under the Capital Account of Balance of Payments, whereas goods trade, services trade, and remittances belong to the Current Account.',
  },
  {
    id: 12,
    title: 'GDP Deflator vs Consumer Price Index (CPI)',
    subject: 'Indian Economy',
    examRef: 'UPSC CSE 2023',
    objective: 'Inflation measurement baskets & national income accounting',
    year: 2023,
    accuracy: 55.9,
    frequency: 4,
    question:
      'With reference to inflation measurement in India, consider the following statements:',
    statements: [
      'The GDP Deflator covers all goods and services produced domestically, whereas CPI covers a representative consumption basket including imported goods.',
      'RBI Monetary Policy Committee (MPC) uses CPI (Combined) as the nominal anchor for inflation targeting.',
    ],
    options: [
      '1 only',
      '2 only',
      'Both 1 and 2',
      'Neither 1 nor 2',
    ],
    correctIndex: 2,
    explanation:
      'Both statements are correct. CPI (Combined) released by NSO is the RBI MPC target (4% +/- 2%), and includes imported consumer items unlike the GDP Deflator.',
  },

  // Geography
  {
    id: 13,
    title: 'Western Ghats & Peninsular River Origins',
    subject: 'Geography',
    examRef: 'UPSC / State PCS 2023',
    objective: 'Indian drainage systems & east-flowing rivers',
    year: 2023,
    accuracy: 48.2,
    frequency: 5,
    question:
      'Which of the following east-flowing rivers of Peninsular India originates in the Brahmagiri Range of the Western Ghats in Karnataka?',
    options: ['Godavari', 'Krishna', 'Kaveri', 'Mahanadi'],
    correctIndex: 2,
    explanation:
      'The Kaveri river originates at Talakaveri in the Brahmagiri Range of Kodagu district, Karnataka. Godavari rises at Trimbakeshwar, Krishna at Mahabaleshwar, and Mahanadi in Sihawa.',
  },
  {
    id: 14,
    title: 'Karewa Formations & Saffron Cultivation',
    subject: 'Geography',
    examRef: 'UPSC / CDS 2022',
    objective: 'Physiography of Himalayas & lacustrine soil deposits',
    year: 2022,
    accuracy: 76.4,
    frequency: 4,
    question:
      'The lacustrine deposits known as "Karewas", famous for the cultivation of Zafran (saffron), are found in which region?',
    options: [
      'Kumaon Himalayas',
      'Kashmir Valley',
      'Sikkim & Darjeeling Hills',
      'Meghalaya Plateau',
    ],
    correctIndex: 1,
    explanation:
      'Karewas are thick deposits of glacial clay and other materials embedded with moraines found in the Kashmir Valley, ideal for saffron (Zafran), almonds, and apples.',
  },
  {
    id: 15,
    title: 'Indian Standard Time (IST) Meridian States',
    subject: 'Geography',
    examRef: 'CDS / State PCS 2023',
    objective: '82°30′ E longitude & geographical extent of India',
    year: 2023,
    accuracy: 60.5,
    frequency: 4,
    question:
      'The Standard Meridian of India (82°30′ E) passes through which of the following groups of states?',
    options: [
      'Uttar Pradesh, Madhya Pradesh, Chhattisgarh, Odisha, Andhra Pradesh',
      'Uttar Pradesh, Bihar, Jharkhand, Odisha, Telangana',
      'Uttarakhand, Madhya Pradesh, Chhattisgarh, Odisha, Tamil Nadu',
      'Uttar Pradesh, Rajasthan, Chhattisgarh, Odisha, Andhra Pradesh',
    ],
    correctIndex: 0,
    explanation:
      'IST (82°30′ E) passes through 5 states: Uttar Pradesh (Mirzapur/Prayagraj), Madhya Pradesh, Chhattisgarh, Odisha, and Andhra Pradesh.',
  },

  // Environment & Science
  {
    id: 16,
    title: 'Ramsar Convention & Montreux Record Criteria',
    subject: 'Environment & Science',
    examRef: 'UPSC CSE 2023',
    objective: 'Wetland conservation treaties & threatened Indian sites',
    year: 2023,
    accuracy: 58.3,
    frequency: 6,
    question:
      'In India, which two wetlands are currently listed on the Montreux Record under the Ramsar Convention due to ecological changes?',
    options: [
      'Chilika Lake and Wular Lake',
      'Keoladeo National Park and Loktak Lake',
      'Sambhar Lake and Vembanad Wetland',
      'Harike Wetland and Kolleru Lake',
    ],
    correctIndex: 1,
    explanation:
      'Keoladeo National Park (Rajasthan) and Loktak Lake (Manipur) are listed in the Montreux Record. Chilika Lake was removed in 2002 after successful restoration.',
  },
  {
    id: 17,
    title: 'Gadgil & Kasturirangan Committees on Western Ghats',
    subject: 'Environment & Science',
    examRef: 'UPSC CSE 2021',
    objective: 'Ecologically Sensitive Areas (ESA) governance',
    year: 2021,
    accuracy: 74.1,
    frequency: 4,
    question:
      'The Gadgil Committee Report and Kasturirangan Committee Report, frequently in news, are related to:',
    options: [
      'Inter-linking of Himalayan and Peninsular rivers',
      'Protection of Ecologically Sensitive Areas in the Western Ghats',
      'Coastal Regulation Zone reforms in Sundarbans',
      'National Clean Air Programme benchmarks',
    ],
    correctIndex: 1,
    explanation:
      'Both the Madhav Gadgil Panel (2011) and K. Kasturirangan Working Group (2013) were constituted to demarcate Ecologically Sensitive Areas (ESAs) in the Western Ghats.',
  },
  {
    id: 18,
    title: 'Biological Oxygen Demand (BOD) & Water Pollution',
    subject: 'Environment & Science',
    examRef: 'UPSC CSE 2020',
    objective: 'Aquatic ecosystem health & organic pollutant indicators',
    year: 2020,
    accuracy: 79.0,
    frequency: 4,
    question:
      'A high value of Biological Oxygen Demand (BOD) in a river water sample indicates that:',
    options: [
      'The water is rich in dissolved oxygen and free of microbes.',
      'The water has high biodegradable organic pollution.',
      'The water contains only heavy metal industrial toxins.',
      'Photosynthesis by aquatic plants has peaked.',
    ],
    correctIndex: 1,
    explanation:
      'BOD measures the oxygen required by aerobic bacteria to break down organic matter; higher BOD means heavier organic pollution and lower dissolved oxygen.',
  },

  // Quantitative Aptitude
  {
    id: 19,
    title: 'Mixture, Ratio & Replacement Formula',
    subject: 'Quantitative Aptitude',
    examRef: 'SSC CGL Tier-II 2024',
    objective: 'Successive replacement arithmetic shortcut',
    year: 2024,
    accuracy: 57.4,
    frequency: 6,
    question:
      'A container holds 80 litres of pure milk. 8 litres of milk is drawn out and replaced with water. This process is repeated once more. How much milk (in litres) remains in the container?',
    options: ['64.0 litres', '64.8 litres', '65.6 litres', '66.4 litres'],
    correctIndex: 1,
    explanation:
      'Remaining milk = Initial × (1 - Removed / Total)^n = 80 × (1 - 8/80)² = 80 × (9/10)² = 80 × 0.81 = 64.8 litres.',
  },
  {
    id: 20,
    title: 'Time, Work & Alternate Days Efficiency',
    subject: 'Quantitative Aptitude',
    examRef: 'RRB NTPC / SSC CGL 2024',
    objective: 'LCM efficiency method for alternating work cycles',
    year: 2024,
    accuracy: 62.0,
    frequency: 5,
    question:
      'A can complete a task in 12 days and B can complete the same task in 18 days. If they work on alternate days starting with A, in how many days will the task be finished?',
    options: ['14 days', '14.33 days', '14.5 days', '15 days'],
    correctIndex: 1,
    explanation:
      'Total work = LCM(12, 18) = 36 units. A = 3 units/day, B = 2 units/day. In 14 days (7 pairs), 35 units are done. Remaining 1 unit is finished by A in 1/3 day = 14.33 days.',
  },
  {
    id: 21,
    title: 'Compound Interest Half-Yearly Effective Rate',
    subject: 'Quantitative Aptitude',
    examRef: 'IBPS PO Prelims 2024',
    objective: 'Compounding frequency & effective annual interest',
    year: 2024,
    accuracy: 69.8,
    frequency: 5,
    question:
      'Find the compound interest on Rs. 10,000 for 1 year at 10% per annum compounded half-yearly.',
    options: ['Rs. 1,000', 'Rs. 1,025', 'Rs. 1,050', 'Rs. 1,100'],
    correctIndex: 1,
    explanation:
      'Half-yearly rate = 5%, periods = 2. Amount = 10000 × (1.05)² = 10000 × 1.1025 = Rs. 11,025. Compound Interest = Rs. 1,025.',
  },
  {
    id: 22,
    title: 'Algebraic Identity: x + 1/x to x³ + 1/x³',
    subject: 'Quantitative Aptitude',
    examRef: 'SSC CGL Tier-I 2024',
    objective: 'Rapid algebraic evaluation (k³ − 3k)',
    year: 2024,
    accuracy: 74.6,
    frequency: 6,
    question: 'If x + (1 / x) = 5, what is the value of x³ + (1 / x³)?',
    options: ['110', '115', '125', '140'],
    correctIndex: 0,
    explanation:
      'Using k³ − 3k where k = 5: 5³ − 3(5) = 125 − 15 = 110.',
  },

  // Banking Awareness
  {
    id: 23,
    title: 'RBI Monetary Policy Tools & Repo Rate Impact',
    subject: 'Banking Awareness',
    examRef: 'IBPS PO / RBI Grade B 2023',
    objective: 'Liquidity Adjustment Facility & inflation control',
    year: 2023,
    accuracy: 78.1,
    frequency: 6,
    question:
      'When the Reserve Bank of India (RBI) increases the Repo Rate by 50 basis points, what is the most likely immediate effect on the banking system?',
    options: [
      'Commercial banks can borrow short-term funds from RBI at a lower interest cost.',
      'Liquidity in the banking system increases sharply, encouraging cheaper retail loans.',
      'Borrowing from RBI becomes costlier for commercial banks, tending to tighten liquidity and curb inflation.',
      'The Statutory Liquidity Ratio (SLR) automatically drops to zero.',
    ],
    correctIndex: 2,
    explanation:
      'The Repo Rate is the rate at which RBI lends short-term funds to commercial banks against securities. Increasing it raises borrowing costs and tightens liquidity.',
  },
  {
    id: 24,
    title: 'Priority Sector Lending (PSL) Targets for Domestic Banks',
    subject: 'Banking Awareness',
    examRef: 'SBI PO Mains 2024',
    objective: 'RBI PSL norms & Adjusted Net Bank Credit (ANBC)',
    year: 2024,
    accuracy: 63.4,
    frequency: 5,
    question:
      'As per RBI Priority Sector Lending (PSL) norms, domestic scheduled commercial banks are mandated to lend what percentage of Adjusted Net Bank Credit (ANBC) to priority sectors?',
    options: ['25%', '32%', '40%', '50%'],
    correctIndex: 2,
    explanation:
      'Domestic commercial banks must direct 40% of their Adjusted Net Bank Credit (ANBC) toward priority sectors such as agriculture, MSMEs, export credit, education, and housing.',
  },
  {
    id: 25,
    title: 'Prompt Corrective Action (PCA) Framework Triggers',
    subject: 'Banking Awareness',
    examRef: 'IBPS PO Mains 2023',
    objective: 'Supervisory bank health thresholds (CRAR, NNPA, Leverage)',
    year: 2023,
    accuracy: 47.5,
    frequency: 4,
    question:
      'Under RBI’s revised Prompt Corrective Action (PCA) framework for Scheduled Commercial Banks, which parameters are monitored as key risk indicators?',
    options: [
      'Capital, Asset Quality, and Leverage',
      'Repo Rate, Reverse Repo, and Cash Reserve Ratio',
      'Current Account Deficit and Sovereign Bond Yield',
      'UPI Transaction Volume and ATM Density',
    ],
    correctIndex: 0,
    explanation:
      'RBI’s revised PCA framework monitors Capital (CRAR / CET1), Asset Quality (Net NPA ratio), and Leverage (Tier 1 Leverage Ratio).',
  },

  // General Awareness
  {
    id: 26,
    title: 'Classical Dances of India & States of Origin',
    subject: 'General Awareness',
    examRef: 'SSC CGL Tier-I 2024',
    objective: 'Indian Art & Culture — Sangeet Natak Akademi dances',
    year: 2024,
    accuracy: 81.2,
    frequency: 5,
    question:
      'Sattriya, recognized as one of the eight classical dance forms of India by Sangeet Natak Akademi, originated in which state?',
    options: ['Odisha', 'Manipur', 'Assam', 'Kerala'],
    correctIndex: 2,
    explanation:
      'Sattriya originated in the Vaishnava monasteries (Sattras) of Assam in the 15th century, attributed to scholar-saint Srimanta Sankardev.',
  },
  {
    id: 27,
    title: 'Finance Commission Constitutional Mandate (Article 280)',
    subject: 'General Awareness',
    examRef: 'SSC CGL / RRB NTPC 2024',
    objective: 'Constitutional bodies & Centre-State tax devolution',
    year: 2024,
    accuracy: 66.0,
    frequency: 5,
    question:
      'Which Article of the Indian Constitution empowers the President of India to constitute a Finance Commission every five years?',
    options: ['Article 263', 'Article 280', 'Article 312', 'Article 324'],
    correctIndex: 1,
    explanation:
      'Article 280 provides for a Finance Commission as a quasi-judicial body constituted by the President every fifth year to recommend tax devolution between Centre and States.',
  },
  {
    id: 28,
    title: 'Major Indian Folk Paintings & Regions',
    subject: 'General Awareness',
    examRef: 'SSC CHSL / CGL 2023',
    objective: 'Regional heritage crafts & GI-tagged art forms',
    year: 2023,
    accuracy: 63.7,
    frequency: 4,
    question:
      'Pattachitra, a traditional cloth-based scroll painting known for intricate mythological motifs, primarily belongs to:',
    options: ['Bihar', 'Odisha & West Bengal', 'Maharashtra', 'Rajasthan'],
    correctIndex: 1,
    explanation:
      'Pattachitra is a traditional cloth-based scroll painting native to Odisha and parts of West Bengal, while Madhubani belongs to Bihar and Warli to Maharashtra.',
  },

  // Reasoning Ability
  {
    id: 29,
    title: 'Number Series & Second-Order Difference Pattern',
    subject: 'Reasoning Ability',
    examRef: 'SSC CGL / IBPS PO 2024',
    objective: 'Arithmetic progression of differences in number sequences',
    year: 2024,
    accuracy: 77.3,
    frequency: 6,
    question:
      'Find the missing term in the series: 7, 13, 25, 43, 67, ?',
    options: ['93', '95', '97', '101'],
    correctIndex: 2,
    explanation:
      'Differences between consecutive terms are +6, +12, +18, +24. Next difference is +30. Hence 67 + 30 = 97.',
  },
  {
    id: 30,
    title: 'Syllogism & Complementary Either-Or Deduction',
    subject: 'Reasoning Ability',
    examRef: 'IBPS PO Prelims 2024',
    objective: 'Venn logic & complementary conclusion pairs',
    year: 2024,
    accuracy: 60.1,
    frequency: 5,
    question:
      'Statements: All rivers are lakes. Some lakes are oceans. Conclusion I: Some rivers are oceans. Conclusion II: No river is an ocean. Which follows?',
    options: [
      'Only Conclusion I follows',
      'Only Conclusion II follows',
      'Either Conclusion I or II follows',
      'Neither Conclusion I nor II follows',
    ],
    correctIndex: 2,
    explanation:
      'Individually neither I nor II is definitely true, as rivers and oceans have no direct stated relation. However, "Some A are B" and "No A is B" form a complementary Either-Or pair.',
  },
  {
    id: 31,
    title: 'Mirror Clock & Relative Angle Between Hands',
    subject: 'Reasoning Ability',
    examRef: 'RRB NTPC / SSC CGL 2023',
    objective: 'Clock angle formula |30H − 5.5M|',
    year: 2023,
    accuracy: 64.5,
    frequency: 4,
    question:
      'What is the acute angle between the hour hand and the minute hand of a clock at 4:20?',
    options: ['0°', '10°', '15°', '20°'],
    correctIndex: 1,
    explanation:
      'Angle = |30H − (11/2)M| = |30(4) − 5.5(20)| = |120 − 110| = 10°.',
  },

  // English Comprehension
  {
    id: 32,
    title: 'Subject-Verb Agreement with Neither...Nor',
    subject: 'English Comprehension',
    examRef: 'SSC CGL Tier-II 2024',
    objective: 'Correlative conjunctions & proximity verb rule',
    year: 2024,
    accuracy: 74.0,
    frequency: 6,
    question:
      'Choose the grammatically correct sentence among the following:',
    options: [
      'Neither the officer nor his assistants was present at the briefing.',
      'Neither the officer nor his assistants were present at the briefing.',
      'The committee have disagreed on its final recommendation.',
      'One of my friend live in New Delhi.',
    ],
    correctIndex: 1,
    explanation:
      'With "neither...nor", the verb agrees with the nearest subject ("assistants", which is plural), so "were present" is grammatically accurate.',
  },
  {
    id: 33,
    title: 'One-Word Substitution in Official Prose',
    subject: 'English Comprehension',
    examRef: 'IBPS PO / SSC CGL 2023',
    objective: 'Precision vocabulary & lexical substitution',
    year: 2023,
    accuracy: 68.4,
    frequency: 5,
    question:
      'Select the most appropriate one-word substitution for: "A person who is fluent in two languages."',
    options: ['Polyglot', 'Bilingual', 'Linguist', 'Orator'],
    correctIndex: 1,
    explanation:
      'Bilingual refers specifically to a person fluent in two languages, while Polyglot refers to someone knowing several languages.',
  },
  {
    id: 34,
    title: 'Active to Passive Voice Conversion in Interrogatives',
    subject: 'English Comprehension',
    examRef: 'SSC CGL Tier-II 2024',
    objective: 'Voice transformation preserving tense and agency',
    year: 2024,
    accuracy: 61.8,
    frequency: 5,
    question:
      'Select the correct passive form of: "Who drafted the departmental circular?"',
    options: [
      'By whom was the departmental circular drafted?',
      'Who was drafted by the departmental circular?',
      'By whom the departmental circular was drafted?',
      'Whom had drafted the departmental circular?',
    ],
    correctIndex: 0,
    explanation:
      '"Who" in simple past active becomes "By whom + was + object + V3" in passive interrogative structure.',
  },

  // General Science
  {
    id: 35,
    title: 'Convex vs Concave Mirror Applications in Optics',
    subject: 'General Science',
    examRef: 'RRB NTPC / ALP 2024',
    objective: 'NCERT Class 10 Light — spherical mirror image formation',
    year: 2024,
    accuracy: 72.1,
    frequency: 6,
    question:
      'Which type of mirror is used as a rear-view mirror in vehicles to obtain a wider field of view with erect diminished images?',
    options: ['Plane mirror', 'Concave mirror', 'Convex mirror', 'Parabolic mirror'],
    correctIndex: 2,
    explanation:
      'A convex mirror always forms a virtual, erect, and diminished image regardless of object distance, providing a wider field of view for drivers.',
  },
  {
    id: 36,
    title: 'Chemical Formula of Plaster of Paris & Gypsum',
    subject: 'General Science',
    examRef: 'RRB Group D / NTPC 2023',
    objective: 'NCERT Class 10 Acids, Bases & Salts industrial compounds',
    year: 2023,
    accuracy: 65.3,
    frequency: 5,
    question:
      'Plaster of Paris is obtained by heating Gypsum (CaSO4·2H2O) at 373 K. What is the chemical formula of Plaster of Paris?',
    options: [
      'CaOCl2',
      'CaSO4·½H2O',
      'NaHCO3',
      'Na2CO3·10H2O',
    ],
    correctIndex: 1,
    explanation:
      'Heating gypsum at 373 K removes 1.5 water molecules to form Calcium Sulphate Hemihydrate (CaSO4·½H2O), known as Plaster of Paris.',
  },
  {
    id: 37,
    title: 'Ohm’s Law & Parallel Circuit Equivalent Resistance',
    subject: 'General Science',
    examRef: 'RRB ALP CBT-2 2024',
    objective: 'NCERT Class 10 Electricity numerical applications',
    year: 2024,
    accuracy: 58.9,
    frequency: 5,
    question:
      'Two resistors of 6 Ω and 3 Ω are connected in parallel across a 12 V battery. What is the total current drawn from the battery?',
    options: ['2 A', '4 A', '6 A', '9 A'],
    correctIndex: 2,
    explanation:
      '1/Req = 1/6 + 1/3 = 3/6 = 1/2, so Req = 2 Ω. By Ohm’s Law, I = V / Req = 12 V / 2 Ω = 6 A.',
  },
];

function tagBaseQuestion(q: PracticeQuestion): PracticeQuestion {
  if (q.id <= 18) {
    return {
      ...q,
      examId: 'upsc-cse',
      section: q.subject,
      chapter: q.objective.split('&')[0].split('—')[0].trim(),
      questionType: 'mcq',
      marks: { positive: 2, negative: 0.66 },
    };
  }
  if (q.id === 19 || q.id === 22 || (q.id >= 26 && q.id <= 34)) {
    return {
      ...q,
      examId: 'ssc-cgl',
      section: q.subject,
      chapter: q.objective.split('&')[0].split('—')[0].trim(),
      questionType: 'mcq',
      marks: { positive: 2, negative: 0.5 },
    };
  }
  if (q.id === 21 || (q.id >= 23 && q.id <= 25)) {
    return {
      ...q,
      examId: 'ibps-po',
      section: q.subject,
      chapter: q.objective.split('&')[0].split('—')[0].trim(),
      questionType: 'mcq',
      marks: { positive: 1, negative: 0.25 },
    };
  }
  return {
    ...q,
    examId: 'rrb-ntpc',
    section: q.subject,
    chapter: q.objective.split('&')[0].split('—')[0].trim(),
    questionType: 'mcq',
    marks: { positive: 1, negative: 0.33 },
  };
}

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  ...BASE_PRACTICE_QUESTIONS.map(tagBaseQuestion),
  ...SSC_CGL_2020_SHIFT2_QUESTIONS.map((q) => ({
    ...q,
    examId: 'ssc-cgl',
    section: q.subject,
    chapter:
      q.subject === 'Reasoning Ability'
        ? 'General Intelligence & Reasoning'
        : q.subject === 'General Awareness'
        ? 'General Awareness & Static GK'
        : q.subject === 'Quantitative Aptitude'
        ? 'Arithmetic & Advanced Maths'
        : 'Grammar & Comprehension',
    questionType: 'mcq' as const,
    marks: { positive: 2, negative: 0.5 },
  })),
  ...EXAM_SPECIFIC_QUESTIONS,
];
