export type ScreenId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type GemaExpression = 'friendly' | 'thinking' | 'celebrate';

export type BadgeKey =
  | 'l01'
  | 'l02'
  | 'l03'
  | 'l04'
  | 'l05'
  | 'l06'
  | 'l07'
  | 'l08'
  | 'l09'
  | 'l10'
  | 'l11'
  | 'l12';

export type MoodOption = 'Paham Banget' | 'Lumayan Paham' | 'Masih Agak Bingung' | '';

export interface TrialRecord {
  p: number;
  l: number;
  area: number;
  shape: 'Persegi' | 'Persegi Panjang';
}

export type L09Plan1Tool = 'none' | 'horiz' | 'vert' | 'box';
export type L09Plan2Tool = 'none' | 'horiz' | 'box';

export type ConceptNodeKey =
  | 'rect'
  | 'square'
  | 'parallelogram'
  | 'rhombus_kite'
  | 'triangle'
  | 'trapezoid';

export interface GemarState {
  currentScreen: ScreenId;
  unlockedUpTo: ScreenId;
  testMode: boolean;
  soundMuted: boolean;
  badges: Record<BadgeKey, boolean>;
  l02: {
    choice: string;
    reason: string;
    completed: boolean;
  };
  l03: {
    trials: TrialRecord[];
    formulaSlots: (string | null)[];
    formulaSolved: boolean;
    reflectionText: string;
    reflectionMood: MoodOption;
    completed: boolean;
  };
  l04: {
    cutTested: boolean;
    shearTested: boolean;
    formulaSlots: (string | null)[];
    formulaSolved: boolean;
    changedMind: string;
    checkReason: string;
    reflectionText: string;
    reflectionMood: MoodOption;
    completed: boolean;
  };
  l05: {
    apexX: number;
    dupPct: number;
    formulaSlots: (string | null)[];
    formulaSolved: boolean;
    justChoice: string;
    justSolved: boolean;
    reflectionText: string;
    reflectionMood: MoodOption;
    completed: boolean;
  };
  l06: {
    activeMode: 1 | 2;
    mode1Done: boolean;
    mode2Done: boolean;
    pct: number;
    formulaSlots: (string | null)[];
    formulaSolved: boolean;
    justChoice: string;
    justSolved: boolean;
    reflectionText: string;
    reflectionMood: MoodOption;
    completed: boolean;
  };
  l07: {
    shape: 'rhombus' | 'kite';
    wrapped: boolean;
    packPct: number;
    rhombusDone: boolean;
    kiteDone: boolean;
    justChoice: string;
    justSolved: boolean;
    reflectionText: string;
    reflectionMood: MoodOption;
    completed: boolean;
  };
  l08: {
    shape: 'square' | 'triangle' | 'rect';
    prediction: number | null;
    sqMult: number;
    triMult: number;
    rectPMult: number;
    rectLMult: number;
    tested2x: boolean;
    reflectionText: string;
    reflectionMood: MoodOption;
    completed: boolean;
  };
  l09: {
    activePlan: 1 | 2;
    d1: {
      hiddenSolved: boolean;
      tool: L09Plan1Tool;
      solved: boolean;
    };
    d2: {
      hiddenSolved: boolean;
      tool: L09Plan2Tool;
      solved: boolean;
    };
    reflectionText: string;
    reflectionMood: MoodOption;
    completed: boolean;
  };
  l10: {
    activeCase: 1 | 2;
    c1: {
      errorFound: boolean;
      reasonSelected: string;
      solved: boolean;
    };
    c2: {
      errorFound: boolean;
      reasonSelected: string;
      solved: boolean;
    };
    reflectionText: string;
    reflectionMood: MoodOption;
    completed: boolean;
  };
  l11: {
    studentName: string;
    studentClass: string;
    currentQ: number;
    answers: Record<number, string>;
    reasons: Record<number, string>;
    quizSubmitted: boolean;
    scores: {
      total: number;
      knowing: number;
      applying: number;
      reasoning: number;
    };
    completed: boolean;
  };
  l12: {
    selectedConcept: ConceptNodeKey;
    reflectionFun: string;
    reflectionStrategy: string;
    completed: boolean;
  };
}

export const STORAGE_KEY = 'media_gemar_state_v1';

export const DEFAULT_STATE: GemarState = {
  currentScreen: 1,
  unlockedUpTo: 2,
  testMode: false,
  soundMuted: false,
  badges: {
    l01: false,
    l02: false,
    l03: false,
    l04: false,
    l05: false,
    l06: false,
    l07: false,
    l08: false,
    l09: false,
    l10: false,
    l11: false,
    l12: false,
  },
  l02: {
    choice: '',
    reason: '',
    completed: false,
  },
  l03: {
    trials: [],
    formulaSlots: [null, null, null],
    formulaSolved: false,
    reflectionText: '',
    reflectionMood: '',
    completed: false,
  },
  l04: {
    cutTested: false,
    shearTested: false,
    formulaSlots: [null, null, null],
    formulaSolved: false,
    changedMind: '',
    checkReason: '',
    reflectionText: '',
    reflectionMood: '',
    completed: false,
  },
  l05: {
    apexX: 4,
    dupPct: 0,
    formulaSlots: [null, null, null],
    formulaSolved: false,
    justChoice: '',
    justSolved: false,
    reflectionText: '',
    reflectionMood: '',
    completed: false,
  },
  l06: {
    activeMode: 1,
    mode1Done: false,
    mode2Done: false,
    pct: 0,
    formulaSlots: [null, null, null],
    formulaSolved: false,
    justChoice: '',
    justSolved: false,
    reflectionText: '',
    reflectionMood: '',
    completed: false,
  },
  l07: {
    shape: 'rhombus',
    wrapped: true,
    packPct: 0,
    rhombusDone: false,
    kiteDone: false,
    justChoice: '',
    justSolved: false,
    reflectionText: '',
    reflectionMood: '',
    completed: false,
  },
  l08: {
    shape: 'square',
    prediction: null,
    sqMult: 1,
    triMult: 1,
    rectPMult: 1,
    rectLMult: 1,
    tested2x: false,
    reflectionText: '',
    reflectionMood: '',
    completed: false,
  },
  l09: {
    activePlan: 1,
    d1: { hiddenSolved: false, tool: 'none', solved: false },
    d2: { hiddenSolved: false, tool: 'none', solved: false },
    reflectionText: '',
    reflectionMood: '',
    completed: false,
  },
  l10: {
    activeCase: 1,
    c1: { errorFound: false, reasonSelected: '', solved: false },
    c2: { errorFound: false, reasonSelected: '', solved: false },
    reflectionText: '',
    reflectionMood: '',
    completed: false,
  },
  l11: {
    studentName: '',
    studentClass: '',
    currentQ: 0,
    answers: {},
    reasons: {},
    quizSubmitted: false,
    scores: {
      total: 0,
      knowing: 0,
      applying: 0,
      reasoning: 0,
    },
    completed: false,
  },
  l12: {
    selectedConcept: 'rect',
    reflectionFun: '',
    reflectionStrategy: '',
    completed: false,
  },
};

export const NAV_SCREENS: { id: ScreenId; code: string; label: string }[] = [
  { id: 1, code: 'L-01', label: 'Beranda' },
  { id: 2, code: 'L-02', label: 'Pemantik' },
  { id: 3, code: 'L-03', label: 'Persegi & PP' },
  { id: 4, code: 'L-04', label: 'Jajar Genjang' },
  { id: 5, code: 'L-05', label: 'Segitiga' },
  { id: 6, code: 'L-06', label: 'Trapesium' },
  { id: 7, code: 'L-07', label: 'Belah Ketupat & Layang' },
  { id: 8, code: 'L-08', label: 'Apa Jadinya Jika' },
  { id: 9, code: 'L-09', label: 'Lab Gabungan' },
  { id: 10, code: 'L-10', label: 'Detektif' },
  { id: 11, code: 'L-11', label: 'Evaluasi TIMSS' },
  { id: 12, code: 'L-12', label: 'Peta & Laporan' },
];

export const BADGES_META: {
  key: BadgeKey;
  icon: string;
  name: string;
  desc: string;
}[] = [
  {
    key: 'l01',
    icon: '🗺️',
    name: 'Pemandu Misi',
    desc: 'Memulai petualangan Misi Arsitek Taman Cilik di Pos L-01.',
  },
  {
    key: 'l02',
    icon: '🧭',
    name: 'Penjelajah Awal',
    desc: 'Menuliskan dugaan awal & alasan di Pos L-02.',
  },
  {
    key: 'l03',
    icon: '🟩',
    name: 'Ahli Petak',
    desc: 'Menemukan rumus luas persegi & persegi panjang di Pos L-03.',
  },
  {
    key: 'l04',
    icon: '✂️',
    name: 'Penakluk Geser',
    desc: 'Membuktikan luas jajar genjang & merefleksikan dugaan di Pos L-04.',
  },
  {
    key: 'l05',
    icon: '📐',
    name: 'Master Puncak',
    desc: 'Membuktikan geser titik puncak & faktor ½ segitiga di Pos L-05.',
  },
  {
    key: 'l06',
    icon: '🧱',
    name: 'Perakit Trapesium',
    desc: 'Membuktikan 2 cara menyusun luas trapesium di Pos L-06.',
  },
  {
    key: 'l07',
    icon: '🪁',
    name: 'Ahli Diagonal',
    desc: 'Menyusun 4 segitiga belah ketupat & layang-layang di Pos L-07.',
  },
  {
    key: 'l08',
    icon: '🔬',
    name: 'Ilmuwan Pola',
    desc: 'Menguji prediksi & pola skala ukuran bangun datar di Pos L-08.',
  },
  {
    key: 'l09',
    icon: '🏗️',
    name: 'Arsitek Andal',
    desc: 'Menemukan sisi tersembunyi & memecah bangun gabungan di Pos L-09.',
  },
  {
    key: 'l10',
    icon: '🕵️',
    name: 'Detektif Geometri',
    desc: 'Menemukan & memperbaiki miskonsepsi perhitungan luas di Pos L-10.',
  },
  {
    key: 'l11',
    icon: '🎓',
    name: 'Arsitek Tersertifikasi',
    desc: 'Menuntaskan 6 soal Evaluasi Penalaran TIMSS di Pos L-11.',
  },
  {
    key: 'l12',
    icon: '🏆',
    name: 'Master GEMAR',
    desc: 'Menyelesaikan Peta Konsep, Refleksi Akhir & Sertifikat di Pos L-12.',
  },
];

export const UPCOMING_NODES: { code: string; title: string; icon: string }[] = [];
