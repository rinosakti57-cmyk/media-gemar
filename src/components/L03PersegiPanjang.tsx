import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Award, CheckCircle2, Grid3X3, RotateCcw } from 'lucide-react';
import { MoodOption, TrialRecord } from '../types/gemar';
import { GemaDialogue } from './GemaMascot';

interface L03PersegiPanjangProps {
  trials: TrialRecord[];
  formulaSlots: (string | null)[];
  formulaSolved: boolean;
  reflectionText: string;
  reflectionMood: MoodOption;
  completed: boolean;
  onAddTrial: (trial: TrialRecord) => void;
  onDuplicateTrial: (p: number, l: number) => void;
  onUpdateFormulaSlots: (slots: (string | null)[]) => void;
  onFormulaSolved: () => void;
  onUpdateMood: (mood: MoodOption) => void;
  onComplete: (reflectionText: string, mood: MoodOption) => void;
  onBack: () => void;
  onPlayPop: () => void;
  onPlaySuccess: () => void;
  onPlayError: () => void;
}

const SYMBOLS = [
  { val: 'p', cls: 'bg-emerald-100 hover:bg-emerald-200 text-emerald-900 border-emerald-300' },
  { val: 'l', cls: 'bg-sky-100 hover:bg-sky-200 text-sky-900 border-sky-300' },
  { val: '×', cls: 'bg-amber-100 hover:bg-amber-200 text-amber-900 border-amber-300' },
  { val: '+', cls: 'bg-rose-100 hover:bg-rose-200 text-rose-900 border-rose-300' },
  { val: '2', cls: 'bg-purple-100 hover:bg-purple-200 text-purple-900 border-purple-300' },
];

const MOODS: { label: Exclude<MoodOption, ''>; icon: string }[] = [
  { label: 'Paham Banget', icon: '😄' },
  { label: 'Lumayan Paham', icon: '🙂' },
  { label: 'Masih Agak Bingung', icon: '🤔' },
];

export const L03PersegiPanjang: React.FC<L03PersegiPanjangProps> = ({
  trials,
  formulaSlots,
  formulaSolved,
  reflectionText: initialReflectionText,
  reflectionMood,
  completed,
  onAddTrial,
  onDuplicateTrial,
  onUpdateFormulaSlots,
  onFormulaSolved,
  onUpdateMood,
  onComplete,
  onBack,
  onPlayPop,
  onPlaySuccess,
  onPlayError,
}) => {
  const [p, setP] = useState(6);
  const [l, setL] = useState(4);
  const [filledCount, setFilledCount] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [formulaFeedback, setFormulaFeedback] = useState<{
    type: 'success' | 'error' | 'warn';
    text: string;
  } | null>(
    formulaSolved
      ? {
          type: 'success',
          text: 'Tepat sekali! Luas persegi panjang = p × l (dan untuk persegi karena p = l = sisi, luasnya adalah s × s).',
        }
      : null
  );
  const [reflectionText, setReflectionText] = useState(initialReflectionText);
  const [completeError, setCompleteError] = useState('');

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, []);

  const stopAnimation = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsAnimating(false);
  };

  const handleSliderChange = (nextP: number, nextL: number) => {
    stopAnimation();
    setP(nextP);
    setL(nextL);
    setFilledCount(0);
  };

  const handleAnimateFill = () => {
    stopAnimation();
    const total = p * l;
    let current = 0;
    setIsAnimating(true);
    setFilledCount(0);
    onPlayPop();

    const stepMs = total > 40 ? 20 : total > 20 ? 32 : 52;

    timerRef.current = window.setInterval(() => {
      current += 1;
      setFilledCount(current);

      if (current >= total) {
        stopAnimation();
        onPlaySuccess();

        const exists = trials.some((t) => t.p === p && t.l === l);
        if (!exists) {
          onAddTrial({
            p,
            l,
            area: total,
            shape: p === l ? 'Persegi' : 'Persegi Panjang',
          });
          setCompleteError('');
        } else {
          onDuplicateTrial(p, l);
        }
      }
    }, stepMs);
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
    const [a, b, c] = formulaSlots;
    if (!a || !b || !c) {
      onPlayError();
      setFormulaFeedback({
        type: 'warn',
        text: 'Isi ketiga kotak rumus terlebih dahulu ya!',
      });
      return;
    }

    const valid =
      (a === 'p' && b === '×' && c === 'l') ||
      (a === 'l' && b === '×' && c === 'p');

    if (valid) {
      onPlaySuccess();
      onFormulaSolved();
      setCompleteError('');
      setFormulaFeedback({
        type: 'success',
        text: 'Tepat sekali! Luas persegi panjang = p × l (atau l × p). Jika panjang dan lebarnya sama (Persegi), maka Luas = sisi × sisi!',
      });
    } else {
      onPlayError();
      setFormulaFeedback({
        type: 'error',
        text:
          b === '+'
            ? 'Hmm, coba cek tabel percobaanmu lagi! Jika p = 6 dan l = 4, apakah 6 + 4 = 24, atau 6 × 4 = 24?'
            : 'Hampir tepat! Coba amati lagi hubungan antara p, l, dan banyak petak di tabelmu.',
      });
    }
  };

  const handleComplete = () => {
    const trimmed = reflectionText.trim();
    if (trials.length < 3) {
      onPlayError();
      setCompleteError(
        `Lakukan minimal 3 ukuran percobaan berbeda di Papan Petak dulu ya (saat ini baru ${trials.length}/3).`
      );
      return;
    }
    if (!formulaSolved) {
      onPlayError();
      setCompleteError(
        'Susun dan cek rumus luas persegi panjang di Langkah 2 sampai benar dulu ya!'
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

  // Konfigurasi SVG Grid 10x8
  const maxCols = 10;
  const maxRows = 8;
  const cell = 38;
  const ox = 45;
  const oy = 24;
  const isSquare = p === l;

  const gemaMessage = completed
    ? 'Hebat, Ahli Petak! Kamu sudah menemukan rumus luas persegi dan persegi panjang sendiri. Kamu boleh terus bereksperimen atau lanjut ke Pos L-04!'
    : trials.length >= 3 && formulaSolved
      ? 'Luar biasa! Rumusmu sudah tepat. Sekarang lengkapi Kartu Refleksi Mini di bawah untuk meraih lencana Ahli Petak!'
      : trials.length >= 3
        ? 'Kamu sudah punya 3 data percobaan! Sekarang coba amati pola angka di tabel, lalu susun rumusnya di Langkah 2.'
        : 'Geser slider Panjang (p) dan Lebar (l), lalu klik "Isi Petak" minimal untuk 3 ukuran berbeda. Amati polanya di tabel!';

  return (
    <section className="space-y-6 animate-pop">
      {/* Header Layar + Dialog Maskot Gema */}
      <div className="bg-white rounded-3xl shadow-sm border border-emerald-200/80 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
          <span className="font-extrabold text-emerald-800">
            L-03 · Eksplorasi Persegi &amp; Persegi Panjang (Analyze &amp;
            Generalize)
          </span>
          <span className="font-bold text-amber-800">
            🏅 Lencana Target: Ahli Petak
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-800 mb-4">
          Menemukan Pola Petak Satuan
        </h2>

        <GemaDialogue
          expression={
            completed || (trials.length >= 3 && formulaSolved)
              ? 'celebrate'
              : 'friendly'
          }
          title={
            completed
              ? 'Gema · Ahli Petak!'
              : trials.length >= 3
                ? 'Gema · Keren!'
                : 'Gema · Lab Petak Satuan'
          }
          tone="sky"
        >
          {gemaMessage}
        </GemaDialogue>
      </div>

      {/* Area Eksplorasi 2-Zone Sandbox: Kiri Kanvas SVG, Kanan Slider & Tabel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Kiri: Papan Grid Satuan */}
        <div className="lg:col-span-7 bg-white rounded-3xl shadow-sm border border-slate-200 p-5 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="font-display font-extrabold text-slate-800 text-lg">
              Papan Petak Taman (1×1)
            </h3>
            {isSquare && (
              <span className="px-3 py-1 rounded-lg bg-amber-100 text-amber-900 border border-amber-300 text-xs font-extrabold animate-pop">
                ✨ Wah, ini berbentuk Persegi! (p = l)
              </span>
            )}
          </div>

          <div className="flex-1 flex items-center justify-center bg-slate-50 rounded-2xl border border-slate-200 p-2 sm:p-3">
            <svg
              viewBox="0 0 460 370"
              className="w-full max-w-lg h-auto"
              role="img"
              aria-label={`Papan petak satuan dengan ukuran panjang ${p} dan lebar ${l}, terisi ${filledCount} petak`}
            >
              {/* Latar grid 10x8 */}
              {Array.from({ length: maxRows }).map((_, r) =>
                Array.from({ length: maxCols }).map((__, c) => (
                  <rect
                    key={`bg-${r}-${c}`}
                    x={ox + c * cell}
                    y={oy + r * cell}
                    width={cell}
                    height={cell}
                    fill="#ffffff"
                    stroke="#e2e8f0"
                    strokeWidth="1"
                  />
                ))
              )}

              {/* Petak terpilih p x l */}
              {Array.from({ length: l }).map((_, r) =>
                Array.from({ length: p }).map((__, c) => {
                  const idx = r * p + c + 1;
                  const isFilled = idx <= filledCount;
                  const x = ox + c * cell;
                  const y = oy + r * cell;
                  return (
                    <g key={`cell-${r}-${c}`}>
                      <rect
                        x={x + 1.5}
                        y={y + 1.5}
                        width={cell - 3}
                        height={cell - 3}
                        rx="4"
                        fill={
                          isFilled
                            ? isSquare
                              ? '#f59e0b'
                              : '#10b981'
                            : '#ecfdf5'
                        }
                        fillOpacity={isFilled ? 0.9 : 0.85}
                        stroke={isSquare ? '#d97706' : '#059669'}
                        strokeWidth="1.2"
                      />
                      {isFilled && (
                        <text
                          x={x + cell / 2}
                          y={y + cell / 2 + 4}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="800"
                          fill="#ffffff"
                          className="font-mono"
                        >
                          {idx}
                        </text>
                      )}
                    </g>
                  );
                })
              )}

              {/* Bingkai luar */}
              <rect
                x={ox}
                y={oy}
                width={p * cell}
                height={l * cell}
                fill="none"
                stroke={isSquare ? '#b45309' : '#047857'}
                strokeWidth="3"
                rx="3"
              />

              {/* Label p dan l */}
              <text
                x={ox + (p * cell) / 2}
                y={oy + l * cell + 22}
                textAnchor="middle"
                fontSize="14"
                fontWeight="800"
                fill="#047857"
              >
                p = {p} satuan
              </text>
              <text
                x={ox - 12}
                y={oy + (l * cell) / 2 + 5}
                textAnchor="end"
                fontSize="14"
                fontWeight="800"
                fill="#0284c7"
              >
                l = {l}
              </text>
            </svg>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5">
            <div className="text-sm text-emerald-950 font-medium">
              Ukuran saat ini:{' '}
              <strong className="font-mono text-emerald-800">
                p = {p}, l = {l}
              </strong>
            </div>
            <div className="text-base font-display font-extrabold text-emerald-800">
              Petak Terisi:{' '}
              <span className="font-mono text-2xl text-amber-600 tabular-nums">
                {filledCount}
              </span>
            </div>
          </div>
        </div>

        {/* Kanan: Slider Kontrol & Tabel Pencatat */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {/* Panel Slider */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-5 space-y-5">
            <h3 className="font-display font-extrabold text-slate-800 text-lg">
              Atur Ukuran Taman
            </h3>

            <div>
              <div className="flex justify-between items-center text-sm font-bold mb-2">
                <label htmlFor="slider-p" className="text-emerald-800">
                  Panjang (p)
                </label>
                <span className="px-2.5 py-0.5 rounded-lg bg-emerald-100 text-emerald-900 font-mono tabular-nums">
                  {p} satuan
                </span>
              </div>
              <input
                id="slider-p"
                type="range"
                min={1}
                max={10}
                value={p}
                onChange={(e) =>
                  handleSliderChange(Number(e.target.value), l)
                }
                className="w-full gemar-slider"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
                <span>1</span>
                <span>5</span>
                <span>10</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center text-sm font-bold mb-2">
                <label htmlFor="slider-l" className="text-sky-800">
                  Lebar (l)
                </label>
                <span className="px-2.5 py-0.5 rounded-lg bg-sky-100 text-sky-900 font-mono tabular-nums">
                  {l} satuan
                </span>
              </div>
              <input
                id="slider-l"
                type="range"
                min={1}
                max={8}
                value={l}
                onChange={(e) =>
                  handleSliderChange(p, Number(e.target.value))
                }
                className="w-full gemar-slider gemar-slider-sky"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
                <span>1</span>
                <span>4</span>
                <span>8</span>
              </div>
            </div>

            <button
              type="button"
              disabled={isAnimating}
              onClick={handleAnimateFill}
              className={`w-full py-3.5 min-h-[48px] rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-display font-extrabold text-sm sm:text-base shadow-md transition-all flex items-center justify-center gap-2 ${
                isAnimating ? 'opacity-70 cursor-wait' : ''
              }`}
            >
              <Grid3X3 className="w-5 h-5" aria-hidden="true" />
              <span>
                {isAnimating ? 'Sedang Mengisi Petak...' : 'Isi Petak & Catat di Tabel'}
              </span>
            </button>
          </div>

          {/* Tabel Pencatat Percobaan */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-5 flex-1">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="font-display font-extrabold text-slate-800 text-base">
                Tabel Pencatat Percobaan
              </h3>
              <span
                className={`px-2.5 py-1 rounded-lg font-mono text-xs font-extrabold tabular-nums ${
                  trials.length >= 3
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {trials.length} / 3 ukuran
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-600 text-xs font-bold">
                    <th className="py-2 px-2.5 rounded-tl-xl">#</th>
                    <th className="py-2 px-2.5">p</th>
                    <th className="py-2 px-2.5">l</th>
                    <th className="py-2 px-2.5">Bentuk</th>
                    <th className="py-2 px-2.5 rounded-tr-xl text-right">
                      Petak (Luas)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  {trials.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-8 text-center text-slate-500 text-xs sm:text-sm"
                      >
                        Belum ada percobaan. Geser slider lalu klik{' '}
                        <strong>&ldquo;Isi Petak&rdquo;</strong>!
                      </td>
                    </tr>
                  ) : (
                    trials.map((t, idx) => (
                      <tr key={`${t.p}x${t.l}`} className="hover:bg-slate-50">
                        <td className="py-2.5 px-2.5 font-mono font-bold text-slate-500">
                          {idx + 1}
                        </td>
                        <td className="py-2.5 px-2.5 font-mono font-bold text-emerald-700">
                          {t.p}
                        </td>
                        <td className="py-2.5 px-2.5 font-mono font-bold text-sky-700">
                          {t.l}
                        </td>
                        <td className="py-2.5 px-2.5 text-xs font-semibold text-slate-700">
                          {t.shape}
                        </td>
                        <td className="py-2.5 px-2.5 text-right font-mono font-extrabold text-slate-800">
                          {t.area}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Konstruksi Rumus (Generalize) */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 space-y-5">
        <div>
          <div className="text-xs font-extrabold text-indigo-700 mb-1">
            Langkah 2 · Susun Rumus Sendiri
          </div>
          <h3 className="text-xl font-display font-extrabold text-slate-800">
            Amati pola di tabelmu! Bagaimana cara cepat menghitung jumlah
            seluruh petak?
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Klik kartu simbol di bawah untuk mengisi kotak rumus. Klik kotak
            yang terisi untuk menghapusnya.
          </p>
        </div>

        {/* Slot Rumus */}
        <div className="flex flex-wrap items-center justify-center gap-3 bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-5">
          <span className="font-display font-extrabold text-xl sm:text-2xl text-slate-700 mr-1">
            Luas =
          </span>
          {formulaSlots.map((val, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleClearSlot(idx)}
              aria-label={`Kotak rumus ${idx + 1}: ${val || 'kosong'}`}
              className={`w-16 h-16 rounded-2xl border-2 font-mono font-extrabold text-2xl flex items-center justify-center shadow-xs transition-colors ${
                val
                  ? 'bg-indigo-100 border-solid border-indigo-500 text-indigo-900 hover:bg-indigo-200'
                  : 'border-dashed border-indigo-300 bg-white text-indigo-400 hover:bg-indigo-50'
              }`}
            >
              {val || '?'}
            </button>
          ))}
        </div>

        {/* Kartu Pilihan Simbol */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {SYMBOLS.map((sym) => (
            <button
              key={sym.val}
              type="button"
              onClick={() => handlePickSymbol(sym.val)}
              className={`px-6 py-3 min-h-[48px] rounded-2xl font-mono font-extrabold text-xl border-2 shadow-xs active:scale-95 transition-transform ${sym.cls}`}
            >
              {sym.val}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleResetFormula}
            className="px-4 py-2.5 min-h-[42px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-colors flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Ulangi Pilihan</span>
          </button>
          <button
            type="button"
            onClick={handleCheckFormula}
            className="px-6 py-2.5 min-h-[42px] rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-display font-extrabold text-sm shadow-sm transition-colors flex items-center gap-1.5"
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>Cek Rumusku</span>
          </button>
        </div>

        {formulaFeedback && (
          <div
            role="status"
            className={`p-4 rounded-2xl text-sm font-semibold border ${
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

      {/* Kartu Refleksi Mini ("Aha! Ternyata...") */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl shadow-sm border-2 border-amber-200 p-6 space-y-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl" aria-hidden="true">
            💡
          </span>
          <h3 className="text-xl font-display font-extrabold text-amber-950">
            Kartu Refleksi Mini — &ldquo;Aha! Ternyata...&rdquo;
          </h3>
        </div>

        <div>
          <label
            htmlFor="l03-reflection"
            className="block text-sm font-bold text-amber-900 mb-1.5"
          >
            Lengkapi kalimat ini dengan bahasamu sendiri:
          </label>
          <div className="bg-white rounded-2xl border border-amber-200 p-3.5 space-y-2">
            <div className="text-sm font-semibold text-slate-600 italic">
              &ldquo;Aha! Ternyata untuk mencari luas persegi panjang (dan
              persegi) tanpa menghitung petak satu per satu, aku bisa...&rdquo;
            </div>
            <textarea
              id="l03-reflection"
              rows={2}
              value={reflectionText}
              onChange={(e) => {
                setReflectionText(e.target.value);
                if (completeError) setCompleteError('');
              }}
              placeholder="Tuliskan penemuanmu di sini..."
              className="w-full rounded-xl border border-slate-200 focus:border-amber-500 p-2.5 text-sm sm:text-base outline-none"
            />
          </div>
        </div>

        <div>
          <div className="text-sm font-bold text-amber-950 mb-2">
            Bagaimana perasaanmu memahami materi ini?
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
            <span>Kembali ke L-02</span>
          </button>

          <button
            type="button"
            onClick={handleComplete}
            className="px-6 py-3.5 min-h-[46px] rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-extrabold text-sm sm:text-base shadow-md hover:shadow-lg transition-all flex items-center gap-2"
          >
            <Award className="w-5 h-5" aria-hidden="true" />
            <span>Selesaikan L-03 &amp; Buka L-04</span>
          </button>
        </div>
      </div>
    </section>
  );
};
