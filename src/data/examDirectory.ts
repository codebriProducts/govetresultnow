export interface DirectoryExamItem {
  id: string;
  name: string;
  catalogExamId: string;
  shortTag: string;
  iconUrl: string;
  accentHex: string;
  accentSoftHex: string;
  papersCount: string;
  pdfAssetUrl?: string;
  csvAssetUrl?: string;
}

export interface DirectoryCategory {
  id: string;
  title: string;
  shortLabel: string;
  dotHex: string;
  exams: DirectoryExamItem[];
}

export const EXAM_DIRECTORY_CATEGORIES: DirectoryCategory[] = [
  {
    id: 'jee',
    title: 'Joint Entrance Examination',
    shortLabel: 'JEE',
    dotHex: '#D97706',
    exams: [
      {
        id: 'jee-main',
        name: 'JEE Main',
        catalogExamId: 'jee-main',
        shortTag: 'NTA',
        iconUrl: '/assets/exams/jee-main.png',
        accentHex: '#D97706',
        accentSoftHex: '#FEF3C7',
        papersCount: '2019–2024 Shifts',
      },
      {
        id: 'jee-advanced',
        name: 'JEE Advanced',
        catalogExamId: 'jee-advanced',
        shortTag: 'IIT',
        iconUrl: '/assets/exams/jee-advanced.png',
        accentHex: '#2563EB',
        accentSoftHex: '#DBEAFE',
        papersCount: '2015–2024 Papers',
      },
    ],
  },
  {
    id: 'medical',
    title: 'NEET (Medical)',
    shortLabel: 'NEET',
    dotHex: '#16A34A',
    exams: [
      {
        id: 'neet',
        name: 'NEET',
        catalogExamId: 'neet',
        shortTag: 'NEET',
        iconUrl: '/assets/exams/neet.png',
        accentHex: '#059669',
        accentSoftHex: '#D1FAE5',
        papersCount: '2016–2024 Papers',
      },
    ],
  },
  {
    id: 'civil-services',
    title: 'Civil Services',
    shortLabel: 'Civil Services',
    dotHex: '#64748B',
    exams: [
      {
        id: 'upsc-civil-service',
        name: 'UPSC Civil Service',
        catalogExamId: 'upsc-cse',
        shortTag: 'IAS',
        iconUrl: '/assets/exams/upsc-civil-service.png',
        accentHex: '#475569',
        accentSoftHex: '#F1F5F9',
        papersCount: '2014–2024 GS & CSAT',
      },
    ],
  },
  {
    id: 'defence',
    title: 'Defence',
    shortLabel: 'Defence',
    dotHex: '#CA8A04',
    exams: [
      {
        id: 'nda',
        name: 'NDA',
        catalogExamId: 'nda-cds',
        shortTag: 'NDA',
        iconUrl: '/assets/exams/nda.png',
        accentHex: '#92400E',
        accentSoftHex: '#FEF3C7',
        papersCount: '2016–2024 Papers',
      },
      {
        id: 'agniveer-gd',
        name: 'Indian Army Agniveer GD',
        catalogExamId: 'afcat-agniveer',
        shortTag: 'ARMY',
        iconUrl: '/assets/exams/indian-army-agniveer-gd.png',
        accentHex: '#4D7C0F',
        accentSoftHex: '#ECFCCB',
        papersCount: '2022–2024 Sets',
      },
    ],
  },
  {
    id: 'ssc',
    title: 'Staff Selection Commission',
    shortLabel: 'SSC',
    dotHex: '#DC2626',
    exams: [
      {
        id: 'ssc-cgl-tier-1',
        name: 'SSC CGL Tier I',
        catalogExamId: 'ssc-cgl',
        shortTag: 'CGL',
        iconUrl: '/assets/exams/ssc-cgl-tier-i.png',
        accentHex: '#B91C1C',
        accentSoftHex: '#FEE2E2',
        papersCount: '2020–2024 Shifts',
        pdfAssetUrl:
          '/assets/aistudio/toaz.info-ssc-cgl-tier-i-last-5-year-papers-e-book-www-sscportalin-pr_305d290e4c4d2badfeeef9d36a666132_e135efc7.pdf',
        csvAssetUrl:
          '/assets/aistudio/SSC_CGL_2020_Tier1_23Aug2021_Shift2_0bd51222.csv',
      },
      {
        id: 'ssc-chsl-tier-1',
        name: 'SSC CHSL Tier I',
        catalogExamId: 'ssc-chsl',
        shortTag: 'CHSL',
        iconUrl: '/assets/exams/ssc-chsl-tier-i.png',
        accentHex: '#B91C1C',
        accentSoftHex: '#FEE2E2',
        papersCount: '2020–2024 Shifts',
      },
      {
        id: 'ssc-gd-constable',
        name: 'SSC GD Constable',
        catalogExamId: 'ssc-mts-gd',
        shortTag: 'GD',
        iconUrl: '/assets/exams/ssc-gd-constable.png',
        accentHex: '#B91C1C',
        accentSoftHex: '#FEE2E2',
        papersCount: '2021–2024 Shifts',
      },
    ],
  },
  {
    id: 'railways',
    title: 'Railways',
    shortLabel: 'Railways',
    dotHex: '#E11D48',
    exams: [
      {
        id: 'rrb-ntpc',
        name: 'RRB NTPC',
        catalogExamId: 'rrb-ntpc',
        shortTag: 'RRB',
        iconUrl: '/assets/exams/rrb-ntpc.png',
        accentHex: '#E11D48',
        accentSoftHex: '#FFE4E6',
        papersCount: '2016–2024 CBT Shifts',
      },
      {
        id: 'rrb-ntpc-ug',
        name: 'RRB NTPC Undergraduate',
        catalogExamId: 'rrb-group-d',
        shortTag: 'UG',
        iconUrl: '/assets/exams/rrb-ntpc-ug.png',
        accentHex: '#E11D48',
        accentSoftHex: '#FFE4E6',
        papersCount: '2019–2024 CBT Shifts',
      },
    ],
  },
  {
    id: 'teaching',
    title: 'Teaching',
    shortLabel: 'Teaching',
    dotHex: '#EA580C',
    exams: [
      {
        id: 'ctet-paper-1',
        name: 'CTET Paper 1',
        catalogExamId: 'ctet-paper-1',
        shortTag: 'PRT',
        iconUrl: '/assets/exams/ctet-paper-1.png',
        accentHex: '#D97706',
        accentSoftHex: '#FEF3C7',
        papersCount: '2018–2024 Papers',
      },
      {
        id: 'ctet-paper-2',
        name: 'CTET Paper 2',
        catalogExamId: 'ctet-paper-2',
        shortTag: 'TGT',
        iconUrl: '/assets/exams/ctet-paper-2.png',
        accentHex: '#D97706',
        accentSoftHex: '#FEF3C7',
        papersCount: '2018–2024 Papers',
      },
    ],
  },
  {
    id: 'banking',
    title: 'Banking',
    shortLabel: 'Banking',
    dotHex: '#0284C7',
    exams: [
      {
        id: 'ibps-rrb-clerk',
        name: 'IBPS RRB Clerk',
        catalogExamId: 'ibps-rrb',
        shortTag: 'IBPS',
        iconUrl: '/assets/exams/ibps-rrb-clerk.png',
        accentHex: '#0284C7',
        accentSoftHex: '#E0F2FE',
        papersCount: '2019–2024 Prelims & Mains',
      },
    ],
  },
];
