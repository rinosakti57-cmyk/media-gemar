import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  MoveHorizontal,
  RotateCcw,
  Scissors,
  Trophy,
} from 'lucide-react';
import { MoodOption } from '../types/gemar';
import { GemaDialogue } from './GemaMascot';

interface L04JajarGenjangProps {
  l02Choice: string;
  l02Reason: string;
  cutTested: boolean;
  shearTested: boolean;
  formulaSlots: (string | null)[];
  formulaSolved: boolean;
  changedMind: string;
  checkReason: string;
  reflectionText: string;
  reflectionMood: MoodOption;
  completed: boolean;
  onMarkCutTested: () => void;
  onMarkShearTested: () => void;
  onUpdateFormulaSlots: (slots: (string | null)[]) => void;
  onFormulaSolved: () => void;
  onUpdateChangedMind: (val: string) => void;
  onUpdateMood: (mood: MoodOption) => void;
  onComplete: (checkReason: string, reflectionText: string, mood: MoodOption) => void;
  onOpenSummary: () => void;
  onBack: () => void;
  onPlayPop: () => void;
  onPlaySuccess: () => void;
  onPlayError: () => void;
}

const SYMBOLS = [
  { val: 'a', label: 'a (alas)', cls: 'bg-emerald-100 hover:bg-emerald-200 text-emerald-900 border-emerald-300' },
  { val: 't', label: 't (tinggi)', cls: 'bg-rose-100 hover:bg-rose-200 text-rose-900 border-rose-300' },
  { val: 's', label: 's (sisi miring)', cls: 'bg-blue-100 hover:bg-blue-200 text-blue-900 border-blue-300' },
  { val: '×', label: '×', cls: 'bg-amber-100 hover:bg-amber-200 text-amber-900 border-amber-300' },
  { val: '+', label: '+', cls: 'bg-slate-100 hover:bg-slate-200 text-slate-900 border-slate-300' },
];

const SHEAR_PRESETS = [
  { dx: 1.5, label: 'Agak Tegak (s = 4.3)' },
  { dx: 3, label: 'Taman B Awal (s = 5.0)' },
  { dx: 5, label: 'Sangat Miring (s = 6.4)' },
];

const MOODS: { label: Exclude<MoodOption, ''>; icon: string }[] = [
  { label: 'Paham Banget', icon: '😄' },
  { label: 'Lumayan Paham', icon: '🙂' },
  { label: 'Masih Agak Bingung', icon: '🤔' },
];

export const L04JajarGenjang: React.FC<L04JajarGenjangProps> = ({
  l02Choice,
  l02Reason,
  cutTested,
  shearTested,
  formulaSlots,
  formulaSolved,
  changedMind,
  checkReason: initialCheckReason,
  reflectionText: initialReflectionText,
  reflectionMood,
  completed,
  onMarkCutTested,
  onMarkShearTested,
  onUpdateFormulaSlots,
  onFormulaSolved,
  onUpdateChangedMind,
  onUpdateMood,
  onComplete,
  onOpenSummary,
  onBack,
  onPlayPop,
  onPlaySuccess,
  onPlayError,
}) => {
  const [cutPct, setCutPct] = useState(0);
  const [dx, setDx] = useState(3);
  const [checkReason, setCheckReason] = useState(initialCheckReason);
  const [reflectionText, setReflectionText] = useState(initialReflectionText);
  const [completeError, setCompleteError] = useState('');
  const [formulaFeedback, setFormulaFeedback] = useState<{
    type: 'success' | 'error' | 'warn';
    text: string;
  } | null>(
    formulaSolved
      ? {
          type: 'success',
          text: 'Benar sekali! Luas jajar genjang = a × t (alas × tinggi). Sisi miring tidak memengaruhi luas!',
        }
      : null
  );

  // Geometri Jajar Genjang (alas = 6, tinggi = 4)
  const cell = 36;
  const cols = 14;
  const rows = 6;
  const ox = 28;
  const oy = 18;
  const a = 6;
  const t = 4;

  const slant = Math.sqrt(dx * dx + t * t).toFixed(1);
  const baseLeftX = ox + 1 * cell;
  const baseRightX = ox + (1 + a) * cell;
  const bottomY = oy + 5 * cell;
  const topY = oy + (5 - t) * cell;
  const cutX = baseLeftX + dx * cell;
  const topRightX = baseRightX + dx * cell;
  const shiftPx = (cutPct / 100) * (a * cell);

  const bodyPoints = `${cutX},${bottomY} ${baseRightX},${bottomY} ${topRightX},${topY} ${cutX},${topY}`;
  const triPoints = `${baseLeftX},${bottomY} ${cutX},${bottomY} ${cutX},${topY}`;

  const greenLeft = cutPct === 100 ? cutX : baseLeftX;
  const greenRight = cutPct === 100 ? topRightX : baseRightX;

  const handleCutChange = (val: number) => {
    setCutPct(val);
    if (val === 100 && !cutTested) {
      onMarkCutTested();
      onPlaySuccess();
    }
  };

  const handleShearChange = (nextDx: number) => {
    if (cutPct !== 0) {
      setCutPct(0);
    }
    setDx(nextDx);
    if (!shearTested) {
      onMarkShearTested();
    }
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
    const [x, y, z] = formulaSlots;
    if (!x || !y || !z) {
      onPlayError();
      setFormulaFeedback({
        type: 'warn',
        text: 'Isi ketiga kotak rumus terlebih dahulu ya!',
      });
      return;
    }

    const valid =
      (x === 'a' && y === '×' && z === 't') ||
      (x === 't' && y === '×' && z === 'a');

    if (valid) {
      onPlaySuccess();
      onFormulaSolved();
      setCompleteError('');
      setFormulaFeedback({
        type: 'success',
        text: 'Benar sekali! Luas jajar genjang = a × t (alas × tinggi). Sama persis seperti p × l pada persegi panjang!',
      });
    } else if ([x, y, z].includes('s')) {
      onPlayError();
      setFormulaFeedback({
        type: 'error',
        text: 'Ups! Coba geser Slider 2 atau tombol Uji Sisi Miring lagi. Panjang sisi miring (s) bisa berubah-ubah, tetapi luasnya tetap 24. Jadi sisi miring tidak dipakai ya!',
      });
    } else {
      onPlayError();
      setFormulaFeedback({
        type: 'error',
        text: 'Hampir tepat! Ingat, setelah dipotong-geser jajar genjang menjadi persegi panjang dengan panjang = a dan lebar = t.',
      });
    }
  };

  const handleComplete = () => {
    const trimmedCheck = checkReason.trim();
    const trimmedRef = reflectionText.trim();

    if (!formulaSolved) {
      onPlayError();
      setCompleteError(
        'Susun dan cek rumus luas jajar genjang (a × t) sampai benar dulu ya!'
      );
      return;
    }
    if (!changedMind || trimmedCheck.length < 6) {
      onPlayError();
      setCompleteError(
        'Lengkapi bagian "Cek Dugaan Awalmu" (pilih apakah pendapatmu berubah dan tuliskan alasanmu) dulu ya!'
      );
      return;
    }
    if (trimmedRef.length < 5 || !reflectionMood) {
      onPlayError();
      setCompleteError(
        'Lengkapi Kartu Refleksi Mini "Aha! Ternyata..." dan pilih emotikon perasaanmu dulu ya!'
      );
      return;
    }

    setCompleteError('');
    onComplete(trimmedCheck, trimmedRef, reflectionMood);
  };

  const gemaMessage = completed
    ? 'Selamat, Penakluk Geser! Kamu sudah menuntaskan seluruh misi GEMAR. Klik "Lihat Rangkuman Misi Sementara" untuk melihat perjalanan belajarmu!'
    : cutPct === 100
      ? 'Tadaaa! Lihat itu! Potongan segitiga di kiri pas sekali mengisi sisi kanan! Jajar genjang 6×4 berubah tepat menjadi Persegi Panjang 6×4. Luasnya tetap 24 petak satuan!'
      : 'Ingat Taman B di L-02? Ayo geser Slider 1 (Potong & Geser) sampai 100%, lalu coba juga Uji Geser Sisi Atas / Sisi Miring untuk melihat rahasianya!';

  return (
    <section className="space-y-6 animate-pop">
      {/* Header Layar + Dialog Gema */}
      <div className="bg-white rounded-3xl shadow-sm border border-indigo-200/80 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
          <span className="font-extrabold text-indigo-800">
            L-04 · Transformasi Jajar Genjang (Generalize &amp; Draw Conclusions)
          </span>
          <span className="font-bold text-amber-800">
            🏅 Lencana Target: Penakluk Geser
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-800 mb-4">
          Membongkar Rahasia Taman B (Jajar Genjang)
        </h2>

        <GemaDialogue
          expression={completed || cutPct === 100 ? 'celebrate' : 'friendly'}
          title={
            completed
              ? 'Gema · Selamat, Arsitek Taman Hebat! 🎉'
              : cutPct === 100
                ? 'Gema · Tadaaa! Lihat Itu!'
                : 'Gema · Saatnya Pembuktian!'
          }
          tone="indigo"
        >
          {gemaMessage}
        </GemaDialogue>
      </div>

      {/* Laboratorium Potong & Geser + Uji Sisi Miring */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display font-extrabold text-lg text-slate-800">
              Laboratorium Potong &amp; Geser
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Ukuran awal sama persis dengan <strong>Taman B</strong> di L-02:
              alas = 6, tinggi = 4, sisi miring = 5.
            </p>
          </div>
          <div className="px-4 py-2 rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-950 font-display font-extrabold text-sm flex items-center gap-2">
            <span>🟩</span>
            <span>
              Luas Tetap:{' '}
              <strong className="font-mono text-lg text-emerald-800 tabular-nums">
                24
              </strong>{' '}
              petak satuan
            </span>
          </div>
        </div>

        {/* SVG Kanvas Jajar Genjang */}
        <div className="w-full overflow-hidden rounded-2xl bg-slate-50 border border-slate-200 p-2 sm:p-4">
          <svg
            viewBox="0 0 560 250"
            className="w-full h-auto max-h-[340px]"
            role="img"
            aria-label={`Simulasi jajar genjang dengan alas 6, tinggi 4, sisi miring ${slant}, dan posisi potong geser ${cutPct} persen`}
          >
            {/* Grid latar 1x1 */}
            {Array.from({ length: cols + 1 }).map((_, c) => {
              const x = ox + c * cell;
              return (
                <line
                  key={`gv-${c}`}
                  x1={x}
                  y1={oy}
                  x2={x}
                  y2={oy + rows * cell}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                />
              );
            })}
            {Array.from({ length: rows + 1 }).map((_, r) => {
              const y = oy + r * cell;
              return (
                <line
                  key={`gh-${r}`}
                  x1={ox}
                  y1={y}
                  x2={ox + cols * cell}
                  y2={y}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                />
              );
            })}

            {/* Bayangan asal potongan saat digeser */}
            {cutPct > 0 && (
              <polygon
                points={triPoints}
                fill="#cbd5e1"
                fillOpacity="0.3"
                stroke="#94a3b8"
                strokeWidth="1.5"
                strokeDasharray="4,4"
              />
            )}

            {/* Badan Utama Jajar Genjang */}
            <polygon
              points={bodyPoints}
              fill="#10b981"
              fillOpacity="0.35"
              stroke="#047857"
              strokeWidth="2"
            />

            {/* Potongan Segitiga Kiri (Bergeser Mulus) */}
            <g transform={`translate(${shiftPx}, 0)`}>
              <polygon
                points={triPoints}
                fill="#f59e0b"
                fillOpacity="0.5"
                stroke="#b45309"
                strokeWidth="2.2"
              />
              <line
                x1={baseLeftX}
                y1={bottomY}
                x2={cutX}
                y2={topY}
                stroke="#2563eb"
                strokeWidth="3.5"
              />
              {cutPct === 0 && (
                <text
                  x={(baseLeftX + cutX) / 2 - 10}
                  y={(bottomY + topY) / 2 - 4}
                  textAnchor="end"
                  fontSize="13"
                  fontWeight="800"
                  fill="#2563eb"
                >
                  s = {slant}
                </text>
              )}
            </g>

            {/* Sisi miring kanan biru (saat belum 100%) */}
            {cutPct < 100 && (
              <line
                x1={baseRightX}
                y1={bottomY}
                x2={topRightX}
                y2={topY}
                stroke="#2563eb"
                strokeWidth="3"
              />
            )}

            {/* Garis Tinggi Putus-Putus Merah + Tanda Siku-Siku */}
            <line
              x1={cutX}
              y1={topY}
              x2={cutX}
              y2={bottomY}
              stroke="#dc2626"
              strokeWidth="3"
              strokeDasharray="7,4"
            />
            <rect
              x={cutX}
              y={bottomY - 13}
              width="13"
              height="13"
              fill="none"
              stroke="#dc2626"
              strokeWidth="2.2"
            />
            <text
              x={cutX + 8}
              y={(topY + bottomY) / 2 + 4}
              fontSize="13"
              fontWeight="800"
              fill="#dc2626"
            >
              t = 4
            </text>

            {/* Garis Alas Hijau */}
            <line
              x1={greenLeft}
              y1={bottomY}
              x2={greenRight}
              y2={bottomY}
              stroke="#15803d"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <text
              x={(greenLeft + greenRight) / 2}
              y={bottomY + 22}
              textAnchor="middle"
              fontSize="14"
              fontWeight="800"
              fill="#15803d"
            >
              {cutPct === 100
                ? 'panjang (alas) = 6 satuan'
                : 'alas (a) = 6 satuan'}
            </text>

            {/* Bingkai Perayaan saat 100% */}
            {cutPct === 100 && (
              <>
                <rect
                  x={cutX}
                  y={topY}
                  width={a * cell}
                  height={t * cell}
                  fill="none"
                  stroke="#047857"
                  strokeWidth="3.5"
                  rx="2"
                />
                <text
                  x={cutX + (a * cell) / 2}
                  y={topY - 5}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="800"
                  fill="#047857"
                >
                  ✨ Tepat Menjadi Persegi Panjang (6 × 4 = 24)!
                </text>
              </>
            )}
          </svg>
        </div>

        {/* Legenda Warna Kontras Tinggi */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm font-bold">
          <span className="flex items-center gap-2 text-emerald-800">
            <span className="w-5 h-1.5 rounded-full bg-emerald-700 inline-block" />
            Alas (a) = 6 satuan
          </span>
          <span className="flex items-center gap-2 text-rose-700">
            <span className="w-5 h-1 border-b-2 border-dashed border-rose-600 inline-block" />
            Tinggi (t) = 4 satuan
          </span>
          <span className="flex items-center gap-2 text-blue-700">
            <span className="w-5 h-1.5 rounded-full bg-blue-600 inline-block" />
            Sisi Miring (s) = <span className="font-mono tabular-nums">{slant}</span> satuan
          </span>
        </div>

        {/* 2 Kontrol Eksperimen: Slider Potong-Geser & Uji Geser Sisi Atas / Sisi Miring */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
          {/* Slider 1: Potong & Geser */}
          <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/80 border-2 border-amber-200 space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="slider-cut"
                  className="font-display font-extrabold text-amber-950 text-sm sm:text-base flex items-center gap-1.5"
                >
                  <Scissors className="w-4 h-4 text-amber-700" aria-hidden="true" />
                  <span>Slider 1: Potong &amp; Geser</span>
                </label>
                <span className="px-2.5 py-0.5 rounded-lg bg-amber-500 text-white font-mono text-xs font-extrabold tabular-nums">
                  {cutPct}%
                </span>
              </div>
              <input
                id="slider-cut"
                type="range"
                min={0}
                max={100}
                value={cutPct}
                onChange={(e) => handleCutChange(Number(e.target.value))}
                className="w-full gemar-slider gemar-slider-amber"
              />
              <p className="text-xs sm:text-sm text-amber-900 font-medium leading-snug">
                {cutPct === 0
                  ? 'Geser ke kanan (100%) untuk memotong segitiga kiri dan memindahkannya ke kanan!'
                  : cutPct < 100
                    ? 'Terus geser ke kanan... potongan segitiga sedang berpindah!'
                    : '✨ Berhasil! Menyatu tepat menjadi Persegi Panjang 6 × 4 = 24 petak satuan!'}
              </p>
            </div>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => handleCutChange(0)}
                className="flex-1 py-2 px-3 rounded-xl bg-white hover:bg-amber-100 border border-amber-300 text-amber-900 font-bold text-xs transition-colors"
              >
                Reset 0%
              </button>
              <button
                type="button"
                onClick={() => handleCutChange(100)}
                className="flex-1 py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs transition-colors"
              >
                Ubah Jadi Persegi Panjang (100%)
              </button>
            </div>
          </div>

          {/* Slider 2 + Tombol Uji Geser Sisi Atas / Sisi Miring */}
          <div className="p-4 sm:p-5 rounded-2xl bg-sky-50/80 border-2 border-sky-200 space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="slider-shear"
                  className="font-display font-extrabold text-sky-950 text-sm sm:text-base flex items-center gap-1.5"
                >
                  <MoveHorizontal className="w-4 h-4 text-sky-700" aria-hidden="true" />
                  <span>Slider 2: Uji Geser Sisi Atas / Miring</span>
                </label>
                <span className="px-2.5 py-0.5 rounded-lg bg-sky-600 text-white font-mono text-xs font-extrabold tabular-nums">
                  s = {slant}
                </span>
              </div>
              <input
                id="slider-shear"
                type="range"
                min={1}
                max={5}
                step={0.5}
                value={dx}
                onChange={(e) => handleShearChange(Number(e.target.value))}
                className="w-full gemar-slider gemar-slider-sky"
              />
              <p className="text-xs sm:text-sm text-sky-900 font-medium leading-snug">
                Geser atau klik tombol uji untuk mengubah kemiringan sisi atas.
                Amati: apakah alas (6), tinggi (4), dan luas (24) ikut berubah?
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {SHEAR_PRESETS.map((preset) => (
                <button
                  key={preset.dx}
                  type="button"
                  onClick={() => {
                    onPlayPop();
                    handleShearChange(preset.dx);
                  }}
                  className={`flex-1 py-2 px-2.5 rounded-xl border text-[11px] font-bold transition-colors whitespace-nowrap ${
                    dx === preset.dx && cutPct === 0
                      ? 'bg-sky-600 border-sky-700 text-white'
                      : 'bg-white hover:bg-sky-100 border-sky-300 text-sky-900'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Susun Rumus Jajar Genjang */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 space-y-5">
        <div>
          <div className="text-xs font-extrabold text-indigo-700 mb-1">
            Langkah 2 · Rumus Luas Jajar Genjang
          </div>
          <h3 className="text-xl font-display font-extrabold text-slate-800">
            Karena jajar genjang tepat menjadi persegi panjang, komponen mana
            yang dipakai?
          </h3>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-5">
          <span className="font-display font-extrabold text-lg sm:text-xl text-slate-700">
            Luas Jajar Genjang =
          </span>
          {formulaSlots.map((val, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleClearSlot(idx)}
              aria-label={`Kotak rumus jajar genjang ${idx + 1}: ${val || 'kosong'}`}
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

        <div className="flex flex-wrap items-center justify-center gap-3">
          {SYMBOLS.map((sym) => (
            <button
              key={sym.val}
              type="button"
              onClick={() => handlePickSymbol(sym.val)}
              className={`px-5 py-3 min-h-[48px] rounded-2xl font-display font-extrabold text-base border-2 shadow-xs active:scale-95 transition-transform ${sym.cls}`}
            >
              {sym.label}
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
            {formulaFeedback.type === 'success' ? '🎉 ' : '🧐 '}
            {formulaFeedback.text}
          </div>
        )}
      </div>

      {/* PANEL SIKLUS REFLEKSI: CEK DUGAAN AWALMU (DARI L-02) */}
      <div className="bg-gradient-to-br from-indigo-50 via-white to-emerald-50 rounded-3xl shadow-sm border-2 border-indigo-200 p-6 space-y-5">
        <div className="flex items-start gap-3">
          <span className="text-2xl shrink-0" aria-hidden="true">
            🔍
          </span>
          <div>
            <div className="text-xs font-extrabold text-indigo-700">
              Siklus Refleksi Metakognitif (L-02 → L-04)
            </div>
            <h3 className="text-xl font-display font-extrabold text-slate-800">
              Cek Dugaan Awalmu!
            </h3>
          </div>
        </div>

        {/* Kutipan otomatis dari L-02 */}
        <div className="bg-white rounded-2xl border border-indigo-200 shadow-xs p-4 space-y-1.5">
          <div className="text-xs font-bold text-slate-500">
            Catatan Dugaan Awalmu di Pos L-02:
          </div>
          <div className="text-base font-display font-extrabold text-indigo-900">
            {l02Choice || '(Belum ada jawaban L-02)'}
          </div>
          <p className="text-sm text-slate-600 italic">
            &ldquo;{l02Reason || '-'}&rdquo;
          </p>
        </div>

        <div className="space-y-3">
          <div className="font-bold text-slate-800 text-sm sm:text-base">
            Setelah mencoba simulasi potong-geser, apakah pendapatmu berubah?
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { val: 'Ya, pendapatku berubah', icon: '🔄' },
              { val: 'Tidak, dugaanku dari awal sudah tepat', icon: '✅' },
            ].map((opt) => {
              const active = changedMind === opt.val;
              return (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => {
                    onPlayPop();
                    onUpdateChangedMind(opt.val);
                    setCompleteError('');
                  }}
                  aria-pressed={active}
                  className={`px-4 py-2.5 min-h-[44px] rounded-xl border-2 font-bold text-sm transition-all ${
                    active
                      ? 'bg-indigo-100 border-indigo-500 text-indigo-950 ring-2 ring-indigo-200'
                      : 'bg-white border-slate-200 hover:border-indigo-400 text-slate-700'
                  }`}
                >
                  {opt.icon} {opt.val}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label
            htmlFor="l04-check-reason"
            className="block text-sm sm:text-base font-bold text-slate-800 mb-1.5"
          >
            Mengapa sisi miring tidak dipakai dalam rumus luas jajar genjang?{' '}
            <span className="text-rose-600">*</span>
          </label>
          <textarea
            id="l04-check-reason"
            rows={3}
            value={checkReason}
            onChange={(e) => {
              setCheckReason(e.target.value);
              if (completeError) setCompleteError('');
            }}
            placeholder="Jelaskan berdasarkan simulasi potong-geser dan uji sisi miring yang baru saja kamu lakukan..."
            className="w-full rounded-2xl border-2 border-slate-200 focus:border-indigo-500 p-3.5 text-sm sm:text-base outline-none transition-colors"
          />
        </div>
      </div>

      {/* Kartu Refleksi Mini L-04 */}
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
            &ldquo;Aha! Ternyata luas jajar genjang sama dengan persegi panjang
            yang alas dan tingginya sama karena...&rdquo;
          </div>
          <textarea
            id="l04-reflection"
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
            <span>Kembali ke L-03</span>
          </button>

          <div className="flex flex-wrap gap-3">
            {completed && (
              <button
                type="button"
                onClick={onOpenSummary}
                className="px-5 py-3.5 min-h-[46px] rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-display font-extrabold text-sm sm:text-base shadow-md transition-colors flex items-center gap-2"
              >
                <ClipboardList className="w-5 h-5" aria-hidden="true" />
                <span>Lihat Rangkuman Misi Sementara</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleComplete}
              className="px-6 py-3.5 min-h-[46px] rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-extrabold text-sm sm:text-base shadow-md hover:shadow-lg transition-all flex items-center gap-2"
            >
              <Trophy className="w-5 h-5" aria-hidden="true" />
              <span>Selesaikan L-04 &amp; Ambil Lencana</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
