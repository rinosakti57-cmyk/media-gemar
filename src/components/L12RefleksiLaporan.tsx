import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Printer,
  Send,
  Sparkles,
} from 'lucide-react';
import { BADGES_META, ConceptNodeKey, GemarState } from '../types/gemar';
import { GemaDialogue } from './GemaMascot';

const WEB_APP_URL =
  'https://script.google.com/macros/s/AKfycbwSRIvGy1iv-BxsY_hlbCzw6iPT1kjyx6DfeX-gP4THbmAC9bmYX4BEpaUKJYOtX_BP/exec';

const CONCEPT_NODES: Record<
  ConceptNodeKey,
  {
    title: string;
    formula: string;
    why: string;
    svg: React.ReactNode;
  }
> = {
  rect: {
    title: 'Persegi Panjang (Akar Semua Rumus)',
    formula: 'L = p × l',
    why: 'Luas diukur dari banyaknya petak satuan yang memenuhi bidang: jumlah baris (lebar l) dikali jumlah kolom (panjang p). Semua rumus bangun datar lain diturunkan dari bentuk ini!',
    svg: (
      <svg
        viewBox="0 0 220 120"
        className="w-48 mx-auto select-none"
        role="img"
        aria-label="Ilustrasi persegi panjang dengan sisi p dan l"
      >
        <rect
          x="30"
          y="20"
          width="160"
          height="80"
          fill="#10b981"
          fillOpacity="0.3"
          stroke="#047857"
          strokeWidth="2.5"
        />
        <text
          x="110"
          y="114"
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill="#047857"
        >
          p (panjang)
        </text>
        <text
          x="20"
          y="65"
          textAnchor="end"
          fontSize="12"
          fontWeight="800"
          fill="#047857"
        >
          l
        </text>
      </svg>
    ),
  },
  square: {
    title: 'Persegi',
    formula: 'L = s × s',
    why: 'Persegi adalah persegi panjang istimewa yang panjang dan lebarnya sama panjang (p = l = s), sehingga rumusnya menjadi s × s.',
    svg: (
      <svg
        viewBox="0 0 220 120"
        className="w-48 mx-auto select-none"
        role="img"
        aria-label="Ilustrasi persegi dengan sisi s"
      >
        <rect
          x="65"
          y="15"
          width="90"
          height="90"
          fill="#0ea5e9"
          fillOpacity="0.3"
          stroke="#0369a1"
          strokeWidth="2.5"
        />
        <text
          x="110"
          y="118"
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill="#0369a1"
        >
          s
        </text>
        <text
          x="55"
          y="65"
          textAnchor="end"
          fontSize="12"
          fontWeight="800"
          fill="#0369a1"
        >
          s
        </text>
      </svg>
    ),
  },
  parallelogram: {
    title: 'Jajar Genjang',
    formula: 'L = a × t',
    why: 'Jika bagian segitiga siku-siku di ujung kiri jajar genjang dipotong dan digeser ke ujung kanan, bangunnya berubah presisi menjadi persegi panjang berukuran alas (a) × tinggi (t).',
    svg: (
      <svg
        viewBox="0 0 220 120"
        className="w-48 mx-auto select-none"
        role="img"
        aria-label="Ilustrasi jajar genjang dengan alas a dan tinggi t"
      >
        <polygon
          points="35,95 165,95 190,25 60,25"
          fill="#10b981"
          fillOpacity="0.3"
          stroke="#047857"
          strokeWidth="2.5"
        />
        <line
          x1="60"
          y1="25"
          x2="60"
          y2="95"
          stroke="#dc2626"
          strokeWidth="2"
          strokeDasharray="4,3"
        />
        <text
          x="100"
          y="112"
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill="#047857"
        >
          a
        </text>
        <text x="68" y="65" fontSize="12" fontWeight="800" fill="#dc2626">
          t
        </text>
      </svg>
    ),
  },
  triangle: {
    title: 'Segitiga',
    formula: 'L = ½ × a × t',
    why: 'Dua segitiga yang kongruen (sama persis) jika diduplikasi dan diputar 180° akan menyatu membentuk jajar genjang beralas a dan tinggi t. Maka 1 segitiga luasnya tepat setengahnya (½ × a × t).',
    svg: (
      <svg
        viewBox="0 0 220 120"
        className="w-48 mx-auto select-none"
        role="img"
        aria-label="Ilustrasi segitiga dengan alas a dan tinggi t"
      >
        <polygon
          points="35,98 185,98 110,20"
          fill="#f59e0b"
          fillOpacity="0.35"
          stroke="#d97706"
          strokeWidth="2.5"
        />
        <line
          x1="110"
          y1="20"
          x2="110"
          y2="98"
          stroke="#dc2626"
          strokeWidth="2"
          strokeDasharray="4,3"
        />
        <text
          x="110"
          y="114"
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill="#b45309"
        >
          a
        </text>
        <text x="118" y="65" fontSize="12" fontWeight="800" fill="#dc2626">
          t
        </text>
      </svg>
    ),
  },
  trapezoid: {
    title: 'Trapesium',
    formula: 'L = ½ × (a + b) × t',
    why: 'Dua trapesium kongruen yang diputar 180° akan membentuk jajar genjang besar dengan alas (a + b) dan tinggi t. Maka luas 1 trapesium adalah setengahnya: ½ × (a + b) × t.',
    svg: (
      <svg
        viewBox="0 0 220 120"
        className="w-48 mx-auto select-none"
        role="img"
        aria-label="Ilustrasi trapesium dengan sisi atas a, sisi bawah b, dan tinggi t"
      >
        <polygon
          points="35,98 185,98 155,25 65,25"
          fill="#14b8a6"
          fillOpacity="0.32"
          stroke="#0f766e"
          strokeWidth="2.5"
        />
        <line
          x1="65"
          y1="25"
          x2="65"
          y2="98"
          stroke="#dc2626"
          strokeWidth="2"
          strokeDasharray="4,3"
        />
        <text
          x="110"
          y="18"
          textAnchor="middle"
          fontSize="11"
          fontWeight="800"
          fill="#15803d"
        >
          a
        </text>
        <text
          x="110"
          y="114"
          textAnchor="middle"
          fontSize="11"
          fontWeight="800"
          fill="#1d4ed8"
        >
          b
        </text>
        <text x="72" y="65" fontSize="11" fontWeight="800" fill="#dc2626">
          t
        </text>
      </svg>
    ),
  },
  rhombus_kite: {
    title: 'Belah Ketupat & Layang-layang',
    formula: 'L = ½ × d₁ × d₂',
    why: 'Keduanya punya diagonal yang saling tegak lurus. Jika dibungkus persegi panjang berukuran d₁ × d₂ lalu dipotong menjadi 4 segitiga siku-siku, keempatnya selalu mengisi tepat setengah bingkai!',
    svg: (
      <svg
        viewBox="0 0 220 120"
        className="w-48 mx-auto select-none"
        role="img"
        aria-label="Ilustrasi belah ketupat dengan diagonal d1 dan d2 dalam bingkai persegi panjang"
      >
        <rect
          x="40"
          y="18"
          width="140"
          height="84"
          fill="none"
          stroke="#94a3b8"
          strokeDasharray="4,3"
        />
        <polygon
          points="110,18 180,60 110,102 40,60"
          fill="#6366f1"
          fillOpacity="0.3"
          stroke="#4338ca"
          strokeWidth="2.5"
        />
        <line
          x1="40"
          y1="60"
          x2="180"
          y2="60"
          stroke="#f97316"
          strokeWidth="2"
          strokeDasharray="4,3"
        />
        <line
          x1="110"
          y1="18"
          x2="110"
          y2="102"
          stroke="#2563eb"
          strokeWidth="2"
          strokeDasharray="4,3"
        />
      </svg>
    ),
  },
};

interface L12RefleksiLaporanProps {
  state: GemarState;
  onSelectConcept: (key: ConceptNodeKey) => void;
  onUpdateFinalReflection: (fun: string, strategy: string) => void;
  onUpdateStudentInfo: (name: string, cls: string) => void;
  onCompleteL12: () => void;
  onBack: () => void;
  onPlayPop: () => void;
  onShowToast: (
    msg: string,
    type?: 'info' | 'success' | 'badge' | 'warn'
  ) => void;
}

function computeRadarDimensions(state: GemarState) {
  const explorationMilestones = [
    state.l02.completed,
    state.l03.completed,
    state.l04.completed,
    state.l05.completed,
    state.l06.completed,
    state.l07.completed,
    state.l08.completed,
    state.l09.completed,
    state.l10.completed,
  ];
  const explorationDone = explorationMilestones.filter(Boolean).length;
  const explorationPct = Math.round((explorationDone / 9) * 100);

  const reflectionNotes = [
    state.l03.reflectionText,
    state.l04.reflectionText,
    state.l05.reflectionText,
    state.l06.reflectionText,
    state.l07.reflectionText,
    state.l08.reflectionText,
    state.l09.reflectionText,
    state.l10.reflectionText,
    state.l12.reflectionFun,
    state.l12.reflectionStrategy,
  ];
  const reflectionDone = reflectionNotes.filter(
    (txt) => txt.trim().length >= 5
  ).length;
  const reflectionPct = Math.round((reflectionDone / 10) * 100);

  // Knowing, Applying, Reasoning: utamakan skor TIMSS L-11 jika sudah submit,
  // jika belum (misalnya di Mode Uji Coba) hitung dari progres eksplorasi L-03..L-10.
  const knowingFromStations = Math.min(
    100,
    (state.l03.formulaSolved ? 35 : 0) +
      (state.l04.formulaSolved ? 35 : 0) +
      (state.l05.formulaSolved ? 15 : 0) +
      (state.l06.formulaSolved ? 15 : 0)
  );
  const applyingFromStations = Math.min(
    100,
    (state.l09.d1.solved ? 50 : 0) + (state.l09.d2.solved ? 50 : 0)
  );
  const reasoningFromStations = Math.min(
    100,
    (state.l05.justSolved ? 25 : 0) +
      (state.l06.justSolved ? 25 : 0) +
      (state.l07.justSolved ? 25 : 0) +
      (state.l10.c1.solved && state.l10.c2.solved ? 25 : 0)
  );

  const knowing = state.l11.quizSubmitted
    ? state.l11.scores.knowing
    : knowingFromStations;
  const applying = state.l11.quizSubmitted
    ? state.l11.scores.applying
    : applyingFromStations;
  const reasoning = state.l11.quizSubmitted
    ? state.l11.scores.reasoning
    : reasoningFromStations;

  return {
    dims: [
      { label: 'Knowing', val: knowing, barColor: 'bg-sky-500' },
      { label: 'Applying', val: applying, barColor: 'bg-emerald-500' },
      { label: 'Reasoning', val: reasoning, barColor: 'bg-purple-500' },
      {
        label: 'Eksplorasi Aktif',
        val: explorationPct,
        barColor: 'bg-amber-500',
      },
      { label: 'Refleksi', val: reflectionPct, barColor: 'bg-rose-500' },
    ],
    explorationDone,
    reflectionDone,
  };
}

const RadarSvg: React.FC<{
  dims: { label: string; val: number }[];
  className?: string;
}> = ({ dims, className = 'w-full max-w-[380px] h-auto' }) => {
  const cx = 190;
  const cy = 175;
  const maxR = 110;
  const n = dims.length;
  const angleAt = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / n;

  const dataPts = dims
    .map((d, i) => {
      const a = angleAt(i);
      const r = maxR * (Math.max(8, d.val) / 100);
      return `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg
      viewBox="0 0 380 340"
      className={`${className} select-none`}
      role="img"
      aria-label="Radar Chart 5 Dimensi Kompetensi GEMAR"
    >
      {[0.25, 0.5, 0.75, 1].map((level) => {
        const pts = dims
          .map((_, i) => {
            const a = angleAt(i);
            return `${(cx + Math.cos(a) * maxR * level).toFixed(1)},${(cy + Math.sin(a) * maxR * level).toFixed(1)}`;
          })
          .join(' ');
        return (
          <polygon
            key={level}
            points={pts}
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="1.2"
          />
        );
      })}

      {dims.map((d, i) => {
        const a = angleAt(i);
        const x2 = cx + Math.cos(a) * maxR;
        const y2 = cy + Math.sin(a) * maxR;
        const lx = cx + Math.cos(a) * (maxR + 28);
        const ly = cy + Math.sin(a) * (maxR + 22);
        return (
          <React.Fragment key={d.label}>
            <line
              x1={cx}
              y1={cy}
              x2={x2.toFixed(1)}
              y2={y2.toFixed(1)}
              stroke="#cbd5e1"
              strokeWidth="1.2"
            />
            <text
              x={lx.toFixed(1)}
              y={ly.toFixed(1)}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="11"
              fontWeight="800"
              fill="#334155"
            >
              {d.label}
            </text>
          </React.Fragment>
        );
      })}

      <polygon
        points={dataPts}
        fill="#10b981"
        fillOpacity="0.32"
        stroke="#059669"
        strokeWidth="2.8"
      />

      {dims.map((d, i) => {
        const a = angleAt(i);
        const r = maxR * (Math.max(8, d.val) / 100);
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        return (
          <circle
            key={`dot-${d.label}`}
            cx={px.toFixed(1)}
            cy={py.toFixed(1)}
            r="4.5"
            fill="#059669"
            stroke="#ffffff"
            strokeWidth="2"
          />
        );
      })}
    </svg>
  );
};

export const L12RefleksiLaporan: React.FC<L12RefleksiLaporanProps> = ({
  state,
  onSelectConcept,
  onUpdateFinalReflection,
  onUpdateStudentInfo,
  onCompleteL12,
  onBack,
  onPlayPop,
  onShowToast,
}) => {
  const [funInput, setFunInput] = useState(state.l12.reflectionFun);
  const [strategyInput, setStrategyInput] = useState(
    state.l12.reflectionStrategy
  );
  const [nameInput, setNameInput] = useState(state.l11.studentName);
  const [classInput, setClassInput] = useState(state.l11.studentClass);
  const [isSendingToTeacher, setIsSendingToTeacher] = useState(false);
  const [sendStatus, setSendStatus] = useState<'idle' | 'sent' | 'error'>(
    'idle'
  );

  useEffect(() => {
    setFunInput(state.l12.reflectionFun);
  }, [state.l12.reflectionFun]);

  useEffect(() => {
    setStrategyInput(state.l12.reflectionStrategy);
  }, [state.l12.reflectionStrategy]);

  useEffect(() => {
    setNameInput(state.l11.studentName);
  }, [state.l11.studentName]);

  useEffect(() => {
    setClassInput(state.l11.studentClass);
  }, [state.l11.studentClass]);

  const selectedKey = state.l12.selectedConcept || 'rect';
  const conceptData = CONCEPT_NODES[selectedKey];
  const { dims, explorationDone, reflectionDone } = computeRadarDimensions(state);
  const avgRadar = Math.round(
    dims.reduce((acc, d) => acc + d.val, 0) / dims.length
  );

  const earnedBadgesCount = Object.values(state.badges).filter(Boolean).length;
  const completedStationsList = [
    { code: 'L-01', done: true },
    { code: 'L-02', done: state.l02.completed },
    { code: 'L-03', done: state.l03.completed },
    { code: 'L-04', done: state.l04.completed },
    { code: 'L-05', done: state.l05.completed },
    { code: 'L-06', done: state.l06.completed },
    { code: 'L-07', done: state.l07.completed },
    { code: 'L-08', done: state.l08.completed },
    { code: 'L-09', done: state.l09.completed },
    { code: 'L-10', done: state.l10.completed },
    { code: 'L-11', done: state.l11.completed },
    { code: 'L-12', done: state.l12.completed },
  ];
  const completedStationsCount = completedStationsList.filter(
    (s) => s.done
  ).length;

  const reflectionArchive = [
    {
      code: 'L-03',
      title: 'Persegi & Persegi Panjang',
      text: state.l03.reflectionText,
      mood: state.l03.reflectionMood,
    },
    {
      code: 'L-04',
      title: 'Jajar Genjang',
      text: state.l04.reflectionText,
      mood: state.l04.reflectionMood,
    },
    {
      code: 'L-05',
      title: 'Segitiga',
      text: state.l05.reflectionText,
      mood: state.l05.reflectionMood,
    },
    {
      code: 'L-06',
      title: 'Trapesium',
      text: state.l06.reflectionText,
      mood: state.l06.reflectionMood,
    },
    {
      code: 'L-07',
      title: 'Belah Ketupat & Layang-layang',
      text: state.l07.reflectionText,
      mood: state.l07.reflectionMood,
    },
    {
      code: 'L-08',
      title: 'Simulasi "Apa Jadinya Jika..."',
      text: state.l08.reflectionText,
      mood: state.l08.reflectionMood,
    },
    {
      code: 'L-09',
      title: 'Lab Dekomposisi Bangun Gabungan',
      text: state.l09.reflectionText,
      mood: state.l09.reflectionMood,
    },
    {
      code: 'L-10',
      title: 'Mode "Detektif Kesalahan"',
      text: state.l10.reflectionText,
      mood: state.l10.reflectionMood,
    },
  ];

  const handleSaveAndClaim = () => {
    onUpdateFinalReflection(funInput, strategyInput);
    onCompleteL12();
  };

  const handlePrintPDF = () => {
    onPlayPop();
    onCompleteL12();
    window.setTimeout(() => {
      window.print();
    }, 150);
  };

  const kirimDataKeGuru = async () => {
    const namaSiswa = nameInput.trim() || state.l11.studentName.trim();
    const kelasSiswa =
      classInput.trim() || state.l11.studentClass.trim() || 'Kelas V SD';

    if (!namaSiswa) {
      onShowToast(
        'Isi nama lengkapmu terlebih dahulu di bagian atas sebelum mengirim ke guru ya!',
        'warn'
      );
      return;
    }

    onPlayPop();
    onUpdateStudentInfo(namaSiswa, kelasSiswa);
    if (funInput.trim() || strategyInput.trim()) {
      onUpdateFinalReflection(funInput, strategyInput);
    }

    const rincianJawabanL11 = [1, 2, 3, 4, 5, 6]
      .map((id) => {
        const ans = state.l11.answers[id] || '-';
        const rsn = state.l11.reasons[id];
        return rsn ? `No.${id}:${ans} (Alasan:${rsn})` : `No.${id}:${ans}`;
      })
      .join(' | ');

    const payload = {
      nama: namaSiswa,
      kelas: kelasSiswa,
      posSelesai: `${completedStationsCount}/12 (${completedStationsList
        .filter((s) => s.done)
        .map((s) => s.code)
        .join(', ')})`,
      jumlahLencana: `${earnedBadgesCount}/12`,
      skorTotal: state.l11.scores.total,
      skorKnowing: state.l11.scores.knowing,
      skorApplying: state.l11.scores.applying,
      skorReasoning: state.l11.scores.reasoning,
      rincianJawabanL11,
      dugaanAwalL02: `${state.l02.choice || '-'} | Alasan: ${
        state.l02.reason.trim() || '-'
      }`,
      arsipRefleksi: reflectionArchive
        .map(
          (r) =>
            `${r.code} (${r.mood || '-'}): ${r.text.trim() || '-'}`
        )
        .join(' || '),
      refleksiAkhirL12: `Hal seru: ${
        funInput.trim() || '-'
      } || Strategi terbaik: ${strategyInput.trim() || '-'}`,
    };

    setIsSendingToTeacher(true);
    setSendStatus('idle');

    try {
      await fetch(WEB_APP_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });
      setSendStatus('sent');
      onCompleteL12();
      onShowToast(
        'Laporan belajarmu berhasil dikirim ke rekapan Guru!',
        'success'
      );
    } catch {
      setSendStatus('error');
      onShowToast(
        'Gagal mengirim data ke guru. Periksa koneksi internetmu lalu coba lagi.',
        'warn'
      );
    } finally {
      setIsSendingToTeacher(false);
    }
  };

  const displayName = nameInput.trim() || 'Arsitek Taman Cilik';
  const displayClass = classInput.trim() || 'Kelas V SD';
  const todayStr = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <>
      {/* ================================================================= */}
      {/* TAMPILAN WEB INTERAKTIF (Disembunyikan saat cetak PDF)            */}
      {/* ================================================================= */}
      <section className="no-print space-y-8 animate-pop">
        {/* Header & Maskot Gema */}
        <div className="bg-white rounded-3xl shadow-sm border border-emerald-200/80 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
            <span className="font-extrabold text-emerald-800">
              L-12 · Peta Konsep, Profil Kompetensi &amp; Sertifikat Arsitek
              Cilik
            </span>
            <span className="font-bold text-amber-800">
              🏆 Target Lencana: Master GEMAR
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-800 mb-4">
            Pohon Keluarga Luas &amp; Laporan Prestasi Arsitek
          </h2>

          <GemaDialogue
            expression="celebrate"
            title="Gema · Selamat Menuntaskan Misi GEMAR!"
            tone="amber"
          >
            Lihat bagaimana semua rumus luas bangun datar terhubung di{' '}
            <strong>Pohon Keluarga</strong>, amati <strong>Radar Chart</strong>{' '}
            kompetensimu yang diambil langsung dari seluruh pos L-01 s.d. L-11,
            lalu unduh <strong>Laporan PDF</strong> untuk guru!
          </GemaDialogue>
        </div>

        {/* BAGIAN A: PETA KONSEP INTERAKTIF "POHON KELUARGA LUAS" */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-5 sm:p-6 space-y-5">
          <div>
            <span className="inline-block px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 text-xs font-extrabold">
              Bagian A · Peta Konsep Interaktif
            </span>
            <h3 className="text-xl sm:text-2xl font-display font-extrabold text-slate-800 mt-1">
              🌳 Pohon Keluarga Luas Bangun Datar
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Klik setiap bangun datar pada diagram untuk melihat mini
              ilustrasi, rumus, dan rahasia asal-usul rumusnya!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Diagram Pohon Interaktif */}
            <div className="lg:col-span-7 bg-slate-50 rounded-2xl border-2 border-slate-200 p-4 overflow-x-auto">
              <div className="min-w-[440px] flex flex-col items-center space-y-4">
                <button
                  type="button"
                  onClick={() => {
                    onPlayPop();
                    onSelectConcept('rect');
                  }}
                  aria-pressed={selectedKey === 'rect'}
                  className={`px-5 py-3 rounded-2xl border-2 font-display font-extrabold text-sm shadow-xs transition-all bg-emerald-600 text-white border-emerald-700 ${
                    selectedKey === 'rect' ? 'ring-4 ring-amber-300' : ''
                  }`}
                >
                  ▭ Persegi Panjang (p × l)
                  <div className="text-[10px] font-semibold opacity-90">
                    AKAR SEMUA RUMUS
                  </div>
                </button>

                <div className="w-4/5 h-5 border-t-2 border-l-2 border-r-2 border-emerald-400 rounded-t-xl relative">
                  <div className="w-0.5 h-5 bg-emerald-400 mx-auto" />
                </div>

                <div className="grid grid-cols-3 gap-3 w-full">
                  <button
                    type="button"
                    onClick={() => {
                      onPlayPop();
                      onSelectConcept('square');
                    }}
                    aria-pressed={selectedKey === 'square'}
                    className={`p-3 rounded-2xl border-2 text-center transition-all bg-white ${
                      selectedKey === 'square'
                        ? 'border-emerald-500 ring-4 ring-amber-300'
                        : 'border-slate-200 hover:border-emerald-400'
                    }`}
                  >
                    <div className="font-display font-extrabold text-xs sm:text-sm text-slate-800">
                      🟩 Persegi
                    </div>
                    <div className="text-[11px] font-mono font-bold text-emerald-700">
                      s × s
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onPlayPop();
                      onSelectConcept('parallelogram');
                    }}
                    aria-pressed={selectedKey === 'parallelogram'}
                    className={`p-3 rounded-2xl border-2 text-center transition-all bg-white ${
                      selectedKey === 'parallelogram'
                        ? 'border-emerald-500 ring-4 ring-amber-300'
                        : 'border-slate-200 hover:border-emerald-400'
                    }`}
                  >
                    <div className="font-display font-extrabold text-xs sm:text-sm text-slate-800">
                      ▱ Jajar Genjang
                    </div>
                    <div className="text-[11px] font-mono font-bold text-emerald-700">
                      a × t
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onPlayPop();
                      onSelectConcept('rhombus_kite');
                    }}
                    aria-pressed={selectedKey === 'rhombus_kite'}
                    className={`p-3 rounded-2xl border-2 text-center transition-all bg-white ${
                      selectedKey === 'rhombus_kite'
                        ? 'border-emerald-500 ring-4 ring-amber-300'
                        : 'border-slate-200 hover:border-emerald-400'
                    }`}
                  >
                    <div className="font-display font-extrabold text-xs sm:text-sm text-slate-800">
                      🔷 Belah Ketupat &amp; 🪁 Layang²
                    </div>
                    <div className="text-[11px] font-mono font-bold text-emerald-700">
                      ½ × d₁ × d₂
                    </div>
                  </button>
                </div>

                <div className="w-1/2 h-5 border-t-2 border-l-2 border-r-2 border-sky-400 rounded-t-xl" />

                <div className="grid grid-cols-2 gap-4 w-3/4">
                  <button
                    type="button"
                    onClick={() => {
                      onPlayPop();
                      onSelectConcept('triangle');
                    }}
                    aria-pressed={selectedKey === 'triangle'}
                    className={`p-3 rounded-2xl border-2 text-center transition-all bg-white ${
                      selectedKey === 'triangle'
                        ? 'border-sky-500 ring-4 ring-amber-300'
                        : 'border-slate-200 hover:border-sky-400'
                    }`}
                  >
                    <div className="font-display font-extrabold text-xs sm:text-sm text-slate-800">
                      📐 Segitiga
                    </div>
                    <div className="text-[11px] font-mono font-bold text-sky-700">
                      ½ × a × t
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onPlayPop();
                      onSelectConcept('trapezoid');
                    }}
                    aria-pressed={selectedKey === 'trapezoid'}
                    className={`p-3 rounded-2xl border-2 text-center transition-all bg-white ${
                      selectedKey === 'trapezoid'
                        ? 'border-sky-500 ring-4 ring-amber-300'
                        : 'border-slate-200 hover:border-sky-400'
                    }`}
                  >
                    <div className="font-display font-extrabold text-xs sm:text-sm text-slate-800">
                      🧱 Trapesium
                    </div>
                    <div className="text-[11px] font-mono font-bold text-sky-700">
                      ½ × (a + b) × t
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Panel Detail Bangun Terpilih */}
            <div className="lg:col-span-5 bg-gradient-to-br from-emerald-50 to-white rounded-2xl border-2 border-emerald-200 p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-extrabold">
                  Detail Bangun
                </span>
                <span className="font-mono font-black text-base text-emerald-800 bg-emerald-100 px-3 py-0.5 rounded-lg">
                  {conceptData.formula}
                </span>
              </div>
              <h4 className="font-display font-black text-xl text-slate-800">
                {conceptData.title}
              </h4>
              <div className="bg-white rounded-2xl border border-emerald-100 p-3">
                {conceptData.svg}
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 space-y-1">
                <div className="text-xs font-extrabold text-amber-900">
                  💡 Kenapa rumusnya begitu?
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {conceptData.why}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* BAGIAN B: RADAR CHART 5 DIMENSI (DATA ASLI L-01 s.d. L-11) */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-block px-2.5 py-1 rounded-lg bg-sky-100 text-sky-900 text-xs font-extrabold">
                Bagian B · Profil Kompetensi Geometri (Data Asli L-01 s.d. L-11)
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-extrabold text-slate-800 mt-1">
                🕸️ Radar Chart 5 Dimensi Kompetensi GEMAR
              </h3>
            </div>
            <div className="text-xs font-mono font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg tabular-nums">
              {completedStationsCount}/12 Pos · {explorationDone}/9 Eksplorasi ·{' '}
              {reflectionDone}/10 Refleksi
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 flex justify-center bg-slate-50 rounded-2xl border border-slate-200 p-4">
              <RadarSvg dims={dims} />
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="space-y-3">
                {dims.map((d) => (
                  <div key={d.label} className="space-y-1">
                    <div className="flex justify-between text-xs font-extrabold text-slate-700">
                      <span>{d.label}</span>
                      <span className="font-mono tabular-nums">{d.val}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${d.barColor} rounded-full transition-all duration-500`}
                        style={{ width: `${d.val}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 text-sm text-indigo-950 font-semibold leading-relaxed">
                {avgRadar >= 85 ? (
                  <>
                    🌟 <strong>Umpan Balik Gema:</strong> Luar biasa! Profil
                    kompetensimu sangat seimbang di semua dimensi. Kamu
                    benar-benar layak menyandang gelar Master Arsitek Taman
                    Cilik!
                  </>
                ) : avgRadar >= 60 ? (
                  <>
                    👏 <strong>Umpan Balik Gema:</strong> Bagus sekali!
                    Pemahaman konsep dan eksplorasimu sudah kuat. Lengkapi
                    pos atau catatan refleksi yang masih kosong agar grafikmu
                    makin maksimal!
                  </>
                ) : (
                  <>
                    💪 <strong>Umpan Balik Gema:</strong> Grafik ini membaca
                    progres aslimu dari Pos L-01 s.d. L-11. Selesaikan pos
                    eksplorasi, kartu refleksi, dan Evaluasi TIMSS L-11 untuk
                    memperluas jaring kompetensimu!
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* BAGIAN C: GALERI 12 LENCANA, JEJAK REFLEKSI L-02..L-10 & REFLEKSI AKHIR */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-5 sm:p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-block px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-xs font-extrabold">
                Bagian C · Galeri Prestasi &amp; Jejak Refleksi
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-extrabold text-slate-800 mt-1">
                🏅 Koleksi 12 Lencana Penemu ({earnedBadgesCount}/12)
              </h3>
            </div>
            <div className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg tabular-nums">
              Skor TIMSS L-11: {state.l11.scores.total}/100
            </div>
          </div>

          {/* Grid 12 Lencana */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {BADGES_META.map((b) => {
              const earned = state.badges[b.key];
              return (
                <div
                  key={b.key}
                  className={`p-3 rounded-2xl border-2 text-center transition-all ${
                    earned
                      ? 'bg-amber-50/80 border-amber-300 shadow-xs'
                      : 'bg-slate-50 border-dashed border-slate-200 opacity-65 grayscale'
                  }`}
                >
                  <div className="text-2xl sm:text-3xl mb-1">{b.icon}</div>
                  <div className="font-display font-extrabold text-xs text-slate-800 leading-tight">
                    {b.name}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5 leading-snug">
                    {b.desc}
                  </div>
                  <div
                    className={`mt-1.5 text-[10px] font-extrabold ${
                      earned ? 'text-emerald-700' : 'text-slate-400'
                    }`}
                  >
                    {earned ? '✓ Diraih' : '🔒 Belum'}
                  </div>
                </div>
              );
            })}
          </div>

          <hr className="border-slate-100" />

          {/* Jejak Dugaan Awal L-02 vs Eksperimen L-04 & Arsip Kartu "Aha! Ternyata..." */}
          <div className="space-y-4">
            <h4 className="font-display font-extrabold text-base sm:text-lg text-slate-800">
              💡 Jejak Berpikir &amp; Arsip Kartu &ldquo;Aha! Ternyata...&rdquo;
              (L-02 s.d. L-10)
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="bg-indigo-50/60 border border-indigo-200 rounded-2xl p-3.5">
                <div className="text-xs font-extrabold text-indigo-800">
                  Dugaan Awal (Pos L-02)
                </div>
                <div className="font-bold text-sm text-slate-800 mt-1">
                  {state.l02.choice || 'Belum diisi'}
                </div>
                <p className="text-xs text-slate-600 italic mt-1">
                  &ldquo;{state.l02.reason || '-'}&rdquo;
                </p>
              </div>
              <div className="bg-emerald-50/60 border border-emerald-200 rounded-2xl p-3.5">
                <div className="text-xs font-extrabold text-emerald-800">
                  Setelah Eksperimen (Pos L-04)
                </div>
                <div className="font-bold text-sm text-slate-800 mt-1">
                  {state.l04.changedMind || 'Belum diisi'}
                </div>
                <p className="text-xs text-slate-600 italic mt-1">
                  &ldquo;{state.l04.checkReason || '-'}&rdquo;
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {reflectionArchive.map((item) => (
                <div
                  key={item.code}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-3"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-extrabold text-emerald-800">
                      {item.code} · {item.title}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500">
                      {item.mood || 'Belum diisi'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 italic">
                    &ldquo;Aha! Ternyata... {item.text || '-'}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Identitas Siswa + Catatan Refleksi Akhir Arsitek */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border-2 border-amber-200 p-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl" aria-hidden="true">
                📝
              </span>
              <h4 className="font-display font-extrabold text-lg text-amber-950">
                Identitas &amp; Catatan Refleksi Akhir Arsitek
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="l12-student-name"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  Nama Lengkap Siswa (Tercetak di Sertifikat)
                </label>
                <input
                  id="l12-student-name"
                  type="text"
                  value={nameInput}
                  onChange={(e) => {
                    const v = e.target.value;
                    setNameInput(v);
                    onUpdateStudentInfo(v, classInput);
                  }}
                  placeholder="Contoh: Raka Pratama"
                  className="w-full rounded-xl border border-amber-200 focus:border-amber-500 bg-white px-3 py-2 text-sm font-semibold outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="l12-student-class"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  Kelas / Sekolah
                </label>
                <input
                  id="l12-student-class"
                  type="text"
                  value={classInput}
                  onChange={(e) => {
                    const v = e.target.value;
                    setClassInput(v);
                    onUpdateStudentInfo(nameInput, v);
                  }}
                  placeholder="Contoh: Kelas V-A SD Nusantara"
                  className="w-full rounded-xl border border-amber-200 focus:border-amber-500 bg-white px-3 py-2 text-sm font-semibold outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="l12-ref-fun"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  1. Apa hal paling seru yang kupelajari selama Misi Arsitek
                  Taman Cilik?
                </label>
                <textarea
                  id="l12-ref-fun"
                  rows={3}
                  value={funInput}
                  onChange={(e) => {
                    const v = e.target.value;
                    setFunInput(v);
                    onUpdateFinalReflection(v, strategyInput);
                  }}
                  placeholder="Contoh: Aku paling suka saat memotong jajar genjang dan menyusun 4 segitiga layang-layang..."
                  className="w-full rounded-xl border border-amber-200 focus:border-amber-500 bg-white p-3 text-sm outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="l12-ref-strategy"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  2. Apa strategi terbaikku agar tidak salah menghitung luas
                  bangun datar?
                </label>
                <textarea
                  id="l12-ref-strategy"
                  rows={3}
                  value={strategyInput}
                  onChange={(e) => {
                    const v = e.target.value;
                    setStrategyInput(v);
                    onUpdateFinalReflection(funInput, v);
                  }}
                  placeholder="Contoh: Selalu mengecek garis tinggi yang tegak lurus alas dan memecah bangun gabungan jadi persegi panjang..."
                  className="w-full rounded-xl border border-amber-200 focus:border-amber-500 bg-white p-3 text-sm outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-amber-900 font-semibold">
                ✓ Catatan refleksi tersimpan otomatis dan ikut tercetak di
                Laporan PDF.
              </p>
              <button
                type="button"
                onClick={() => {
                  if (
                    funInput.trim().length < 5 ||
                    strategyInput.trim().length < 5
                  ) {
                    onShowToast(
                      'Isi dulu kedua catatan refleksi akhirmu ya!',
                      'warn'
                    );
                    return;
                  }
                  handleSaveAndClaim();
                }}
                className="px-4 py-2 min-h-[40px] rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-display font-extrabold text-xs sm:text-sm shadow-xs transition-colors flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Simpan Refleksi &amp; Klaim Lencana Master GEMAR</span>
              </button>
            </div>
          </div>
        </div>

        {/* BAGIAN D: SERTIFIKAT & TOMBOL UNDUH / CETAK LAPORAN PDF */}
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-600 rounded-3xl shadow-lg p-6 sm:p-8 text-white text-center space-y-4">
          <div className="text-4xl" aria-hidden="true">
            🏆
          </div>
          <h3 className="text-2xl sm:text-3xl font-display font-black">
            Siap Mengunduh Sertifikat &amp; Laporan PDF?
          </h3>
          <p className="text-sm text-emerald-50 max-w-2xl mx-auto">
            Klik tombol di bawah untuk mencetak atau menyimpan dokumen{' '}
            <strong>Laporan &amp; Sertifikat Arsitek Taman Cilik (A4)</strong>{' '}
            lengkap dengan Nama Siswa, Radar Chart, Skor TIMSS, Koleksi Lencana,
            dan Catatan Refleksi Akhir!
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="px-5 py-3.5 min-h-[46px] rounded-2xl bg-white/20 hover:bg-white/30 text-white font-bold text-sm border border-white/30 transition-colors flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Kembali ke L-11</span>
            </button>
            <button
              type="button"
              onClick={kirimDataKeGuru}
              disabled={isSendingToTeacher}
              className="px-6 py-3.5 min-h-[46px] rounded-2xl bg-white hover:bg-emerald-50 disabled:opacity-70 text-emerald-800 font-display font-black text-base shadow-xl transition-colors flex items-center gap-2"
            >
              {isSendingToTeacher ? (
                <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="w-5 h-5" aria-hidden="true" />
              )}
              <span>
                {isSendingToTeacher
                  ? 'Mengirim ke Guru...'
                  : sendStatus === 'sent'
                    ? 'Terkirim! Kirim Ulang ke Guru'
                    : 'Kirim Laporan ke Guru'}
              </span>
            </button>
            <button
              type="button"
              onClick={handlePrintPDF}
              className="px-8 py-3.5 min-h-[46px] rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-display font-black text-base sm:text-lg shadow-xl transition-colors flex items-center gap-2"
            >
              <Printer className="w-5 h-5" aria-hidden="true" />
              <span>Unduh / Cetak Laporan PDF (A4)</span>
            </button>
          </div>
          {sendStatus === 'sent' && (
            <p className="text-xs sm:text-sm font-bold text-emerald-100 bg-emerald-900/35 border border-white/20 rounded-2xl px-4 py-2.5 max-w-xl mx-auto">
              ✅ Data progres, skor TIMSS, lencana, dan refleksi atas nama{' '}
              <strong>{displayName}</strong> sudah dikirim ke Google Sheets
              Guru.
            </p>
          )}
          {sendStatus === 'error' && (
            <p className="text-xs sm:text-sm font-bold text-amber-100 bg-rose-900/40 border border-rose-200/30 rounded-2xl px-4 py-2.5 max-w-xl mx-auto">
              ⚠️ Pengiriman ke Google Sheets Guru gagal. Pastikan koneksi
              internet aktif lalu klik tombol Kirim Laporan ke Guru lagi.
            </p>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* DOKUMEN KHUSUS CETAK / PDF A4 (Hanya muncul saat window.print())  */}
      {/* ================================================================= */}
      <div className="print-only p-2 text-slate-900">
        <div className="border-4 border-emerald-700 rounded-3xl p-6 space-y-4">
          {/* Kop Sertifikat */}
          <div className="text-center border-b-2 border-emerald-200 pb-3">
            <div className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-700">
              Media GEMAR · Geometri Menyenangkan, Aktif, dan Reflektif
              (Kurikulum Merdeka)
            </div>
            <h1 className="text-2xl font-display font-black text-slate-900 mt-1">
              SERTIFIKAT &amp; LAPORAN ARSITEK TAMAN CILIK
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Materi: Luas Bangun Datar dan Gabungannya (Fase C / Kelas V SD)
            </p>
          </div>

          {/* Identitas Siswa */}
          <div className="grid grid-cols-3 gap-3 bg-emerald-50 border border-emerald-200 rounded-2xl p-3 text-xs">
            <div>
              <span className="text-slate-500 block">Nama Siswa:</span>
              <strong className="text-sm text-slate-900">{displayName}</strong>
            </div>
            <div>
              <span className="text-slate-500 block">Kelas / Sekolah:</span>
              <strong className="text-sm text-slate-900">{displayClass}</strong>
            </div>
            <div>
              <span className="text-slate-500 block">Tanggal Laporan:</span>
              <strong className="text-sm text-slate-900">{todayStr}</strong>
            </div>
          </div>

          {/* Radar Chart & Tabel Skor TIMSS */}
          <div className="grid grid-cols-2 gap-4 items-center print-break-avoid">
            <div className="border border-slate-200 rounded-2xl p-3 text-center">
              <div className="text-xs font-extrabold text-slate-700 mb-1">
                Radar Chart Kompetensi GEMAR
              </div>
              <RadarSvg dims={dims} className="w-56 mx-auto" />
            </div>
            <div className="space-y-2.5">
              <div className="bg-emerald-700 text-white rounded-2xl p-3 text-center">
                <div className="text-[11px] uppercase font-bold opacity-90">
                  Skor Evaluasi TIMSS (Pos L-11)
                </div>
                <div className="text-3xl font-display font-black font-mono tabular-nums">
                  {state.l11.scores.total} / 100
                </div>
                <div className="text-[10px] opacity-90 mt-0.5">
                  Progres Pos Tuntas: {completedStationsCount}/12 Pos
                </div>
              </div>
              <table className="w-full text-xs border-collapse border border-slate-200">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-200 px-2.5 py-1.5 text-left">
                      Dimensi Kompetensi
                    </th>
                    <th className="border border-slate-200 px-2.5 py-1.5 text-right">
                      Capaian
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {dims.map((d) => (
                    <tr key={d.label}>
                      <td className="border border-slate-200 px-2.5 py-1 font-semibold">
                        {d.label}
                      </td>
                      <td className="border border-slate-200 px-2.5 py-1 text-right font-mono font-bold text-emerald-700 tabular-nums">
                        {d.val}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Lencana Diraih */}
          <div className="print-break-avoid">
            <div className="text-xs font-extrabold text-slate-800 mb-1.5">
              🏅 Koleksi Lencana Penemu ({earnedBadgesCount}/12):
            </div>
            <div className="flex flex-wrap gap-1.5">
              {BADGES_META.map((b) => {
                const earned = state.badges[b.key];
                return (
                  <span
                    key={b.key}
                    className={`px-2 py-1 rounded-lg border text-[10px] font-bold ${
                      earned
                        ? 'bg-amber-50 border-amber-300 text-slate-900'
                        : 'bg-slate-50 border-slate-200 text-slate-400'
                    }`}
                  >
                    {b.icon} {b.name} {earned ? '✓' : ''}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Perjalanan Berpikir & Catatan Refleksi Akhir */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 space-y-1.5 text-xs print-break-avoid">
            <div className="font-extrabold text-slate-800 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
              <span>Jejak Berpikir &amp; Catatan Refleksi Akhir Arsitek:</span>
            </div>
            <p>
              <strong>Dugaan Awal (L-02) → Bukti (L-04):</strong>{' '}
              {state.l02.choice || '-'} → {state.l04.changedMind || '-'}
            </p>
            <p>
              <strong>Hal paling seru yang dipelajari:</strong>{' '}
              {funInput || '-'}
            </p>
            <p>
              <strong>Strategi terbaik menghitung luas:</strong>{' '}
              {strategyInput || '-'}
            </p>
          </div>

          {/* Tanda Tangan */}
          <div className="grid grid-cols-2 gap-8 pt-3 text-center text-xs print-break-avoid">
            <div>
              <div className="mb-10">Mengetahui, Guru Kelas V</div>
              <div className="border-t border-slate-400 w-44 mx-auto pt-1 font-bold">
                ( ........................................ )
              </div>
            </div>
            <div>
              <div className="mb-10">Arsitek Taman Cilik</div>
              <div className="border-t border-slate-400 w-44 mx-auto pt-1 font-bold">
                {displayName}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
