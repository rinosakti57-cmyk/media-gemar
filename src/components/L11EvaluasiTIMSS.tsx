import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { GemaDialogue } from './GemaMascot';

export interface TimssQuestion {
  id: number;
  domain: 'Knowing' | 'Applying' | 'Reasoning';
  domainColor: string;
  prompt: string;
  diagram: React.ReactNode;
  options: { id: string; text: string }[];
  correct: string;
  hasReason?: boolean;
  reasons?: { id: string; text: string }[];
  correctReason?: string;
  explanation: string;
}

export const TIMSS_QUESTIONS: TimssQuestion[] = [
  {
    id: 1,
    domain: 'Knowing',
    domainColor: 'bg-sky-100 text-sky-900 border-sky-200',
    prompt:
      'Sebuah taman bunga berbentuk jajar genjang memiliki panjang alas 8 m, tinggi 5 m, dan panjang sisi miring 6 m. Berapakah luas taman bunga tersebut?',
    diagram: (
      <svg
        viewBox="0 0 360 185"
        className="w-full max-w-sm mx-auto select-none"
        role="img"
        aria-label="Jajar genjang dengan alas 8 meter, tinggi 5 meter, dan sisi miring 6 meter"
      >
        <polygon
          points="55,150 245,150 300,35 110,35"
          fill="#10b981"
          fillOpacity="0.28"
          stroke="#047857"
          strokeWidth="2.5"
        />
        <line
          x1="55"
          y1="150"
          x2="110"
          y2="35"
          stroke="#2563eb"
          strokeWidth="3.5"
        />
        <line
          x1="110"
          y1="35"
          x2="110"
          y2="150"
          stroke="#dc2626"
          strokeWidth="2.5"
          strokeDasharray="6,4"
        />
        <rect
          x="110"
          y="138"
          width="12"
          height="12"
          fill="none"
          stroke="#dc2626"
          strokeWidth="2"
        />
        <text
          x="150"
          y="172"
          textAnchor="middle"
          fontSize="13"
          fontWeight="800"
          fill="#047857"
        >
          alas = 8 m
        </text>
        <text
          x="118"
          y="96"
          fontSize="13"
          fontWeight="800"
          fill="#dc2626"
        >
          tinggi = 5 m
        </text>
        <text
          x="68"
          y="88"
          textAnchor="end"
          fontSize="12"
          fontWeight="800"
          fill="#2563eb"
        >
          sisi miring = 6 m
        </text>
      </svg>
    ),
    options: [
      { id: 'A', text: '30 m²' },
      { id: 'B', text: '40 m²' },
      { id: 'C', text: '48 m²' },
      { id: 'D', text: '28 m²' },
    ],
    correct: 'B',
    explanation:
      'Luas jajar genjang = alas × tinggi (yang tegak lurus alas), bukan dikali sisi miring. Jadi Luas = 8 m × 5 m = 40 m².',
  },
  {
    id: 2,
    domain: 'Knowing',
    domainColor: 'bg-sky-100 text-sky-900 border-sky-200',
    prompt:
      'Di tengah taman terdapat kolam ikan berbentuk belah ketupat dengan panjang diagonal d₁ = 10 m dan d₂ = 6 m. Berapakah luas permukaan kolam ikan tersebut?',
    diagram: (
      <svg
        viewBox="0 0 360 185"
        className="w-full max-w-sm mx-auto select-none"
        role="img"
        aria-label="Belah ketupat dengan diagonal d1 = 10 meter dan d2 = 6 meter"
      >
        <polygon
          points="180,25 290,92 180,160 70,92"
          fill="#0ea5e9"
          fillOpacity="0.28"
          stroke="#0369a1"
          strokeWidth="2.5"
        />
        <line
          x1="70"
          y1="92"
          x2="290"
          y2="92"
          stroke="#f97316"
          strokeWidth="2.5"
          strokeDasharray="6,4"
        />
        <line
          x1="180"
          y1="25"
          x2="180"
          y2="160"
          stroke="#dc2626"
          strokeWidth="2.5"
          strokeDasharray="6,4"
        />
        <rect
          x="180"
          y="82"
          width="10"
          height="10"
          fill="none"
          stroke="#1e293b"
          strokeWidth="1.8"
        />
        <text
          x="238"
          y="84"
          textAnchor="middle"
          fontSize="13"
          fontWeight="800"
          fill="#ea580c"
        >
          d₁ = 10 m
        </text>
        <text x="190" y="55" fontSize="13" fontWeight="800" fill="#dc2626">
          d₂ = 6 m
        </text>
      </svg>
    ),
    options: [
      { id: 'A', text: '16 m²' },
      { id: 'B', text: '30 m²' },
      { id: 'C', text: '60 m²' },
      { id: 'D', text: '32 m²' },
    ],
    correct: 'B',
    explanation:
      'Luas belah ketupat = ½ × d₁ × d₂ = ½ × 10 m × 6 m = 30 m².',
  },
  {
    id: 3,
    domain: 'Applying',
    domainColor: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    prompt:
      'Perhatikan denah taman bermain berbentuk huruf L di bawah ini. Beberapa panjang sisi harus kamu temukan sendiri. Berapakah luas total taman tersebut?',
    diagram: (
      <svg
        viewBox="0 0 360 205"
        className="w-full max-w-sm mx-auto select-none"
        role="img"
        aria-label="Denah taman bentuk L dengan sisi atas 4 m, kiri 8 m, bawah 10 m, kanan 3 m"
      >
        <polygon
          points="75,25 155,25 155,115 275,115 275,175 75,175"
          fill="#10b981"
          fillOpacity="0.28"
          stroke="#047857"
          strokeWidth="2.5"
        />
        <text
          x="115"
          y="18"
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill="#1e293b"
        >
          4 m
        </text>
        <text
          x="64"
          y="104"
          textAnchor="end"
          fontSize="12"
          fontWeight="800"
          fill="#1e293b"
        >
          8 m
        </text>
        <text
          x="175"
          y="194"
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill="#1e293b"
        >
          10 m
        </text>
        <text x="284" y="149" fontSize="12" fontWeight="800" fill="#1e293b">
          3 m
        </text>
        <text
          x="215"
          y="108"
          textAnchor="middle"
          fontSize="12"
          fontWeight="900"
          fill="#dc2626"
        >
          ?
        </text>
        <text x="163" y="72" fontSize="12" fontWeight="900" fill="#dc2626">
          ?
        </text>
      </svg>
    ),
    options: [
      { id: 'A', text: '42 m²' },
      { id: 'B', text: '50 m²' },
      { id: 'C', text: '62 m²' },
      { id: 'D', text: '80 m²' },
    ],
    correct: 'B',
    explanation:
      'Jika dipotong vertikal: Bagian kiri = 4 m × 8 m = 32 m². Lebar bagian kanan = 10 − 4 = 6 m, tingginya 3 m → Luas kanan = 6 × 3 = 18 m². Total = 32 + 18 = 50 m².',
  },
  {
    id: 4,
    domain: 'Applying',
    domainColor: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    prompt:
      'Sebuah petak taman berbentuk trapesium memiliki sisi sejajar atas a = 6 m, sisi bawah b = 10 m, dan tinggi t = 4 m. Jika setiap 1 m² ditanami 2 pot bunga, berapa total pot bunga yang dibutuhkan?',
    diagram: (
      <svg
        viewBox="0 0 360 185"
        className="w-full max-w-sm mx-auto select-none"
        role="img"
        aria-label="Trapesium dengan sisi atas 6 m, sisi bawah 10 m, dan tinggi 4 m"
      >
        <polygon
          points="70,150 290,150 245,45 115,45"
          fill="#14b8a6"
          fillOpacity="0.28"
          stroke="#0f766e"
          strokeWidth="2.5"
        />
        <line
          x1="115"
          y1="45"
          x2="115"
          y2="150"
          stroke="#dc2626"
          strokeWidth="2.5"
          strokeDasharray="6,4"
        />
        <rect
          x="115"
          y="138"
          width="12"
          height="12"
          fill="none"
          stroke="#dc2626"
          strokeWidth="2"
        />
        <text
          x="180"
          y="36"
          textAnchor="middle"
          fontSize="13"
          fontWeight="800"
          fill="#15803d"
        >
          a = 6 m
        </text>
        <text
          x="180"
          y="170"
          textAnchor="middle"
          fontSize="13"
          fontWeight="800"
          fill="#1d4ed8"
        >
          b = 10 m
        </text>
        <text x="124" y="102" fontSize="13" fontWeight="800" fill="#dc2626">
          t = 4 m
        </text>
      </svg>
    ),
    options: [
      { id: 'A', text: '32 pot bunga' },
      { id: 'B', text: '64 pot bunga' },
      { id: 'C', text: '48 pot bunga' },
      { id: 'D', text: '128 pot bunga' },
    ],
    correct: 'B',
    explanation:
      'Luas trapesium = ½ × (6 + 10) × 4 = ½ × 16 × 4 = 32 m². Karena tiap 1 m² ditanami 2 pot bunga, maka total pot = 32 × 2 = 64 pot bunga.',
  },
  {
    id: 5,
    domain: 'Reasoning',
    domainColor: 'bg-purple-100 text-purple-900 border-purple-200',
    prompt:
      'Jika panjang alas DAN tinggi sebuah segitiga keduanya diperbesar menjadi 2 kali lipat dari ukuran semula, maka luas segitiga yang baru akan menjadi berapa kali lipat?',
    diagram: (
      <svg
        viewBox="0 0 360 175"
        className="w-full max-w-sm mx-auto select-none"
        role="img"
        aria-label="Perbandingan segitiga awal dan segitiga baru yang alas dan tingginya diperbesar 2 kali"
      >
        <polygon
          points="35,145 115,145 75,85"
          fill="#0ea5e9"
          fillOpacity="0.35"
          stroke="#0284c7"
          strokeWidth="2.5"
        />
        <text
          x="75"
          y="164"
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill="#0369a1"
        >
          Awal (a, t)
        </text>
        <text x="150" y="110" fontSize="22" fontWeight="900" fill="#f59e0b">
          →
        </text>
        <polygon
          points="185,145 345,145 265,25"
          fill="#10b981"
          fillOpacity="0.32"
          stroke="#047857"
          strokeWidth="2.5"
        />
        <text
          x="265"
          y="164"
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill="#047857"
        >
          Baru (2×a, 2×t)
        </text>
      </svg>
    ),
    options: [
      { id: 'A', text: '2 kali lipat' },
      { id: 'B', text: '4 kali lipat' },
      { id: 'C', text: '6 kali lipat' },
      { id: 'D', text: '8 kali lipat' },
    ],
    correct: 'B',
    hasReason: true,
    reasons: [
      {
        id: 'A',
        text: 'Karena alas dikali 2 dan tinggi juga dikali 2, sehingga luasnya dikali (2 × 2) = 4 kali lipat.',
      },
      {
        id: 'B',
        text: 'Karena segitiga punya 3 sisi sehingga luasnya ikut bertambah 2.',
      },
      {
        id: 'C',
        text: 'Karena faktor ½ pada rumus segitiga menghilangkan perkalian 2.',
      },
    ],
    correctReason: 'A',
    explanation:
      'Luas baru = ½ × (2a) × (2t) = 4 × (½ × a × t). Jadi luasnya menjadi tepat 4 kali lipat dari luas semula!',
  },
  {
    id: 6,
    domain: 'Reasoning',
    domainColor: 'bg-purple-100 text-purple-900 border-purple-200',
    prompt:
      'Bandingkan Taman A (segitiga dengan alas 12 m dan tinggi 6 m) dengan Taman B (persegi panjang berukuran 9 m × 4 m). Taman manakah yang lebih luas?',
    diagram: (
      <svg
        viewBox="0 0 360 175"
        className="w-full max-w-sm mx-auto select-none"
        role="img"
        aria-label="Perbandingan Taman A segitiga alas 12 tinggi 6 dengan Taman B persegi panjang 9 kali 4"
      >
        <polygon
          points="25,145 165,145 95,45"
          fill="#f59e0b"
          fillOpacity="0.32"
          stroke="#d97706"
          strokeWidth="2.5"
        />
        <line
          x1="95"
          y1="45"
          x2="95"
          y2="145"
          stroke="#dc2626"
          strokeWidth="2"
          strokeDasharray="5,3"
        />
        <text
          x="95"
          y="164"
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill="#b45309"
        >
          Taman A: a=12, t=6
        </text>
        <rect
          x="200"
          y="65"
          width="135"
          height="80"
          fill="#6366f1"
          fillOpacity="0.28"
          stroke="#4338ca"
          strokeWidth="2.5"
        />
        <text
          x="267"
          y="164"
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill="#4338ca"
        >
          Taman B: 9 m × 4 m
        </text>
      </svg>
    ),
    options: [
      { id: 'A', text: 'Taman A lebih luas' },
      { id: 'B', text: 'Taman B lebih luas' },
      { id: 'C', text: 'Sama luasnya (keduanya 36 m²)' },
      { id: 'D', text: 'Tidak dapat dibandingkan' },
    ],
    correct: 'C',
    hasReason: true,
    reasons: [
      {
        id: 'A',
        text: 'Luas Taman A = ½ × 12 × 6 = 36 m², dan Luas Taman B = 9 × 4 = 36 m², sehingga keduanya sama luas.',
      },
      {
        id: 'B',
        text: 'Taman A lebih luas karena panjang alasnya (12 m) lebih besar dari 9 m.',
      },
      {
        id: 'C',
        text: 'Taman B lebih luas karena persegi panjang memiliki 4 sisi.',
      },
    ],
    correctReason: 'A',
    explanation:
      'Walaupun bentuknya berbeda, Luas Taman A = ½ × 12 × 6 = 36 m² dan Luas Taman B = 9 × 4 = 36 m². Jadi keduanya sama luas!',
  },
];

interface L11EvaluasiTIMSSProps {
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
  onUpdateStudentInfo: (name: string, cls: string) => void;
  onJumpQuestion: (idx: number) => void;
  onSelectAnswer: (qId: number, optId: string) => void;
  onSelectReason: (qId: number, rId: string) => void;
  onSubmitQuiz: (scores: {
    total: number;
    knowing: number;
    applying: number;
    reasoning: number;
  }) => void;
  onRetakeQuiz: () => void;
  onGoToL12: () => void;
  onBack: () => void;
  onPlayPop: () => void;
  onPlayError: () => void;
}

export const L11EvaluasiTIMSS: React.FC<L11EvaluasiTIMSSProps> = ({
  studentName,
  studentClass,
  currentQ,
  answers,
  reasons,
  quizSubmitted,
  scores,
  onUpdateStudentInfo,
  onJumpQuestion,
  onSelectAnswer,
  onSelectReason,
  onSubmitQuiz,
  onRetakeQuiz,
  onGoToL12,
  onBack,
  onPlayPop,
  onPlayError,
}) => {
  const [nameInput, setNameInput] = useState(studentName);
  const [classInput, setClassInput] = useState(studentClass);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    setNameInput(studentName);
  }, [studentName]);

  useEffect(() => {
    setClassInput(studentClass);
  }, [studentClass]);

  const safeIdx = Math.min(Math.max(currentQ, 0), TIMSS_QUESTIONS.length - 1);
  const q = TIMSS_QUESTIONS[safeIdx];
  const answeredCount = TIMSS_QUESTIONS.filter(
    (item) => answers[item.id] && (!item.hasReason || reasons[item.id])
  ).length;

  const handleSubmit = () => {
    const missing = TIMSS_QUESTIONS.filter(
      (item) => !answers[item.id] || (item.hasReason && !reasons[item.id])
    );
    if (missing.length > 0) {
      onPlayError();
      setSubmitError(
        `Masih ada soal yang belum lengkap (Soal nomor: ${missing
          .map((m) => m.id)
          .join(', ')}). Lengkapi pilihan jawaban & alasan logisnya dulu ya!`
      );
      return;
    }

    setSubmitError('');
    let kScore = 0;
    let aScore = 0;
    let rScore = 0;

    TIMSS_QUESTIONS.forEach((item) => {
      const ansOk = answers[item.id] === item.correct;
      if (item.domain === 'Knowing' && ansOk) kScore += 50;
      if (item.domain === 'Applying' && ansOk) aScore += 50;
      if (item.domain === 'Reasoning') {
        if (ansOk) rScore += 25;
        if (reasons[item.id] === item.correctReason) rScore += 25;
      }
    });

    const total = Math.round((kScore + aScore + rScore) / 3);
    onSubmitQuiz({
      total,
      knowing: kScore,
      applying: aScore,
      reasoning: rScore,
    });
  };

  const displayName = nameInput.trim() || 'Arsitek Cilik';

  return (
    <section className="space-y-6 animate-pop">
      {/* Header & Maskot Gema */}
      <div className="bg-white rounded-3xl shadow-sm border border-purple-200/80 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
          <span className="font-extrabold text-purple-800">
            L-11 · Evaluasi Penalaran TIMSS (Knowing, Applying, Reasoning)
          </span>
          <span className="font-bold text-emerald-800">
            🎓 Target Lencana: Arsitek Tersertifikasi
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-800 mb-4">
          Ujian Lisensi Arsitek Taman Cilik
        </h2>

        <GemaDialogue
          expression={quizSubmitted ? 'celebrate' : 'friendly'}
          title={
            quizSubmitted
              ? 'Gema · Selamat, Arsitek Tersertifikasi!'
              : 'Gema · Ujian Lisensi Arsitek'
          }
          tone="emerald"
        >
          {quizSubmitted ? (
            <>
              Kamu telah menyelesaikan Ujian Lisensi dengan skor{' '}
              <strong>{scores.total}/100</strong>! Pelajari pembahasannya lalu
              lanjut ke Pos L-12 untuk melihat Peta Konsep, Radar Chart &amp;
              cetak Sertifikat PDF!
            </>
          ) : (
            <>
              Kerjakan 6 soal bertingkat (Knowing, Applying, Reasoning) dengan
              teliti. Untuk soal 5 &amp; 6, jangan lupa pilih alasan logisnya
              ya!
            </>
          )}
        </GemaDialogue>
      </div>

      {/* Form Identitas Siswa */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-5 sm:p-6">
        <h3 className="font-display font-extrabold text-lg text-slate-800 mb-3 flex items-center gap-2">
          <span aria-hidden="true">🪪</span> Identitas Arsitek Cilik (Untuk
          Sertifikat &amp; Laporan PDF)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="l11-student-name"
              className="block text-xs font-bold text-slate-600 mb-1"
            >
              Nama Lengkap Siswa
            </label>
            <input
              id="l11-student-name"
              type="text"
              value={nameInput}
              onChange={(e) => {
                const v = e.target.value;
                setNameInput(v);
                onUpdateStudentInfo(v, classInput);
              }}
              placeholder="Contoh: Raka Pratama"
              className="w-full rounded-xl border-2 border-slate-200 focus:border-emerald-500 px-3.5 py-2.5 text-sm font-semibold outline-none transition-colors"
            />
          </div>
          <div>
            <label
              htmlFor="l11-student-class"
              className="block text-xs font-bold text-slate-600 mb-1"
            >
              Kelas / Sekolah
            </label>
            <input
              id="l11-student-class"
              type="text"
              value={classInput}
              onChange={(e) => {
                const v = e.target.value;
                setClassInput(v);
                onUpdateStudentInfo(nameInput, v);
              }}
              placeholder="Contoh: Kelas V-A SD Nusantara"
              className="w-full rounded-xl border-2 border-slate-200 focus:border-emerald-500 px-3.5 py-2.5 text-sm font-semibold outline-none transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Area Soal Evaluasi atau Area Hasil */}
      {!quizSubmitted ? (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-5 sm:p-6 space-y-6">
          {/* Navigasi Nomor Soal 1-6 */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex flex-wrap items-center gap-2">
              {TIMSS_QUESTIONS.map((item, idx) => {
                const isCurrent = idx === safeIdx;
                const isDone =
                  answers[item.id] && (!item.hasReason || reasons[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onPlayPop();
                      onJumpQuestion(idx);
                    }}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`w-10 h-10 rounded-xl font-display font-black text-sm transition-colors border-2 ${
                      isCurrent
                        ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                        : isDone
                          ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-emerald-300'
                    }`}
                  >
                    {item.id}
                  </button>
                );
              })}
            </div>
            <div className="text-xs font-mono font-extrabold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg tabular-nums">
              Terjawab: {answeredCount} / 6
            </div>
          </div>

          {/* Konten Soal Aktif */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-display font-black text-lg text-slate-800">
                Soal {q.id} dari 6
              </span>
              <span
                className={`px-3 py-1 rounded-lg border text-xs font-extrabold ${q.domainColor}`}
              >
                Domain TIMSS: {q.domain}
              </span>
            </div>

            <p className="text-sm sm:text-base font-semibold text-slate-800 leading-relaxed">
              {q.prompt}
            </p>

            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-3">
              {q.diagram}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {q.options.map((opt) => {
                const active = answers[q.id] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      onPlayPop();
                      setSubmitError('');
                      onSelectAnswer(q.id, opt.id);
                    }}
                    aria-pressed={active}
                    className={`p-3.5 min-h-[52px] rounded-2xl border-2 text-left text-sm font-bold transition-colors flex items-center gap-3 ${
                      active
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-2 ring-emerald-200'
                        : 'bg-white border-slate-200 hover:border-emerald-300 text-slate-700'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center font-display font-black text-xs shrink-0 ${
                        active
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {opt.id}
                    </span>
                    <span>{opt.text}</span>
                  </button>
                );
              })}
            </div>

            {q.hasReason && q.reasons && (
              <div className="p-4 rounded-2xl bg-purple-50/80 border-2 border-purple-200 space-y-2.5">
                <div className="text-xs font-extrabold uppercase tracking-wide text-purple-800">
                  🟣 Wajib Pilih Alasan Logis (Penalaran TIMSS):
                </div>
                <div className="space-y-2">
                  {q.reasons.map((r) => {
                    const active = reasons[q.id] === r.id;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => {
                          onPlayPop();
                          setSubmitError('');
                          onSelectReason(q.id, r.id);
                        }}
                        aria-pressed={active}
                        className={`w-full p-3 min-h-[46px] rounded-xl border-2 text-left text-xs sm:text-sm font-semibold transition-colors ${
                          active
                            ? 'bg-purple-600 text-white border-purple-700 shadow-xs'
                            : 'bg-white border-purple-200 hover:border-purple-400 text-slate-700'
                        }`}
                      >
                        {r.text}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {submitError && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-semibold"
            >
              ⚠️ {submitError}
            </div>
          )}

          {/* Tombol Navigasi Soal & Kumpulkan */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onBack}
                className="px-4 py-2.5 min-h-[42px] rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-bold text-sm border border-slate-200 transition-colors flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Ke L-10</span>
              </button>

              <button
                type="button"
                disabled={safeIdx === 0}
                onClick={() => {
                  onPlayPop();
                  onJumpQuestion(safeIdx - 1);
                }}
                className="px-4 py-2.5 min-h-[42px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-colors disabled:opacity-40"
              >
                ← Soal Sebelumnya
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {safeIdx < TIMSS_QUESTIONS.length - 1 && (
                <button
                  type="button"
                  onClick={() => {
                    onPlayPop();
                    onJumpQuestion(safeIdx + 1);
                  }}
                  className="px-5 py-2.5 min-h-[42px] rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-display font-extrabold text-sm shadow-xs transition-colors"
                >
                  Soal Berikutnya →
                </button>
              )}
              <button
                type="button"
                onClick={handleSubmit}
                className="px-6 py-2.5 min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-extrabold text-sm shadow-md transition-colors flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Kumpulkan &amp; Cek Hasil</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6 animate-pop">
          {/* Kartu Skor Total & Domain */}
          <div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-3xl shadow-lg p-6 sm:p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left space-y-2">
                <span className="inline-block px-3 py-1 rounded-lg bg-white/20 text-xs font-extrabold uppercase tracking-wider">
                  🎓 Lencana Diraih: Arsitek Tersertifikasi
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-black">
                  Hasil Ujian Lisensi Arsitek Cilik
                </h3>
                <p className="text-sm text-emerald-100 max-w-lg">
                  Hebat, {displayName}! Kamu telah menyelesaikan seluruh
                  tantangan Evaluasi TIMSS.
                </p>
              </div>
              <div className="bg-white text-slate-800 rounded-3xl px-8 py-5 text-center shadow-lg shrink-0">
                <div className="text-xs font-extrabold uppercase text-slate-500">
                  Skor Total
                </div>
                <div className="text-5xl font-display font-black text-emerald-600 my-1 font-mono tabular-nums">
                  {scores.total}
                </div>
                <div className="text-xs font-bold text-slate-500">
                  dari 100 poin
                </div>
              </div>
            </div>

            {/* Rincian 3 Domain TIMSS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
              <div className="bg-white/15 backdrop-blur-xs rounded-2xl p-4">
                <div className="flex justify-between items-center text-xs font-bold mb-1.5">
                  <span>📘 Knowing (Pengetahuan)</span>
                  <span className="font-mono tabular-nums">
                    {scores.knowing}%
                  </span>
                </div>
                <div className="w-full h-2.5 bg-black/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-sky-300 rounded-full transition-all duration-500"
                    style={{ width: `${scores.knowing}%` }}
                  />
                </div>
              </div>

              <div className="bg-white/15 backdrop-blur-xs rounded-2xl p-4">
                <div className="flex justify-between items-center text-xs font-bold mb-1.5">
                  <span>📗 Applying (Penerapan)</span>
                  <span className="font-mono tabular-nums">
                    {scores.applying}%
                  </span>
                </div>
                <div className="w-full h-2.5 bg-black/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-300 rounded-full transition-all duration-500"
                    style={{ width: `${scores.applying}%` }}
                  />
                </div>
              </div>

              <div className="bg-white/15 backdrop-blur-xs rounded-2xl p-4">
                <div className="flex justify-between items-center text-xs font-bold mb-1.5">
                  <span>🟣 Reasoning (Penalaran)</span>
                  <span className="font-mono tabular-nums">
                    {scores.reasoning}%
                  </span>
                </div>
                <div className="w-full h-2.5 bg-black/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-300 rounded-full transition-all duration-500"
                    style={{ width: `${scores.reasoning}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Tombol Aksi */}
            <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-5 border-t border-white/20">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={onBack}
                  className="px-4 py-2.5 min-h-[42px] rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-sm transition-colors flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Kembali ke L-10</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onPlayPop();
                    onRetakeQuiz();
                  }}
                  className="px-4 py-2.5 min-h-[42px] rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-sm transition-colors flex items-center gap-1.5"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Ulangi Evaluasi</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onGoToL12}
                className="px-6 py-3 min-h-[46px] rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-display font-black text-sm sm:text-base shadow-md transition-colors flex items-center gap-2"
              >
                <span>🗺️ Lanjut ke Pos L-12 (Peta Konsep &amp; Laporan PDF)</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Pembahasan Lengkap 6 Soal */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-5 sm:p-6 space-y-4">
            <h3 className="font-display font-extrabold text-xl text-slate-800">
              📖 Pembahasan Lengkap Evaluasi TIMSS
            </h3>
            <div className="space-y-4">
              {TIMSS_QUESTIONS.map((item) => {
                const uAns = answers[item.id];
                const isCorrect =
                  uAns === item.correct &&
                  (!item.hasReason || reasons[item.id] === item.correctReason);
                return (
                  <div
                    key={item.id}
                    className={`p-4 rounded-2xl border-2 space-y-2 ${
                      isCorrect
                        ? 'bg-emerald-50/60 border-emerald-200'
                        : 'bg-rose-50/60 border-rose-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display font-extrabold text-sm text-slate-800">
                        Soal {item.id} · {item.domain}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-lg text-xs font-extrabold ${
                          isCorrect
                            ? 'bg-emerald-600 text-white'
                            : 'bg-rose-600 text-white'
                        }`}
                      >
                        {isCorrect ? '✓ Benar' : '✕ Perlu Diperbaiki'}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700">
                      {item.prompt}
                    </p>
                    <div className="text-xs font-bold text-slate-800">
                      Jawabanmu:{' '}
                      <span className="underline font-mono">
                        {uAns || '-'}
                      </span>{' '}
                      · Kunci:{' '}
                      <span className="text-emerald-700 font-mono">
                        {item.correct}
                      </span>
                      {item.hasReason && (
                        <>
                          {' '}
                          · Alasanmu:{' '}
                          <span className="underline font-mono">
                            {reasons[item.id] || '-'}
                          </span>{' '}
                          (Kunci:{' '}
                          <span className="text-emerald-700 font-mono">
                            {item.correctReason}
                          </span>
                          )
                        </>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 bg-white/85 p-3 rounded-xl border border-slate-200">
                      <strong>Pembahasan:</strong> {item.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
