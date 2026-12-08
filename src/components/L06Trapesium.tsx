import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Award, CheckCircle2, Play, RotateCcw } from 'lucide-react';
import { MoodOption } from '../types/gemar';
import { GemaDialogue } from './GemaMascot';

interface L06TrapesiumProps {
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
  onSwitchMode: (mode: 1 | 2) => void;
  onChangePct: (pct: number) => void;
  onUpdateFormulaSlots: (slots: (string | null)[]) => void;
  onFormulaSolved: () => void;
  onSelectJustification: (opt: string, isCorrect: boolean) => void;
  onUpdateMood: (mood: MoodOption) => void;
  onComplete: (reflectionText: string, mood: MoodOption) => void;
  onBack: () => void;
  onPlayPop: () => void;
  onPlaySuccess: () => void;
  onPlayError: () => void;
}

const SYMBOLS = [
  { val: '½', label: '½', cls: 'bg-amber-100 hover:bg-amber-200 text-amber-900 border-amber-300' },
  { val: '(a + b)', label: '(a + b)', cls: 'bg-emerald-100 hover:bg-emerald-200 text-emerald-900 border-emerald-300' },
  { val: 't', label: 't', cls: 'bg-rose-100 hover:bg-rose-200 text-rose-900 border-rose-300' },
  { val: '(a × b)', label: '(a × b)', cls: 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300' },
];

const JUSTIFICATIONS = [
  {
    opt: 'A',
    text: 'A. Karena pada kedua pembuktian, sisi a dan b bersambung lurus membentuk panjang alas total jajar genjang baru (a + b = 12).',
  },
  {
    opt: 'B',
    text: 'B. Karena sisi a dan b adalah sisi miring trapesium yang harus dihitung kelilingnya.',
  },
  {
    opt: 'C',
    text: 'C. Karena tinggi trapesium selalu sama dengan hasil penjumlahan a dan b.',
  },
];

const MOODS: { label: Exclude<MoodOption, ''>; icon: string }[] = [
  { label: 'Paham Banget', icon: '😄' },
  { label: 'Lumayan Paham', icon: '🙂' },
  { label: 'Masih Agak Bingung', icon: '🤔' },
];

export const L06Trapesium: React.FC<L06TrapesiumProps> = ({
  activeMode,
  mode1Done,
  mode2Done,
  pct,
  formulaSlots,
  formulaSolved,
  justChoice,
  justSolved,
  reflectionText: initialReflectionText,
  reflectionMood,
  completed,
  onSwitchMode,
  onChangePct,
  onUpdateFormulaSlots,
  onFormulaSolved,
  onSelectJustification,
  onUpdateMood,
  onComplete,
  onBack,
  onPlayPop,
  onPlaySuccess,
  onPlayError,
}) => {
  const [reflectionText, setReflectionText] = useState(initialReflectionText);
  const [completeError, setCompleteError] = useState('');
  const [formulaFeedback, setFormulaFeedback] = useState<{
    type: 'success' | 'error' | 'warn';
    text: string;
  } | null>(
    formulaSolved
      ? {
          type: 'success',
          text: 'Tepat sekali! Luas Trapesium = ½ × (a + b) × t.',
        }
      : null
  );

  const animTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (animTimerRef.current !== null) {
        window.clearInterval(animTimerRef.current);
      }
    };
  }, []);

  const stopAnim = () => {
    if (animTimerRef.current !== null) {
      window.clearInterval(animTimerRef.current);
      animTimerRef.current = null;
    }
  };

  const handleSwitchMode = (mode: 1 | 2) => {
    stopAnim();
    onPlayPop();
    onSwitchMode(mode);
  };

  const handleAnimate = () => {
    stopAnim();
    let v = pct === 100 ? 0 : pct;
    onPlayPop();
    animTimerRef.current = window.setInterval(() => {
      v += 4;
      if (v >= 100) {
        v = 100;
        stopAnim();
        onPlaySuccess();
      }
      onChangePct(v);
    }, 24);
  };

  const handlePickSymbol = (sym: string) => {
    onPlayPop();
    const idx = formulaSlots.findIndex((s) => s === null);
    if (idx === -1) return;
    const next = [...formulaSlots];
    next[idx] = sym;
    onUpdateFormulaSlots(next);
  };

  const handleClearSlot = (idx: number) => {
    onPlayPop();
    const next = [...formulaSlots];
    next[idx] = null;
    onUpdateFormulaSlots(next);
  };

  const handleResetFormula = () => {
    onPlayPop();
    onUpdateFormulaSlots([null, null, null]);
    setFormulaFeedback(null);
  };

  const handleCheckFormula = () => {
    const [s0, s1, s2] = formulaSlots;
    if (!s0 || !s1 || !s2) {
      onPlayError();
      setFormulaFeedback({
        type: 'warn',
        text: 'Isi ketiga kotak rumus terlebih dahulu ya!',
      });
      return;
    }
    const set = [s0, s1, s2];
    if (set.includes('½') && set.includes('(a + b)') && set.includes('t')) {
      onPlaySuccess();
      onFormulaSolved();
      setCompleteError('');
      setFormulaFeedback({
        type: 'success',
        text: 'Tepat sekali! Luas Trapesium = ½ × (a + b) × t.',
      });
    } else {
      onPlayError();
      setFormulaFeedback({
        type: 'error',
        text: 'Hampir tepat! Pastikan sisi sejajar dijumlahkan (a + b), lalu dikali ½ dan tinggi t.',
      });
    }
  };

  const handleSelectJust = (opt: string) => {
    onPlayPop();
    const isCorrect = opt === 'A';
    if (isCorrect) {
      onPlaySuccess();
      setCompleteError('');
    } else {
      onPlayError();
    }
    onSelectJustification(opt, isCorrect);
  };

  const handleComplete = () => {
    const trimmed = reflectionText.trim();
    if (!mode1Done || !mode2Done) {
      onPlayError();
      setCompleteError(
        'Coba dulu kedua Mode Pembuktian (Mode 1 dan Mode 2) sampai 100% ya!'
      );
      return;
    }
    if (!formulaSolved || !justSolved) {
      onPlayError();
      setCompleteError(
        'Selesaikan Aktivitas 1 (Rumus) dan Aktivitas 2 (Justifikasi) sampai benar dulu ya!'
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

  // Konfigurasi SVG Grid 16x6
  const cell = 32;
  const ox = 26;
  const oy = 26;
  const cols = 16;
  const rows = 6;
  const x = (g: number) => ox + g * cell;
  const y = (g: number) => oy + g * cell;
  const angle = (pct / 100) * 180;
  const Mx = x(8);
  const My = y(3);

  const pts = `${x(1)},${y(5)} ${x(9)},${y(5)} ${x(7)},${y(1)} ${x(3)},${y(1)}`;
  const botPts = `${x(1)},${y(5)} ${x(9)},${y(5)} ${x(8)},${y(3)} ${x(2)},${y(3)}`;
  const topPts = `${x(2)},${y(3)} ${x(8)},${y(3)} ${x(7)},${y(1)} ${x(3)},${y(1)}`;

  return (
    <section className="space-y-6 animate-pop">
      <div className="bg-white rounded-3xl shadow-sm border border-emerald-200/80 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
          <span className="font-extrabold text-teal-800">
            L-06 · Konstruksi Trapesium (Generalize &amp; Justify)
          </span>
          <span className="font-bold text-amber-800">
            🏅 Target Lencana: Perakit Trapesium
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-800 mb-4">
          Dua Cara Membuktikan Luas Trapesium
        </h2>

        <GemaDialogue
          expression={completed ? 'celebrate' : 'friendly'}
          title="Gema · Lab Trapesium"
          tone="emerald"
        >
          {completed
            ? 'Keren, Perakit Trapesium! Kamu sudah menguasai dua cara membuktikan luas trapesium. Yuk lanjut ke Pos L-07!'
            : 'Coba kedua Mode Pembuktian (Mode 1 dan Mode 2) sampai 100%, lalu bandingkan mengapa a dan b dijumlahkan!'}
        </GemaDialogue>
      </div>

      {/* Kanvas 2 Mode Pembuktian Trapesium */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleSwitchMode(1)}
            className={`p-4 rounded-2xl border-2 text-left transition-colors flex items-center justify-between gap-2 ${
              activeMode === 1
                ? 'bg-emerald-50 border-emerald-500'
                : 'bg-white border-slate-200 hover:border-emerald-300'
            }`}
          >
            <div>
              <div className="font-display font-extrabold text-emerald-950">
                Mode 1: Duplikat &amp; Putar 180°
              </div>
              <div className="text-xs text-emerald-800 mt-0.5">
                Gabungkan 2 trapesium jadi jajar genjang besar
              </div>
            </div>
            <span
              className={`px-2.5 py-1 rounded-lg text-xs font-extrabold shrink-0 ${
                mode1Done
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-200 text-slate-600'
              }`}
            >
              {mode1Done ? '✓ Dicoba' : 'Belum'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSwitchMode(2)}
            className={`p-4 rounded-2xl border-2 text-left transition-colors flex items-center justify-between gap-2 ${
              activeMode === 2
                ? 'bg-sky-50 border-sky-500'
                : 'bg-white border-slate-200 hover:border-sky-300'
            }`}
          >
            <div>
              <div className="font-display font-extrabold text-slate-800">
                Mode 2: Potong Setengah Tinggi
              </div>
              <div className="text-xs text-slate-600 mt-0.5">
                Potong di ½t lalu putar bagian atas ke kanan
              </div>
            </div>
            <span
              className={`px-2.5 py-1 rounded-lg text-xs font-extrabold shrink-0 ${
                mode2Done
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-200 text-slate-600'
              }`}
            >
              {mode2Done ? '✓ Dicoba' : 'Belum'}
            </span>
          </button>
        </div>

        {/* Legenda Warna Kontras */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-bold bg-slate-50 py-2.5 px-4 rounded-2xl border border-slate-200">
          <span className="flex items-center gap-1.5 text-emerald-700">
            <span className="w-4 h-1.5 rounded bg-emerald-600 inline-block" />
            Sisi Atas (a) = 4
          </span>
          <span className="flex items-center gap-1.5 text-blue-700">
            <span className="w-4 h-1.5 rounded bg-blue-600 inline-block" />
            Sisi Bawah (b) = 8
          </span>
          <span className="flex items-center gap-1.5 text-rose-700">
            <span className="w-4 h-1 border-b-2 border-dashed border-rose-600 inline-block" />
            Tinggi (t) = 4
          </span>
          <span className="px-3 py-0.5 rounded-lg bg-amber-100 text-amber-950 font-mono tabular-nums">
            Luas Trapesium = 24 satuan²
          </span>
        </div>

        {/* SVG Kanvas Trapesium */}
        <div className="w-full overflow-hidden rounded-2xl bg-slate-50 border-2 border-slate-200 p-2 sm:p-4">
          <svg
            viewBox="0 0 580 230"
            className="w-full h-auto max-h-[320px]"
            role="img"
            aria-label={`Simulasi trapesium Mode ${activeMode} dengan sisi atas 4, sisi bawah 8, tinggi 4, pada posisi ${pct} persen`}
          >
            {Array.from({ length: cols + 1 }).map((_, c) => (
              <line
                key={`v-${c}`}
                x1={ox + c * cell}
                y1={oy}
                x2={ox + c * cell}
                y2={oy + rows * cell}
                stroke="#e2e8f0"
                strokeWidth="1"
              />
            ))}
            {Array.from({ length: rows + 1 }).map((_, r) => (
              <line
                key={`h-${r}`}
                x1={ox}
                y1={oy + r * cell}
                x2={ox + cols * cell}
                y2={oy + r * cell}
                stroke="#e2e8f0"
                strokeWidth="1"
              />
            ))}

            {activeMode === 1 ? (
              <>
                {pct > 0 && (
                  <g transform={`rotate(${angle} ${Mx} ${My})`}>
                    <polygon
                      points={pts}
                      fill="#f59e0b"
                      fillOpacity="0.45"
                      stroke="#d97706"
                      strokeWidth="2.2"
                    />
                    <line
                      x1={x(3)}
                      y1={y(1)}
                      x2={x(7)}
                      y2={y(1)}
                      stroke="#16a34a"
                      strokeWidth="4"
                    />
                  </g>
                )}
                <polygon
                  points={pts}
                  fill="#14b8a6"
                  fillOpacity="0.38"
                  stroke="#0f766e"
                  strokeWidth="2.5"
                />
                <line
                  x1={x(3)}
                  y1={y(1)}
                  x2={x(7)}
                  y2={y(1)}
                  stroke="#16a34a"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <line
                  x1={x(1)}
                  y1={y(5)}
                  x2={x(9)}
                  y2={y(5)}
                  stroke="#2563eb"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <line
                  x1={x(3)}
                  y1={y(1)}
                  x2={x(3)}
                  y2={y(5)}
                  stroke="#dc2626"
                  strokeWidth="2.5"
                  strokeDasharray="6,4"
                />
                <rect
                  x={x(3)}
                  y={y(5) - 11}
                  width="11"
                  height="11"
                  fill="none"
                  stroke="#dc2626"
                  strokeWidth="2"
                />
                <text
                  x={x(5)}
                  y={y(1) - 7}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="800"
                  fill="#15803d"
                >
                  a = 4
                </text>
                <text
                  x={x(5)}
                  y={y(5) + 19}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="800"
                  fill="#1d4ed8"
                >
                  b = 8
                </text>
                <text
                  x={x(3) + 7}
                  y={y(3) + 4}
                  fontSize="12"
                  fontWeight="800"
                  fill="#dc2626"
                >
                  t = 4
                </text>
                {pct === 100 && (
                  <text
                    x={x(11)}
                    y={y(5) + 19}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="800"
                    fill="#15803d"
                  >
                    + a = 4 (Total 12)
                  </text>
                )}
                <circle
                  cx={Mx}
                  cy={My}
                  r="5"
                  fill="#6366f1"
                  stroke="#fff"
                  strokeWidth="2"
                />
              </>
            ) : (
              <>
                <polygon
                  points={botPts}
                  fill="#14b8a6"
                  fillOpacity="0.4"
                  stroke="#0f766e"
                  strokeWidth="2.5"
                />
                <line
                  x1={x(1)}
                  y1={y(5)}
                  x2={x(9)}
                  y2={y(5)}
                  stroke="#2563eb"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <g transform={`rotate(${angle} ${Mx} ${My})`}>
                  <polygon
                    points={topPts}
                    fill="#f59e0b"
                    fillOpacity="0.48"
                    stroke="#d97706"
                    strokeWidth="2.2"
                  />
                  <line
                    x1={x(3)}
                    y1={y(1)}
                    x2={x(7)}
                    y2={y(1)}
                    stroke="#16a34a"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </g>
                <line
                  x1={x(1.5)}
                  y1={y(3)}
                  x2={x(8.5)}
                  y2={y(3)}
                  stroke="#dc2626"
                  strokeWidth="2"
                  strokeDasharray="5,4"
                />
                <line
                  x1={x(3)}
                  y1={y(3)}
                  x2={x(3)}
                  y2={y(5)}
                  stroke="#dc2626"
                  strokeWidth="2.5"
                  strokeDasharray="5,3"
                />
                <text
                  x={x(3) + 6}
                  y={y(4) + 4}
                  fontSize="11"
                  fontWeight="800"
                  fill="#dc2626"
                >
                  ½t = 2
                </text>
                <text
                  x={x(5)}
                  y={y(5) + 19}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="800"
                  fill="#1d4ed8"
                >
                  b = 8
                </text>
                {pct === 100 ? (
                  <text
                    x={x(11)}
                    y={y(5) + 19}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="800"
                    fill="#15803d"
                  >
                    + a = 4 (Total 12)
                  </text>
                ) : (
                  <text
                    x={x(5)}
                    y={y(1) - 7}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="800"
                    fill="#15803d"
                  >
                    a = 4
                  </text>
                )}
                <circle
                  cx={Mx}
                  cy={My}
                  r="5"
                  fill="#6366f1"
                  stroke="#fff"
                  strokeWidth="2"
                />
              </>
            )}
          </svg>
        </div>

        {/* Slider Animasi Mode Aktif */}
        <div className="p-4 rounded-2xl bg-indigo-50/80 border-2 border-indigo-200 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="l06-slider"
              className="font-display font-extrabold text-indigo-950 text-sm sm:text-base"
            >
              {activeMode === 1
                ? '🔄 Animasi Mode 1: Duplikat & Putar 180°'
                : '✂️ Animasi Mode 2: Potong Setengah Tinggi (½t)'}
            </label>
            <span className="px-2.5 py-0.5 rounded-lg bg-indigo-600 text-white font-mono text-xs font-extrabold tabular-nums">
              {pct}%
            </span>
          </div>
          <input
            id="l06-slider"
            type="range"
            min={0}
            max={100}
            value={pct}
            onChange={(e) => {
              stopAnim();
              onChangePct(parseInt(e.target.value, 10));
            }}
            className="w-full gemar-slider gemar-slider-indigo"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs sm:text-sm text-indigo-900 font-semibold">
              {pct === 100
                ? activeMode === 1
                  ? '✨ Presisi! Jajar genjang besar: alas (a+b) = 12, tinggi = 4, Luas = 48 → 1 trapesium = 24 satuan²!'
                  : '✨ Presisi! Jajar genjang baru: alas (a+b) = 12, tinggi ½t = 2, Luas = 12 × 2 = 24 satuan²!'
                : 'Geser slider hingga 100% untuk melihat jajar genjang terbentuk presisi!'}
            </p>
            <button
              type="button"
              onClick={handleAnimate}
              className="px-3.5 py-1.5 min-h-[36px] rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold shadow-xs transition-colors flex items-center gap-1"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Jalankan Animasi</span>
            </button>
          </div>
        </div>
      </div>

      {/* Aktivitas Penalaran L-06 */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 space-y-6">
        <div className="space-y-4">
          <div>
            <div className="text-xs font-extrabold text-indigo-700 mb-1">
              Aktivitas 1 · Susun Rumus Trapesium
            </div>
            <h3 className="text-xl font-display font-extrabold text-slate-800">
              Susun rumus luas trapesium dari hasil kedua pembuktian!
            </h3>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-4">
            <span className="font-display font-extrabold text-lg sm:text-xl text-slate-700">
              L =
            </span>
            {formulaSlots.map((val, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && (
                  <span className="font-display font-extrabold text-xl text-slate-400">
                    ×
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => handleClearSlot(idx)}
                  aria-label={`Kotak rumus trapesium ${idx + 1}: ${val || 'kosong'}`}
                  className={`${idx === 1 ? 'w-24' : 'w-16'} h-14 rounded-2xl border-2 font-mono font-extrabold text-lg flex items-center justify-center shadow-xs transition-colors ${
                    val
                      ? 'bg-indigo-100 border-solid border-indigo-500 text-indigo-900 hover:bg-indigo-200'
                      : 'border-dashed border-indigo-300 bg-white text-indigo-500 hover:bg-indigo-50'
                  }`}
                >
                  {val || '?'}
                </button>
              </React.Fragment>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {SYMBOLS.map((sym) => (
              <button
                key={sym.val}
                type="button"
                onClick={() => handlePickSymbol(sym.val)}
                className={`px-5 py-2.5 min-h-[44px] rounded-2xl font-display font-extrabold text-base border-2 shadow-xs active:scale-95 transition-transform ${sym.cls}`}
              >
                {sym.label}
              </button>
            ))}
          </div>

          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={handleResetFormula}
              className="px-4 py-2.5 min-h-[42px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Ulangi</span>
            </button>
            <button
              type="button"
              onClick={handleCheckFormula}
              className="px-6 py-2.5 min-h-[42px] rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-display font-extrabold text-sm shadow-xs transition-colors flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Cek Rumus</span>
            </button>
          </div>

          {formulaFeedback && (
            <div
              role="status"
              className={`p-3.5 rounded-2xl text-sm font-semibold border ${
                formulaFeedback.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : formulaFeedback.type === 'warn'
                    ? 'bg-amber-50 border-amber-200 text-amber-900'
                    : 'bg-rose-50 border-rose-200 text-rose-900'
              }`}
            >
              {formulaFeedback.type === 'success' ? '🎉 ' : '🤔 '}
              {formulaFeedback.text}
            </div>
          )}
        </div>

        <hr className="border-slate-100" />

        <div className="space-y-3">
          <div className="text-xs font-extrabold text-emerald-700">
            Aktivitas 2 · Bandingkan Dua Bukti
          </div>
          <h3 className="text-lg font-display font-extrabold text-slate-800">
            Bandingkan Mode 1 dan Mode 2. Mengapa sisi sejajar <em>a</em> dan{' '}
            <em>b</em> harus dijumlahkan terlebih dahulu?
          </h3>
          <div className="grid grid-cols-1 gap-2.5">
            {JUSTIFICATIONS.map((item) => {
              const active = justChoice === item.opt;
              const isCorrect = item.opt === 'A';
              return (
                <button
                  key={item.opt}
                  type="button"
                  onClick={() => handleSelectJust(item.opt)}
                  aria-pressed={active}
                  className={`p-3.5 min-h-[48px] rounded-2xl border-2 text-left text-sm font-semibold transition-colors ${
                    active
                      ? isCorrect
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                        : 'border-rose-400 bg-rose-50 text-rose-950'
                      : 'border-slate-200 hover:border-emerald-400 bg-slate-50 text-slate-700'
                  }`}
                >
                  {item.text}
                </button>
              );
            })}
          </div>
          {justChoice && (
            <div
              role="status"
              className={`p-3.5 rounded-2xl text-sm font-semibold border ${
                justSolved
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-rose-50 border-rose-200 text-rose-900'
              }`}
            >
              {justSolved
                ? '🎉 Tepat sekali! Penalaranmu sudah sangat kuat dan sesuai dengan bukti visual!'
                : '🤔 Belum tepat. Coba amati kembali animasi pembuktian di atas ya!'}
            </div>
          )}
        </div>
      </div>

      {/* Kartu Refleksi Mini L-06 */}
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
            &ldquo;Aha! Ternyata luas trapesium bisa ditemukan dari bentuk jajar
            genjang karena...&rdquo;
          </div>
          <textarea
            rows={2}
            value={reflectionText}
            onChange={(e) => {
              setReflectionText(e.target.value);
              if (completeError) setCompleteError('');
            }}
            placeholder="Tuliskan kesimpulanmu di sini..."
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
            <span>Kembali ke L-05</span>
          </button>

          <button
            type="button"
            onClick={handleComplete}
            className="px-6 py-3.5 min-h-[46px] rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-extrabold text-sm sm:text-base shadow-md hover:shadow-lg transition-all flex items-center gap-2"
          >
            <Award className="w-5 h-5" aria-hidden="true" />
            <span>Simpan Refleksi &amp; Buka L-07</span>
          </button>
        </div>
      </div>
    </section>
  );
};
