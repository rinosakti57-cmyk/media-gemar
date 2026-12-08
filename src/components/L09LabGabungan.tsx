import React, { useEffect, useState } from 'react';
import { ArrowLeft, Trophy } from 'lucide-react';
import { L09Plan1Tool, L09Plan2Tool, MoodOption } from '../types/gemar';
import { GemaDialogue } from './GemaMascot';

interface L09LabGabunganProps {
  activePlan: 1 | 2;
  d1: { hiddenSolved: boolean; tool: L09Plan1Tool; solved: boolean };
  d2: { hiddenSolved: boolean; tool: L09Plan2Tool; solved: boolean };
  reflectionText: string;
  reflectionMood: MoodOption;
  completed: boolean;
  onSwitchPlan: (plan: 1 | 2) => void;
  onSolveHidden: (plan: 1 | 2) => void;
  onSelectTool: (plan: 1 | 2, tool: L09Plan1Tool | L09Plan2Tool) => void;
  onMarkPlanSolved: (plan: 1 | 2) => void;
  onUpdateMood: (mood: MoodOption) => void;
  onComplete: (reflectionText: string, mood: MoodOption) => void;
  onBack: () => void;
  onPlayPop: () => void;
  onPlaySuccess: () => void;
  onPlayError: () => void;
  onShowToast: (
    msg: string,
    type?: 'info' | 'success' | 'badge' | 'warn'
  ) => void;
}

const MOODS: { label: Exclude<MoodOption, ''>; icon: string }[] = [
  { label: 'Paham Banget', icon: '😄' },
  { label: 'Lumayan Paham', icon: '🙂' },
  { label: 'Masih Agak Bingung', icon: '🤔' },
];

export const L09LabGabungan: React.FC<L09LabGabunganProps> = ({
  activePlan,
  d1,
  d2,
  reflectionText: initialReflectionText,
  reflectionMood,
  completed,
  onSwitchPlan,
  onSolveHidden,
  onSelectTool,
  onMarkPlanSolved,
  onUpdateMood,
  onComplete,
  onBack,
  onPlayPop,
  onPlaySuccess,
  onPlayError,
  onShowToast,
}) => {
  const [reflectionText, setReflectionText] = useState(initialReflectionText);
  const [completeError, setCompleteError] = useState('');

  // Inputs Langkah 1
  const [d1H1, setD1H1] = useState('');
  const [d1H2, setD1H2] = useState('');
  const [d2H1, setD2H1] = useState('');
  const [step1Feedback, setStep1Feedback] = useState('');

  // Inputs Langkah 3
  const [calc1, setCalc1] = useState('');
  const [calc2, setCalc2] = useState('');
  const [calcTot, setCalcTot] = useState('');
  const [step3Feedback, setStep3Feedback] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);

  useEffect(() => {
    setReflectionText(initialReflectionText);
  }, [initialReflectionText]);

  const currentPlan = activePlan === 1 ? d1 : d2;

  const resetLocalInputs = () => {
    setStep1Feedback('');
    setCalc1('');
    setCalc2('');
    setCalcTot('');
    setStep3Feedback(null);
  };

  const handleSwitchPlan = (planNum: 1 | 2) => {
    onPlayPop();
    resetLocalInputs();
    onSwitchPlan(planNum);
  };

  const handleCheckHidden = () => {
    if (activePlan === 1) {
      const h1 = parseFloat(d1H1);
      const h2 = parseFloat(d1H2);
      if (h1 === 6 && h2 === 5) {
        onPlaySuccess();
        setStep1Feedback('');
        onSolveHidden(1);
        onShowToast('✅ Sisi tersembunyi ketemu: 6 m dan 5 m!', 'success');
      } else {
        onPlayError();
        setStep1Feedback(
          'Lihat sisi seberangnya! Sisi mendatar tengah = 10 m − 4 m, dan sisi tegak tengah = 8 m − 3 m.'
        );
      }
    } else {
      const h1 = parseFloat(d2H1);
      if (h1 === 3) {
        onPlaySuccess();
        setStep1Feedback('');
        onSolveHidden(2);
        onShowToast('✅ Tinggi atap segitiga ketemu: 3 m!', 'success');
      } else {
        onPlayError();
        setStep1Feedback(
          'Tinggi total sampai puncak adalah 7 m, sedangkan tinggi dinding 4 m. Jadi tinggi atap = 7 m − 4 m.'
        );
      }
    }
  };

  const handleSelectTool = (tool: L09Plan1Tool | L09Plan2Tool) => {
    onPlayPop();
    setCalc1('');
    setCalc2('');
    setCalcTot('');
    setStep3Feedback(null);
    onSelectTool(activePlan, tool);
  };

  const handleCheckCalc = () => {
    const v1 = parseFloat(calc1);
    const v2 = parseFloat(calc2);
    const vtot = parseFloat(calcTot);

    let exp1 = 0;
    let exp2 = 0;
    const expTot = activePlan === 1 ? 50 : 44;

    if (activePlan === 1) {
      if (d1.tool === 'horiz') {
        exp1 = 20;
        exp2 = 30;
      } else if (d1.tool === 'vert') {
        exp1 = 32;
        exp2 = 18;
      } else {
        exp1 = 80;
        exp2 = 30;
      }
    } else {
      if (d2.tool === 'horiz') {
        exp1 = 32;
        exp2 = 12;
      } else {
        exp1 = 56;
        exp2 = 12;
      }
    }

    if (v1 === exp1 && v2 === exp2 && vtot === expTot) {
      onPlaySuccess();
      onMarkPlanSolved(activePlan);
      setCompleteError('');
      setStep3Feedback({
        ok: true,
        text: `🎉 Tepat sekali! Baik strategi potong maupun bingkai kurang sama-sama menghasilkan total luas ${expTot} m²!`,
      });
    } else {
      onPlayError();
      const opLabel =
        currentPlan.tool === 'box' ? 'pengurangan (−)' : 'penjumlahan (+)';
      setStep3Feedback({
        ok: false,
        text: `🤔 Belum tepat. Cek kembali perkalian tiap bagiannya (dan ingat operasi ${opLabel})!`,
      });
    }
  };

  const handleComplete = () => {
    const trimmed = reflectionText.trim();
    if (!d1.solved && !d2.solved) {
      onPlayError();
      setCompleteError(
        'Selesaikan minimal 1 denah taman sampai Langkah 3 (Total Luas) dulu ya!'
      );
      return;
    }
    if (trimmed.length < 5 || !reflectionMood) {
      onPlayError();
      setCompleteError(
        'Lengkapi kalimat "Aha! Ternyata..." dan pilih emotikon perasaanmu dulu ya!'
      );
      return;
    }
    setCompleteError('');
    onComplete(trimmed, reflectionMood);
  };

  // Status Maskot Gema
  let gemaExpr: 'friendly' | 'thinking' | 'celebrate' = 'friendly';
  let gemaTitle = 'Gema · Langkah 2 & 3';
  let gemaMsg: React.ReactNode =
    'Bagus! Sisi tersembunyi sudah ketemu. Sekarang pilih strategi alat potong/bingkai, lalu hitung luas tiap bagiannya!';

  if (step3Feedback?.ok || currentPlan.solved) {
    gemaExpr = 'celebrate';
    gemaTitle = 'Gema · Arsitek Hebat!';
    gemaMsg =
      'Denah ini sudah berhasil kamu pecahkan! Coba juga strategi alat potong lainnya atau pindah ke denah berikutnya!';
  } else if (step1Feedback) {
    gemaExpr = 'thinking';
    gemaTitle = 'Gema memberi petunjuk';
    gemaMsg =
      activePlan === 1
        ? 'Coba kurangkan sisi terpanjang dengan sisi sejajarnya: 10 − 4 untuk mendatar, dan 8 − 3 untuk tegak!'
        : 'Tinggi total adalah 7 m dan dindingnya 4 m, jadi tinggi segitiga atap = 7 − 4 = 3 m!';
  } else if (!currentPlan.hiddenSolved) {
    gemaExpr = 'thinking';
    gemaTitle = 'Gema · Langkah 1';
    gemaMsg = (
      <>
        Sebelum memotong denah, ayo cari dulu panjang sisi tersembunyi yang
        bertanda <strong>?</strong> dengan melihat sisi seberangnya!
      </>
    );
  }

  // Label mode untuk badge kanvas
  const toolBadgeLabel =
    currentPlan.tool === 'horiz'
      ? 'Potong Horizontal'
      : currentPlan.tool === 'vert'
        ? 'Potong Vertikal'
        : currentPlan.tool === 'box'
          ? 'Bingkai Kurang'
          : 'Denah Utuh';

  // Label Kalkulator Langkah 3
  const isBox = currentPlan.tool === 'box';
  const opSymbol = isBox ? '−' : '+';
  let lbl1 = '';
  let lbl2 = '';
  if (activePlan === 1) {
    if (d1.tool === 'horiz') {
      lbl1 = 'Bagian A (Biru: 4×5)';
      lbl2 = 'Bagian B (Hijau: 10×3)';
    } else if (d1.tool === 'vert') {
      lbl1 = 'Bagian A (Ungu: 4×8)';
      lbl2 = 'Bagian B (Oranye: 6×3)';
    } else {
      lbl1 = 'Bingkai Besar (10×8)';
      lbl2 = 'Bagian Kosong Merah (6×5)';
    }
  } else {
    if (d2.tool === 'horiz') {
      lbl1 = 'Dinding (Biru: 8×4)';
      lbl2 = 'Atap Segitiga (½×8×3)';
    } else {
      lbl1 = 'Bingkai Besar (8×7)';
      lbl2 = '2 Segitiga Pojok Merah';
    }
  }

  return (
    <section className="space-y-6 animate-pop">
      {/* Header & Maskot Gema */}
      <div className="bg-white rounded-3xl shadow-sm border border-sky-200/80 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
          <span className="font-extrabold text-sky-800">
            L-09 · Lab Dekomposisi Bangun Gabungan (Integrate / Synthesize)
          </span>
          <span className="font-bold text-amber-800">
            🏗️ Target Lencana: Arsitek Andal
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-800 mb-4">
          Merancang &amp; Memecah Denah Taman Gabungan
        </h2>

        <GemaDialogue expression={gemaExpr} title={gemaTitle} tone="sky">
          {gemaMsg}
        </GemaDialogue>
      </div>

      {/* Tab Pemilih 2 Denah Taman */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => handleSwitchPlan(1)}
          aria-pressed={activePlan === 1}
          className={`p-4 min-h-[72px] rounded-2xl border-2 text-left transition-colors flex items-center justify-between gap-2 ${
            activePlan === 1
              ? 'bg-emerald-50 border-emerald-500'
              : 'bg-white border-slate-200 hover:border-emerald-300'
          }`}
        >
          <div>
            <div className="font-display font-extrabold text-emerald-950">
              🌿 Denah 1: Taman Bentuk L
            </div>
            <div className="text-xs text-emerald-800 mt-0.5">
              2 sisi tersembunyi (?) · 3 strategi potong/bingkai
            </div>
          </div>
          <span
            className={`px-2.5 py-1 rounded-lg text-xs font-extrabold shrink-0 ${
              d1.solved
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-200 text-slate-600'
            }`}
          >
            {d1.solved ? '✓ Selesai' : 'Belum'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleSwitchPlan(2)}
          aria-pressed={activePlan === 2}
          className={`p-4 min-h-[72px] rounded-2xl border-2 text-left transition-colors flex items-center justify-between gap-2 ${
            activePlan === 2
              ? 'bg-sky-50 border-sky-500'
              : 'bg-white border-slate-200 hover:border-sky-300'
          }`}
        >
          <div>
            <div className="font-display font-extrabold text-slate-800">
              🏡 Denah 2: Taman Gazebo (Rumah)
            </div>
            <div className="text-xs text-slate-600 mt-0.5">
              1 sisi tersembunyi (?) · 2 strategi potong/bingkai
            </div>
          </div>
          <span
            className={`px-2.5 py-1 rounded-lg text-xs font-extrabold shrink-0 ${
              d2.solved
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-200 text-slate-600'
            }`}
          >
            {d2.solved ? '✓ Selesai' : 'Belum'}
          </span>
        </button>
      </div>

      {/* Workspace Lab Dekomposisi */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Kiri: Kanvas SVG Denah */}
        <div className="lg:col-span-6 bg-white rounded-3xl shadow-sm border border-slate-200 p-5 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="font-display font-extrabold text-lg text-slate-800">
              {activePlan === 1
                ? 'Denah 1: Taman Bentuk L'
                : 'Denah 2: Taman Gazebo (Rumah)'}
            </h3>
            <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold">
              Mode: {toolBadgeLabel}
            </span>
          </div>

          <div className="flex-1 flex items-center justify-center bg-slate-50 rounded-2xl border-2 border-slate-200 p-3">
            <svg
              viewBox="0 0 420 330"
              className="w-full h-auto max-h-[340px] select-none"
              role="img"
              aria-label={
                activePlan === 1
                  ? 'Denah taman bentuk L dengan mode ' + toolBadgeLabel
                  : 'Denah taman gazebo bentuk rumah dengan mode ' +
                    toolBadgeLabel
              }
            >
              {activePlan === 1 &&
                (() => {
                  const s = 28;
                  const ox = 60;
                  const oy = 40;
                  const x = (v: number) => ox + v * s;
                  const y = (v: number) => oy + v * s;
                  const hs = d1.hiddenSolved;
                  const tool = d1.tool;
                  return (
                    <>
                      {tool === 'none' && (
                        <polygon
                          points={`${x(0)},${y(0)} ${x(4)},${y(0)} ${x(4)},${y(5)} ${x(10)},${y(5)} ${x(10)},${y(8)} ${x(0)},${y(8)}`}
                          fill="#10b981"
                          fillOpacity="0.28"
                          stroke="#047857"
                          strokeWidth="3"
                        />
                      )}
                      {tool === 'horiz' && (
                        <>
                          <rect
                            x={x(0)}
                            y={y(0)}
                            width={4 * s}
                            height={5 * s}
                            fill="#0ea5e9"
                            fillOpacity="0.4"
                            stroke="#0369a1"
                            strokeWidth="2.5"
                          />
                          <rect
                            x={x(0)}
                            y={y(5)}
                            width={10 * s}
                            height={3 * s}
                            fill="#10b981"
                            fillOpacity="0.4"
                            stroke="#047857"
                            strokeWidth="2.5"
                          />
                          <line
                            x1={x(0)}
                            y1={y(5)}
                            x2={x(4)}
                            y2={y(5)}
                            stroke="#dc2626"
                            strokeWidth="3"
                            strokeDasharray="6,4"
                          />
                          <text
                            x={x(2)}
                            y={y(2.7)}
                            textAnchor="middle"
                            fontSize="13"
                            fontWeight="800"
                            fill="#0369a1"
                          >
                            A (4×5)
                          </text>
                          <text
                            x={x(5)}
                            y={y(6.7)}
                            textAnchor="middle"
                            fontSize="13"
                            fontWeight="800"
                            fill="#047857"
                          >
                            B (10×3)
                          </text>
                        </>
                      )}
                      {tool === 'vert' && (
                        <>
                          <rect
                            x={x(0)}
                            y={y(0)}
                            width={4 * s}
                            height={8 * s}
                            fill="#8b5cf6"
                            fillOpacity="0.35"
                            stroke="#6d28d9"
                            strokeWidth="2.5"
                          />
                          <rect
                            x={x(4)}
                            y={y(5)}
                            width={6 * s}
                            height={3 * s}
                            fill="#f97316"
                            fillOpacity="0.4"
                            stroke="#c2410c"
                            strokeWidth="2.5"
                          />
                          <line
                            x1={x(4)}
                            y1={y(5)}
                            x2={x(4)}
                            y2={y(8)}
                            stroke="#dc2626"
                            strokeWidth="3"
                            strokeDasharray="6,4"
                          />
                          <text
                            x={x(2)}
                            y={y(4.2)}
                            textAnchor="middle"
                            fontSize="13"
                            fontWeight="800"
                            fill="#5b21b6"
                          >
                            A (4×8)
                          </text>
                          <text
                            x={x(7)}
                            y={y(6.7)}
                            textAnchor="middle"
                            fontSize="13"
                            fontWeight="800"
                            fill="#9a3412"
                          >
                            B (6×3)
                          </text>
                        </>
                      )}
                      {tool === 'box' && (
                        <>
                          <rect
                            x={x(0)}
                            y={y(0)}
                            width={10 * s}
                            height={8 * s}
                            fill="#10b981"
                            fillOpacity="0.22"
                            stroke="#047857"
                            strokeWidth="2.5"
                          />
                          <rect
                            x={x(4)}
                            y={y(0)}
                            width={6 * s}
                            height={5 * s}
                            fill="#f43f5e"
                            fillOpacity="0.2"
                            stroke="#e11d48"
                            strokeWidth="2.5"
                            strokeDasharray="6,4"
                          />
                          <line
                            x1={x(4)}
                            y1={y(0)}
                            x2={x(10)}
                            y2={y(5)}
                            stroke="#e11d48"
                            strokeOpacity="0.4"
                            strokeWidth="2"
                          />
                          <line
                            x1={x(10)}
                            y1={y(0)}
                            x2={x(4)}
                            y2={y(5)}
                            stroke="#e11d48"
                            strokeOpacity="0.4"
                            strokeWidth="2"
                          />
                          <text
                            x={x(7)}
                            y={y(2.7)}
                            textAnchor="middle"
                            fontSize="13"
                            fontWeight="800"
                            fill="#be123c"
                          >
                            Kosong (6×5)
                          </text>
                        </>
                      )}

                      {/* Label Sisi Diketahui */}
                      <text
                        x={x(2)}
                        y={y(0) - 10}
                        textAnchor="middle"
                        fontSize="13"
                        fontWeight="800"
                        fill="#1e293b"
                      >
                        4 m
                      </text>
                      <text
                        x={x(0) - 12}
                        y={y(4) + 4}
                        textAnchor="end"
                        fontSize="13"
                        fontWeight="800"
                        fill="#1e293b"
                      >
                        8 m
                      </text>
                      <text
                        x={x(5)}
                        y={y(8) + 22}
                        textAnchor="middle"
                        fontSize="13"
                        fontWeight="800"
                        fill="#1e293b"
                      >
                        10 m
                      </text>
                      <text
                        x={x(10) + 10}
                        y={y(6.5) + 4}
                        textAnchor="start"
                        fontSize="13"
                        fontWeight="800"
                        fill="#1e293b"
                      >
                        3 m
                      </text>
                      {/* Label Sisi Tersembunyi */}
                      <text
                        x={x(7)}
                        y={y(5) - 8}
                        textAnchor="middle"
                        fontSize="14"
                        fontWeight="900"
                        fill={hs ? '#16a34a' : '#dc2626'}
                      >
                        {hs ? '6 m' : '?₁'}
                      </text>
                      <text
                        x={x(4) + 10}
                        y={y(2.5) + 4}
                        textAnchor="start"
                        fontSize="14"
                        fontWeight="900"
                        fill={hs ? '#16a34a' : '#dc2626'}
                      >
                        {hs ? '5 m' : '?₂'}
                      </text>
                    </>
                  );
                })()}

              {activePlan === 2 &&
                (() => {
                  const s = 32;
                  const ox = 80;
                  const oy = 45;
                  const x = (v: number) => ox + v * s;
                  const y = (v: number) => oy + v * s;
                  const hs = d2.hiddenSolved;
                  const tool = d2.tool;
                  return (
                    <>
                      {tool === 'none' && (
                        <polygon
                          points={`${x(0)},${y(7)} ${x(8)},${y(7)} ${x(8)},${y(3)} ${x(4)},${y(0)} ${x(0)},${y(3)}`}
                          fill="#0ea5e9"
                          fillOpacity="0.28"
                          stroke="#0369a1"
                          strokeWidth="3"
                        />
                      )}
                      {tool === 'horiz' && (
                        <>
                          <rect
                            x={x(0)}
                            y={y(3)}
                            width={8 * s}
                            height={4 * s}
                            fill="#0ea5e9"
                            fillOpacity="0.38"
                            stroke="#0369a1"
                            strokeWidth="2.5"
                          />
                          <polygon
                            points={`${x(0)},${y(3)} ${x(8)},${y(3)} ${x(4)},${y(0)}`}
                            fill="#10b981"
                            fillOpacity="0.4"
                            stroke="#047857"
                            strokeWidth="2.5"
                          />
                          <line
                            x1={x(0)}
                            y1={y(3)}
                            x2={x(8)}
                            y2={y(3)}
                            stroke="#dc2626"
                            strokeWidth="3"
                            strokeDasharray="6,4"
                          />
                          <text
                            x={x(4)}
                            y={y(5.2)}
                            textAnchor="middle"
                            fontSize="13"
                            fontWeight="800"
                            fill="#0369a1"
                          >
                            Dinding (8×4)
                          </text>
                          <text
                            x={x(4)}
                            y={y(2.2)}
                            textAnchor="middle"
                            fontSize="12"
                            fontWeight="800"
                            fill="#047857"
                          >
                            Atap Segitiga
                          </text>
                        </>
                      )}
                      {tool === 'box' && (
                        <>
                          <rect
                            x={x(0)}
                            y={y(0)}
                            width={8 * s}
                            height={7 * s}
                            fill="#0ea5e9"
                            fillOpacity="0.22"
                            stroke="#0369a1"
                            strokeWidth="2.5"
                          />
                          <polygon
                            points={`${x(0)},${y(0)} ${x(4)},${y(0)} ${x(0)},${y(3)}`}
                            fill="#f43f5e"
                            fillOpacity="0.28"
                            stroke="#e11d48"
                            strokeWidth="2"
                            strokeDasharray="5,4"
                          />
                          <polygon
                            points={`${x(8)},${y(0)} ${x(4)},${y(0)} ${x(8)},${y(3)}`}
                            fill="#f43f5e"
                            fillOpacity="0.28"
                            stroke="#e11d48"
                            strokeWidth="2"
                            strokeDasharray="5,4"
                          />
                          <text
                            x={x(1.3)}
                            y={y(1.1)}
                            textAnchor="middle"
                            fontSize="11"
                            fontWeight="800"
                            fill="#be123c"
                          >
                            6 m²
                          </text>
                          <text
                            x={x(6.7)}
                            y={y(1.1)}
                            textAnchor="middle"
                            fontSize="11"
                            fontWeight="800"
                            fill="#be123c"
                          >
                            6 m²
                          </text>
                        </>
                      )}

                      {/* Garis tinggi atap */}
                      <line
                        x1={x(4)}
                        y1={y(0)}
                        x2={x(4)}
                        y2={y(3)}
                        stroke={hs ? '#16a34a' : '#dc2626'}
                        strokeWidth="2.5"
                        strokeDasharray="5,3"
                      />
                      <text
                        x={x(4) + 8}
                        y={y(1.6)}
                        fontSize="14"
                        fontWeight="900"
                        fill={hs ? '#16a34a' : '#dc2626'}
                      >
                        {hs ? '3 m' : '?'}
                      </text>
                      {/* Label sisi diketahui */}
                      <text
                        x={x(4)}
                        y={y(7) + 22}
                        textAnchor="middle"
                        fontSize="13"
                        fontWeight="800"
                        fill="#1e293b"
                      >
                        8 m
                      </text>
                      <text
                        x={x(0) - 10}
                        y={y(5) + 4}
                        textAnchor="end"
                        fontSize="13"
                        fontWeight="800"
                        fill="#1e293b"
                      >
                        4 m
                      </text>
                      {/* Garis tinggi total di kanan */}
                      <line
                        x1={x(8) + 22}
                        y1={y(0)}
                        x2={x(8) + 22}
                        y2={y(7)}
                        stroke="#64748b"
                        strokeWidth="2"
                      />
                      <text
                        x={x(8) + 30}
                        y={y(3.6)}
                        fontSize="13"
                        fontWeight="800"
                        fill="#475569"
                      >
                        7 m
                      </text>
                    </>
                  );
                })()}
            </svg>
          </div>
        </div>

        {/* Kanan: Panel 3 Langkah Interaktif */}
        <div className="lg:col-span-6 space-y-4">
          {/* Langkah 1: Temukan Sisi Tersembunyi */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-xs font-extrabold">
                Langkah 1 · Sisi Tersembunyi (?)
              </span>
              <span
                className={`text-xs font-extrabold ${
                  currentPlan.hiddenSolved
                    ? 'text-emerald-600'
                    : 'text-amber-700'
                }`}
              >
                {currentPlan.hiddenSolved ? '✓ Terbuka' : 'Belum'}
              </span>
            </div>

            {activePlan === 1 ? (
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="l09-d1-h1"
                      className="block text-xs font-bold text-slate-600 mb-1"
                    >
                      Sisi mendatar tengah (?₁)
                    </label>
                    <div className="flex items-center gap-1.5">
                      <input
                        id="l09-d1-h1"
                        type="number"
                        value={d1.hiddenSolved ? '6' : d1H1}
                        disabled={d1.hiddenSolved}
                        onChange={(e) => {
                          setD1H1(e.target.value);
                          setStep1Feedback('');
                        }}
                        placeholder="?"
                        className="w-full rounded-xl border-2 border-slate-200 px-3 py-2 font-mono font-bold text-sm outline-none focus:border-amber-500 disabled:bg-emerald-50/50"
                      />
                      <span className="text-xs font-bold text-slate-500">m</span>
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="l09-d1-h2"
                      className="block text-xs font-bold text-slate-600 mb-1"
                    >
                      Sisi tegak tengah (?₂)
                    </label>
                    <div className="flex items-center gap-1.5">
                      <input
                        id="l09-d1-h2"
                        type="number"
                        value={d1.hiddenSolved ? '5' : d1H2}
                        disabled={d1.hiddenSolved}
                        onChange={(e) => {
                          setD1H2(e.target.value);
                          setStep1Feedback('');
                        }}
                        placeholder="?"
                        className="w-full rounded-xl border-2 border-slate-200 px-3 py-2 font-mono font-bold text-sm outline-none focus:border-amber-500 disabled:bg-emerald-50/50"
                      />
                      <span className="text-xs font-bold text-slate-500">m</span>
                    </div>
                  </div>
                </div>
                {!d1.hiddenSolved && (
                  <button
                    type="button"
                    onClick={handleCheckHidden}
                    className="w-full py-2.5 min-h-[42px] rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-display font-extrabold text-sm shadow-xs transition-colors"
                  >
                    ✓ Cek Sisi Tersembunyi
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="l09-d2-h1"
                    className="block text-xs font-bold text-slate-600 mb-1"
                  >
                    Tinggi atap segitiga (?)
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      id="l09-d2-h1"
                      type="number"
                      value={d2.hiddenSolved ? '3' : d2H1}
                      disabled={d2.hiddenSolved}
                      onChange={(e) => {
                        setD2H1(e.target.value);
                        setStep1Feedback('');
                      }}
                      placeholder="?"
                      className="w-32 rounded-xl border-2 border-slate-200 px-3 py-2 font-mono font-bold text-sm outline-none focus:border-amber-500 disabled:bg-emerald-50/50"
                    />
                    <span className="text-xs font-bold text-slate-600">
                      m (Tinggi total 7 m, tinggi dinding 4 m)
                    </span>
                  </div>
                </div>
                {!d2.hiddenSolved && (
                  <button
                    type="button"
                    onClick={handleCheckHidden}
                    className="w-full py-2.5 min-h-[42px] rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-display font-extrabold text-sm shadow-xs transition-colors"
                  >
                    ✓ Cek Sisi Tersembunyi
                  </button>
                )}
              </div>
            )}

            {step1Feedback && (
              <div
                role="alert"
                className="p-3 rounded-xl text-xs sm:text-sm font-semibold bg-amber-50 border border-amber-200 text-amber-950"
              >
                💡 <strong>Petunjuk Gema:</strong> {step1Feedback}
              </div>
            )}
          </div>

          {/* Langkah 2: Pilih Strategi Alat Potong / Bingkai */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-5 space-y-3">
            <span className="inline-block px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-900 text-xs font-extrabold">
              Langkah 2 · Pilih Strategi Alat Potong / Bingkai
            </span>
            <p className="text-xs text-slate-600">
              Klik alat di bawah untuk melihat garis bantu &amp; warna pemecahan
              pada denah!
            </p>

            {activePlan === 1 ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(
                  [
                    {
                      id: 'horiz',
                      label: '✂️ Potong Horizontal',
                      sub: 'Atas (4×5) + Bawah (10×3)',
                    },
                    {
                      id: 'vert',
                      label: '✂️ Potong Vertikal',
                      sub: 'Kiri (4×8) + Kanan (6×3)',
                    },
                    {
                      id: 'box',
                      label: '📦 Bingkai Kurang',
                      sub: 'Besar (10×8) − Kosong (6×5)',
                    },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleSelectTool(t.id)}
                    aria-pressed={d1.tool === t.id}
                    className={`p-2.5 min-h-[56px] rounded-xl border-2 text-left transition-colors ${
                      d1.tool === t.id
                        ? 'bg-indigo-50 border-indigo-500 text-indigo-950'
                        : 'bg-slate-50 border-slate-200 hover:border-indigo-300 text-slate-700'
                    }`}
                  >
                    <div className="font-display font-extrabold text-xs">
                      {t.label}
                    </div>
                    <div className="text-[11px] opacity-85 mt-0.5">{t.sub}</div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(
                  [
                    {
                      id: 'horiz',
                      label: '✂️ Potong Horizontal',
                      sub: 'Persegi Panjang (8×4) + Segitiga',
                    },
                    {
                      id: 'box',
                      label: '📦 Bingkai Kurang',
                      sub: 'Bingkai (8×7) − 2 Pojok Kosong',
                    },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleSelectTool(t.id)}
                    aria-pressed={d2.tool === t.id}
                    className={`p-2.5 min-h-[56px] rounded-xl border-2 text-left transition-colors ${
                      d2.tool === t.id
                        ? 'bg-indigo-50 border-indigo-500 text-indigo-950'
                        : 'bg-slate-50 border-slate-200 hover:border-indigo-300 text-slate-700'
                    }`}
                  >
                    <div className="font-display font-extrabold text-xs">
                      {t.label}
                    </div>
                    <div className="text-[11px] opacity-85 mt-0.5">{t.sub}</div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Langkah 3: Kalkulator Parsial per Warna */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-5 space-y-3">
            <span className="inline-block px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 text-xs font-extrabold">
              Langkah 3 · Kalkulator Parsial per Warna
            </span>

            {!currentPlan.hiddenSolved || currentPlan.tool === 'none' ? (
              <p className="text-xs text-slate-500 italic">
                Selesaikan Langkah 1 dan pilih alat di Langkah 2 untuk
                mengaktifkan kalkulator parsial.
              </p>
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-end">
                  <div>
                    <label
                      htmlFor="l09-calc-1"
                      className="block text-[11px] font-bold text-slate-600 mb-1"
                    >
                      {lbl1}
                    </label>
                    <input
                      id="l09-calc-1"
                      type="number"
                      value={calc1}
                      onChange={(e) => {
                        setCalc1(e.target.value);
                        setStep3Feedback(null);
                      }}
                      placeholder="m²"
                      className="w-full rounded-xl border-2 border-slate-200 px-3 py-2 font-mono font-bold text-sm outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="l09-calc-2"
                      className="block text-[11px] font-bold text-slate-600 mb-1"
                    >
                      {opSymbol} {lbl2}
                    </label>
                    <input
                      id="l09-calc-2"
                      type="number"
                      value={calc2}
                      onChange={(e) => {
                        setCalc2(e.target.value);
                        setStep3Feedback(null);
                      }}
                      placeholder="m²"
                      className="w-full rounded-xl border-2 border-slate-200 px-3 py-2 font-mono font-bold text-sm outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="l09-calc-tot"
                      className="block text-[11px] font-bold text-emerald-700 mb-1"
                    >
                      = Total Luas (m²)
                    </label>
                    <input
                      id="l09-calc-tot"
                      type="number"
                      value={calcTot}
                      onChange={(e) => {
                        setCalcTot(e.target.value);
                        setStep3Feedback(null);
                      }}
                      placeholder="Total"
                      className="w-full rounded-xl border-2 border-emerald-300 bg-emerald-50/50 px-3 py-2 font-mono font-black text-sm outline-none focus:border-emerald-600"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCheckCalc}
                  className="w-full py-2.5 min-h-[42px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-extrabold text-sm shadow-xs transition-colors"
                >
                  ✓ Cek Hitungan Luas Total
                </button>
              </div>
            )}

            {step3Feedback && (
              <div
                role="status"
                className={`p-3 rounded-xl text-xs sm:text-sm font-semibold border ${
                  step3Feedback.ok
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-rose-50 border-rose-200 text-rose-900'
                }`}
              >
                {step3Feedback.text}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Kartu Refleksi Mini L-09 */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl shadow-sm border-2 border-amber-200 p-6 space-y-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl" aria-hidden="true">
            💡
          </span>
          <h3 className="text-xl font-display font-extrabold text-amber-950">
            Kartu Refleksi Mini — &ldquo;Aha! Ternyata...&rdquo;
          </h3>
        </div>
        <div className="bg-white rounded-2xl border border-amber-200 p-3.5 space-y-2">
          <div className="text-sm font-semibold text-slate-600 italic">
            &ldquo;Aha! Ternyata untuk menghitung luas bangun gabungan yang
            bentuknya rumit, aku bisa...&rdquo;
          </div>
          <textarea
            rows={2}
            value={reflectionText}
            onChange={(e) => {
              setReflectionText(e.target.value);
              if (completeError) setCompleteError('');
            }}
            placeholder="Tuliskan strategi favoritmu (memotong menjadi bangun dasar atau membungkus lalu mengurangi)..."
            className="w-full rounded-xl border border-slate-200 focus:border-amber-500 p-2.5 text-sm sm:text-base outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2.5">
          {MOODS.map((m) => {
            const active = reflectionMood === m.label;
            return (
              <button
                key={m.label}
                type="button"
                onClick={() => {
                  onPlayPop();
                  onUpdateMood(m.label);
                  setCompleteError('');
                }}
                aria-pressed={active}
                className={`px-4 py-2.5 min-h-[44px] rounded-xl border-2 font-bold text-sm transition-all ${
                  active
                    ? 'bg-emerald-100 border-emerald-500 text-emerald-950 ring-2 ring-emerald-200'
                    : 'bg-white border-amber-200 hover:border-emerald-400 text-slate-700'
                }`}
              >
                {m.icon} {m.label}
              </button>
            );
          })}
        </div>

        {completeError && (
          <div
            role="alert"
            className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-semibold"
          >
            ⚠️ {completeError}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={onBack}
            className="px-5 py-3 min-h-[44px] rounded-2xl bg-white hover:bg-slate-100 text-slate-700 font-bold text-sm border border-slate-200 transition-colors flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke L-08</span>
          </button>

          <button
            type="button"
            onClick={handleComplete}
            className="px-6 py-3.5 min-h-[46px] rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-extrabold text-sm sm:text-base shadow-md hover:shadow-lg transition-all flex items-center gap-2"
          >
            <Trophy className="w-5 h-5" aria-hidden="true" />
            <span>
              {completed
                ? 'Simpan Refleksi & Buka L-10'
                : 'Selesaikan L-09 & Buka L-10'}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
