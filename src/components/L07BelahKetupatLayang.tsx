import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ClipboardList, Package, Play, Trophy } from 'lucide-react';
import { MoodOption } from '../types/gemar';
import { GemaDialogue } from './GemaMascot';

interface L07BelahKetupatLayangProps {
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
  onSwitchShape: (shape: 'rhombus' | 'kite') => void;
  onToggleWrap: () => void;
  onChangePackPct: (pct: number) => void;
  onEnsureWrappedForAnim: () => void;
  onSelectJustification: (opt: string, isCorrect: boolean) => void;
  onUpdateMood: (mood: MoodOption) => void;
  onComplete: (reflectionText: string, mood: MoodOption) => void;
  onOpenSummary: () => void;
  onBack: () => void;
  onPlayPop: () => void;
  onPlaySuccess: () => void;
  onPlayError: () => void;
}

const JUSTIFICATIONS = [
  {
    opt: 'A',
    text: 'A. Karena kedua bangun sama-sama memiliki diagonal yang saling tegak lurus, sehingga 4 potongan segitiga siku-sikunya selalu mengisi tepat setengah dari bingkai persegi panjang (d₁ × d₂).',
  },
  {
    opt: 'B',
    text: 'B. Karena belah ketupat dan layang-layang selalu punya 4 sisi yang sama panjang.',
  },
  {
    opt: 'C',
    text: 'C. Karena luas bangun datar tidak pernah bergantung pada diagonalnya.',
  },
];

const MOODS: { label: Exclude<MoodOption, ''>; icon: string }[] = [
  { label: 'Paham Banget', icon: '😄' },
  { label: 'Lumayan Paham', icon: '🙂' },
  { label: 'Masih Agak Bingung', icon: '🤔' },
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export const L07BelahKetupatLayang: React.FC<L07BelahKetupatLayangProps> = ({
  shape,
  wrapped,
  packPct,
  rhombusDone,
  kiteDone,
  justChoice,
  justSolved,
  reflectionText: initialReflectionText,
  reflectionMood,
  completed,
  onSwitchShape,
  onToggleWrap,
  onChangePackPct,
  onEnsureWrappedForAnim,
  onSelectJustification,
  onUpdateMood,
  onComplete,
  onOpenSummary,
  onBack,
  onPlayPop,
  onPlaySuccess,
  onPlayError,
}) => {
  const [reflectionText, setReflectionText] = useState(initialReflectionText);
  const [completeError, setCompleteError] = useState('');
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

  const handleSwitchShape = (sh: 'rhombus' | 'kite') => {
    stopAnim();
    onPlayPop();
    onSwitchShape(sh);
  };

  const handleAnimatePack = () => {
    stopAnim();
    onEnsureWrappedForAnim();
    let v = packPct === 100 ? 0 : packPct;
    onPlayPop();
    animTimerRef.current = window.setInterval(() => {
      v += 4;
      if (v >= 100) {
        v = 100;
        stopAnim();
        onPlaySuccess();
      }
      onChangePackPct(v);
    }, 24);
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
    if (!rhombusDone || !kiteDone) {
      onPlayError();
      setCompleteError(
        'Coba dulu fitur "Potong 4 Segitiga & Susun" sampai 100% pada Belah Ketupat DAN Layang-layang ya!'
      );
      return;
    }
    if (!justSolved) {
      onPlayError();
      setCompleteError(
        'Pilih jawaban yang tepat pada Aktivitas Penalaran dulu ya!'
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

  // Konfigurasi SVG Grid 10x7
  const cell = 34;
  const ox = 56;
  const oy = 24;
  const cols = 10;
  const rows = 7;
  const x = (g: number) => ox + g * cell;
  const y = (g: number) => oy + g * cell;

  const xm = shape === 'rhombus' ? 5 : 3;
  const p = packPct / 100;

  const t1 = [
    [lerp(xm, 1, p), lerp(4, 7, p)],
    [lerp(1, xm, p), lerp(4, 7, p)],
    [lerp(xm, 1, p), lerp(1, 4, p)],
  ]
    .map((pt) => `${x(pt[0])},${y(pt[1])}`)
    .join(' ');

  const t2 = [
    [lerp(xm, 9, p), lerp(4, 7, p)],
    [lerp(9, xm, p), lerp(4, 7, p)],
    [lerp(xm, 9, p), lerp(1, 4, p)],
  ]
    .map((pt) => `${x(pt[0])},${y(pt[1])}`)
    .join(' ');

  const t3 = `${x(xm)},${y(4)} ${x(1)},${y(4)} ${x(xm)},${y(7)}`;
  const t4 = `${x(xm)},${y(4)} ${x(9)},${y(4)} ${x(xm)},${y(7)}`;

  return (
    <section className="space-y-6 animate-pop">
      <div className="bg-white rounded-3xl shadow-sm border border-sky-200/80 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
          <span className="font-extrabold text-sky-800">
            L-07 · Belah Ketupat &amp; Layang-layang (Analyze &amp; Justify)
          </span>
          <span className="font-bold text-amber-800">
            🏅 Target Lencana: Ahli Diagonal
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-800 mb-4">
          Puzzle 4 Segitiga &amp; Rahasia Diagonal
        </h2>

        <GemaDialogue
          expression={completed ? 'celebrate' : 'friendly'}
          title="Gema · Lab Diagonal"
          tone="sky"
        >
          {completed
            ? 'Luar biasa, Ahli Diagonal! Semua lencana dari L-02 hingga L-07 sudah kamu kumpulkan!'
            : 'Bandingkan Belah Ketupat dan Layang-layang! Klik "Susun Otomatis" untuk melihat 4 segitiga mengisi tepat setengah bingkai!'}
        </GemaDialogue>
      </div>

      {/* Kanvas Interaktif L-07 */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleSwitchShape('rhombus')}
            className={`p-4 rounded-2xl border-2 text-left transition-colors flex items-center justify-between gap-2 ${
              shape === 'rhombus'
                ? 'bg-sky-50 border-sky-500'
                : 'bg-white border-slate-200 hover:border-sky-300'
            }`}
          >
            <div>
              <div className="font-display font-extrabold text-sky-950">
                🔷 Belah Ketupat
              </div>
              <div className="text-xs text-sky-800 mt-0.5">
                d₁ = 6, d₂ = 8 (perpotongan simetris 4 &amp; 4)
              </div>
            </div>
            <span
              className={`px-2.5 py-1 rounded-lg text-xs font-extrabold shrink-0 ${
                rhombusDone
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-200 text-slate-600'
              }`}
            >
              {rhombusDone ? '✓ Dicoba' : 'Belum'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSwitchShape('kite')}
            className={`p-4 rounded-2xl border-2 text-left transition-colors flex items-center justify-between gap-2 ${
              shape === 'kite'
                ? 'bg-orange-50 border-orange-500'
                : 'bg-white border-slate-200 hover:border-orange-300'
            }`}
          >
            <div>
              <div className="font-display font-extrabold text-slate-800">
                🪁 Layang-layang
              </div>
              <div className="text-xs text-slate-600 mt-0.5">
                d₁ = 6, d₂ = 8 (perpotongan asimetris 2 &amp; 6)
              </div>
            </div>
            <span
              className={`px-2.5 py-1 rounded-lg text-xs font-extrabold shrink-0 ${
                kiteDone
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-200 text-slate-600'
              }`}
            >
              {kiteDone ? '✓ Dicoba' : 'Belum'}
            </span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-bold">
            <span className="flex items-center gap-1.5 text-blue-700">
              <span className="w-3.5 h-3.5 rounded bg-blue-600 inline-block" />
              d₁ = 6
            </span>
            <span className="flex items-center gap-1.5 text-orange-700">
              <span className="w-3.5 h-3.5 rounded bg-orange-500 inline-block" />
              d₂ = 8
            </span>
            <span className="px-2.5 py-0.5 rounded-lg bg-white border border-slate-200 text-slate-700 font-mono tabular-nums">
              Bingkai: 6 × 8 = 48
            </span>
            <span className="px-2.5 py-0.5 rounded-lg bg-emerald-100 text-emerald-900 font-mono tabular-nums">
              Luas Bangun: 24 satuan²
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              onPlayPop();
              onToggleWrap();
            }}
            className="px-4 py-2 min-h-[38px] rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-display font-extrabold text-xs sm:text-sm shadow-xs transition-colors flex items-center gap-1.5"
          >
            <Package className="w-4 h-4" aria-hidden="true" />
            <span>
              {wrapped ? 'Sembunyikan Bingkai' : 'Bungkus Persegi Panjang'}
            </span>
          </button>
        </div>

        {/* SVG Kanvas Belah Ketupat / Layang-layang */}
        <div className="w-full overflow-hidden rounded-2xl bg-slate-50 border-2 border-slate-200 p-2 sm:p-4">
          <svg
            viewBox="0 0 460 280"
            className="w-full h-auto max-h-[340px] select-none"
            role="img"
            aria-label={`Simulasi ${
              shape === 'rhombus' ? 'belah ketupat' : 'layang-layang'
            } dengan diagonal d1=6 dan d2=8, posisi susun ${packPct} persen`}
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

            {wrapped && (
              <>
                <rect
                  x={x(1)}
                  y={y(1)}
                  width={8 * cell}
                  height={6 * cell}
                  fill="#f8fafc"
                  fillOpacity="0.5"
                  stroke="#475569"
                  strokeWidth="2.5"
                  strokeDasharray="7,4"
                />
                <line
                  x1={x(1)}
                  y1={y(4)}
                  x2={x(9)}
                  y2={y(4)}
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                  strokeDasharray="4,4"
                />
                {p === 1 && (
                  <text
                    x={x(5)}
                    y={y(2.6)}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="800"
                    fill="#64748b"
                  >
                    Setengah Kosong = 24 satuan²
                  </text>
                )}
              </>
            )}

            <polygon
              points={t3}
              fill="#10b981"
              fillOpacity="0.65"
              stroke="#047857"
              strokeWidth="2"
            />
            <polygon
              points={t4}
              fill="#0ea5e9"
              fillOpacity="0.65"
              stroke="#0369a1"
              strokeWidth="2"
            />
            <polygon
              points={t1}
              fill="#f59e0b"
              fillOpacity="0.72"
              stroke="#b45309"
              strokeWidth="2"
            />
            <polygon
              points={t2}
              fill="#ec4899"
              fillOpacity="0.65"
              stroke="#be185d"
              strokeWidth="2"
            />

            {p === 0 && (
              <>
                <line
                  x1={x(xm)}
                  y1={y(1)}
                  x2={x(xm)}
                  y2={y(7)}
                  stroke="#2563eb"
                  strokeWidth="3"
                  strokeDasharray="6,3"
                />
                <line
                  x1={x(1)}
                  y1={y(4)}
                  x2={x(9)}
                  y2={y(4)}
                  stroke="#f97316"
                  strokeWidth="3"
                  strokeDasharray="6,3"
                />
                <rect
                  x={x(xm)}
                  y={y(4) - 10}
                  width="10"
                  height="10"
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="1.8"
                />
              </>
            )}

            <text
              x={x(5)}
              y={y(7) + 20}
              textAnchor="middle"
              fontSize="13"
              fontWeight="800"
              fill="#ea580c"
            >
              d₂ = 8 satuan
            </text>
            <text
              x={x(1) - 10}
              y={y(4) + 4}
              textAnchor="end"
              fontSize="13"
              fontWeight="800"
              fill="#2563eb"
            >
              d₁ = 6
            </text>
          </svg>
        </div>

        {/* Slider Potong 4 Segitiga & Susun */}
        <div className="p-4 rounded-2xl bg-emerald-50/80 border-2 border-emerald-200 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="l07-slider-pack"
              className="font-display font-extrabold text-emerald-950 text-sm sm:text-base"
            >
              ✂️ Potong 4 Segitiga &amp; Susun ke Setengah Bingkai
            </label>
            <span className="px-2.5 py-0.5 rounded-lg bg-emerald-600 text-white font-mono text-xs font-extrabold tabular-nums">
              {packPct}%
            </span>
          </div>
          <input
            id="l07-slider-pack"
            type="range"
            min={0}
            max={100}
            value={packPct}
            onChange={(e) => {
              stopAnim();
              onChangePackPct(parseInt(e.target.value, 10));
            }}
            className="w-full gemar-slider"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs sm:text-sm text-emerald-900 font-semibold">
              {packPct === 100
                ? '✨ Tepat Setengah Bingkai! 4 segitiga mengisi luas 24 satuan² dan menyisakan tepat 24 satuan² kosong!'
                : 'Geser slider atau klik "Susun Otomatis" untuk memasukkan 4 segitiga ke setengah bingkai!'}
            </p>
            <button
              type="button"
              onClick={handleAnimatePack}
              className="px-4 py-1.5 min-h-[36px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs transition-colors flex items-center gap-1"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Susun Otomatis</span>
            </button>
          </div>
        </div>
      </div>

      {/* Aktivitas Penalaran L-07 */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 space-y-4">
        <div className="text-xs font-extrabold text-emerald-700">
          Aktivitas Penalaran · Justifikasi Kesamaan Rumus
        </div>
        <h3 className="text-lg font-display font-extrabold text-slate-800">
          Mengapa belah ketupat dan layang-layang punya rumus luas yang sama (½
          × d₁ × d₂) padahal panjang sisi-sisinya berbeda?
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

      {/* Kartu Refleksi Mini L-07 */}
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
            &ldquo;Aha! Ternyata luas belah ketupat dan layang-layang sama-sama
            ½ × d₁ × d₂ karena...&rdquo;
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
            <span>Kembali ke L-06</span>
          </button>

          <div className="flex flex-wrap gap-3">
            {completed && (
              <button
                type="button"
                onClick={onOpenSummary}
                className="px-5 py-3.5 min-h-[46px] rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-display font-extrabold text-sm sm:text-base shadow-md transition-colors flex items-center gap-2"
              >
                <ClipboardList className="w-5 h-5" aria-hidden="true" />
                <span>Lihat Rangkuman Misi</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleComplete}
              className="px-6 py-3.5 min-h-[46px] rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-extrabold text-sm sm:text-base shadow-md hover:shadow-lg transition-all flex items-center gap-2"
            >
              <Trophy className="w-5 h-5" aria-hidden="true" />
              <span>Selesaikan L-07 &amp; Ambil Lencana</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
