import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Award, CheckCircle2, Play, RotateCcw } from 'lucide-react';
import { MoodOption } from '../types/gemar';
import { GemaDialogue } from './GemaMascot';

interface L05SegitigaProps {
  apexX: number;
  dupPct: number;
  formulaSlots: (string | null)[];
  formulaSolved: boolean;
  justChoice: string;
  justSolved: boolean;
  reflectionText: string;
  reflectionMood: MoodOption;
  completed: boolean;
  onChangeApexX: (val: number) => void;
  onChangeDupPct: (val: number) => void;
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
  { val: 'a', label: 'a (alas)', cls: 'bg-sky-100 hover:bg-sky-200 text-sky-900 border-sky-300' },
  { val: 't', label: 't (tinggi)', cls: 'bg-rose-100 hover:bg-rose-200 text-rose-900 border-rose-300' },
  { val: '2', label: '2', cls: 'bg-purple-100 hover:bg-purple-200 text-purple-900 border-purple-300' },
];

const JUSTIFICATIONS = [
  {
    opt: 'A',
    text: 'A. Karena dua segitiga yang sama besar (kongruen) jika digabungkan akan membentuk tepat satu jajar genjang/persegi panjang beralas a dan tinggi t.',
  },
  {
    opt: 'B',
    text: 'B. Karena segitiga hanya punya 3 sisi sedangkan persegi panjang punya 4 sisi.',
  },
  {
    opt: 'C',
    text: 'C. Karena tinggi segitiga selalu lebih pendek daripada lebar persegi panjang.',
  },
];

const MOODS: { label: Exclude<MoodOption, ''>; icon: string }[] = [
  { label: 'Paham Banget', icon: '😄' },
  { label: 'Lumayan Paham', icon: '🙂' },
  { label: 'Masih Agak Bingung', icon: '🤔' },
];

export const L05Segitiga: React.FC<L05SegitigaProps> = ({
  apexX,
  dupPct,
  formulaSlots,
  formulaSolved,
  justChoice,
  justSolved,
  reflectionText: initialReflectionText,
  reflectionMood,
  completed,
  onChangeApexX,
  onChangeDupPct,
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
          text: 'Benar sekali! Luas Segitiga = ½ × a × t.',
        }
      : null
  );

  const svgRef = useRef<SVGSVGElement | null>(null);
  const isDraggingRef = useRef(false);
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

  const handleAnimateDup = () => {
    stopAnim();
    let v = dupPct === 100 ? 0 : dupPct;
    onPlayPop();
    animTimerRef.current = window.setInterval(() => {
      v += 4;
      if (v >= 100) {
        v = 100;
        stopAnim();
        onPlaySuccess();
      }
      onChangeDupPct(v);
    }, 24);
  };

  const updateApexFromClientX = (clientX: number) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const svgX = ((clientX - rect.left) / rect.width) * 640;
    let gx = (svgX - 20) / 28 - 2;
    gx = Math.max(0, Math.min(10, Math.round(gx * 2) / 2));
    if (gx !== apexX) {
      onChangeApexX(gx);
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
    if (set.includes('½') && set.includes('a') && set.includes('t')) {
      onPlaySuccess();
      onFormulaSolved();
      setCompleteError('');
      setFormulaFeedback({
        type: 'success',
        text: 'Benar sekali! Luas Segitiga = ½ × a × t.',
      });
    } else {
      onPlayError();
      setFormulaFeedback({
        type: 'error',
        text: 'Belum tepat! Ingat, luas segitiga adalah setengah dari alas kali tinggi.',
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

  // Konfigurasi SVG Grid 21x7
  const cell = 28;
  const ox = 20;
  const oy = 20;
  const cols = 21;
  const rows = 7;

  const Ax = ox + 2 * cell;
  const Ay = oy + 6 * cell;
  const Bx = ox + 10 * cell;
  const By = oy + 6 * cell;
  const Cx = ox + (2 + apexX) * cell;
  const Cy = oy + 1 * cell;

  const Mx = (Bx + Cx) / 2;
  const My = (By + Cy) / 2;
  const angle = (dupPct / 100) * 180;

  const triangleTypeLabel =
    apexX === 0 || apexX === 8
      ? 'Segitiga Siku-siku (Luas tetap 20)'
      : apexX === 4
        ? 'Segitiga Sama Kaki / Lancip (Luas tetap 20)'
        : apexX > 8
          ? 'Segitiga Tumpul (Luas tetap 20)'
          : 'Segitiga Lancip Sembarang (Luas tetap 20)';

  const gemaExpression = completed || dupPct === 100 ? 'celebrate' : 'friendly';
  const gemaTitle =
    dupPct === 100 && !completed
      ? 'Gema · Tadaaa!'
      : 'Gema · Lab Segitiga';
  const gemaMsg = completed
    ? 'Hebat, Master Puncak! Kamu sudah membuktikan mengapa luas segitiga selalu ½ × a × t. Yuk lanjut ke Pos L-06!'
    : dupPct === 100
      ? 'Lihat! Dua segitiga kongruen menyatu membentuk jajar genjang seluas 40 satuan². Jadi 1 segitiga tepat setengahnya (20 satuan²)!'
      : 'Coba geser titik oranye di puncak segitiga (langsung di gambar atau lewat slider), lalu putar duplikatnya 180°!';

  return (
    <section className="space-y-6 animate-pop">
      {/* Header & Maskot Gema */}
      <div className="bg-white rounded-3xl shadow-sm border border-emerald-200/80 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
          <span className="font-extrabold text-orange-800">
            L-05 · Eksplorasi Segitiga (Draw Conclusions &amp; Justify)
          </span>
          <span className="font-bold text-amber-800">
            🏅 Target Lencana: Master Puncak
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-800 mb-4">
          Rahasia Titik Puncak &amp; Faktor ½ pada Segitiga
        </h2>

        <GemaDialogue expression={gemaExpression} title={gemaTitle} tone="amber">
          {gemaMsg}
        </GemaDialogue>
      </div>

      {/* Kanvas Interaktif L-05 */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
          <div className="p-3 rounded-2xl bg-sky-50 border border-sky-200 text-center">
            <div className="text-xs font-bold text-sky-700">Alas (a)</div>
            <div className="text-xl font-display font-extrabold text-sky-900">
              8 satuan
            </div>
          </div>
          <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-center">
            <div className="text-xs font-bold text-rose-700">Tinggi (t)</div>
            <div className="text-xl font-display font-extrabold text-rose-900">
              5 satuan
            </div>
          </div>
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <div className="text-xs font-bold text-slate-600">Luas Bingkai</div>
            <div className="text-xl font-display font-extrabold text-slate-800">
              40 satuan²
            </div>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-50 border-2 border-emerald-400 text-center shadow-xs">
            <div className="text-xs font-bold text-emerald-700">Luas Segitiga</div>
            <div className="text-xl font-display font-extrabold text-emerald-800">
              20 satuan²
            </div>
          </div>
        </div>

        {/* SVG Kanvas Segitiga */}
        <div className="relative w-full overflow-hidden rounded-2xl bg-slate-50 border-2 border-slate-200 p-2 sm:p-3">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2 px-1">
            <span className="px-3 py-1 rounded-lg bg-emerald-100 text-emerald-900 text-xs font-extrabold">
              {triangleTypeLabel}
            </span>
            <span className="text-xs font-semibold text-slate-500">
              💡 Tips: Kamu bisa langsung menyeret titik oranye di puncak segitiga!
            </span>
          </div>

          <svg
            ref={svgRef}
            viewBox="0 0 640 250"
            className="w-full h-auto select-none"
            role="img"
            aria-label={`Simulasi segitiga dengan alas 8, tinggi 5, posisi puncak x=${apexX}, dan duplikat rotasi ${dupPct} persen`}
            onPointerDown={(e) => {
              if ((e.target as HTMLElement)?.id === 'l05-apex-handle') {
                isDraggingRef.current = true;
                svgRef.current?.setPointerCapture(e.pointerId);
              }
            }}
            onPointerMove={(e) => {
              if (isDraggingRef.current) {
                updateApexFromClientX(e.clientX);
              }
            }}
            onPointerUp={() => {
              isDraggingRef.current = false;
            }}
            onPointerCancel={() => {
              isDraggingRef.current = false;
            }}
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

            {/* Bingkai Persegi Panjang Transparan (8 x 5 = 40) */}
            <rect
              x={Ax}
              y={Cy}
              width={8 * cell}
              height={5 * cell}
              fill="#0ea5e9"
              fillOpacity="0.06"
              stroke="#94a3b8"
              strokeWidth="2"
              strokeDasharray="6,4"
            />

            {/* Garis rel horizontal untuk puncak */}
            <line
              x1={ox + 2 * cell}
              y1={Cy}
              x2={ox + 12 * cell}
              y2={Cy}
              stroke="#fdba74"
              strokeWidth="2"
              strokeDasharray="4,4"
            />

            {/* Garis perpanjangan alas jika tumpul */}
            {apexX > 8 && (
              <line
                x1={Bx}
                y1={By}
                x2={Cx}
                y2={By}
                stroke="#64748b"
                strokeWidth="2"
                strokeDasharray="5,4"
              />
            )}

            {/* Duplikat Segitiga (berputar 180° di sekitar titik tengah BC) */}
            {dupPct > 0 && (
              <g transform={`rotate(${angle} ${Mx} ${My})`}>
                <polygon
                  points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`}
                  fill="#f59e0b"
                  fillOpacity="0.45"
                  stroke="#d97706"
                  strokeWidth="2.2"
                />
              </g>
            )}

            {/* Segitiga Utama */}
            <polygon
              points={`${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}`}
              fill="#10b981"
              fillOpacity="0.42"
              stroke="#047857"
              strokeWidth="2.8"
            />

            {/* Garis Alas Biru */}
            <line
              x1={Ax}
              y1={Ay}
              x2={Bx}
              y2={By}
              stroke="#0284c7"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <text
              x={(Ax + Bx) / 2}
              y={Ay + 20}
              textAnchor="middle"
              fontSize="13"
              fontWeight="800"
              fill="#0369a1"
            >
              alas (a) = 8 satuan
            </text>

            {/* Garis Tinggi Merah Putus-putus + Tanda Siku-siku */}
            <line
              x1={Cx}
              y1={Cy}
              x2={Cx}
              y2={Ay}
              stroke="#dc2626"
              strokeWidth="2.5"
              strokeDasharray="6,4"
            />
            <rect
              x={Cx - (apexX >= 8 ? 11 : 0)}
              y={Ay - 11}
              width="11"
              height="11"
              fill="none"
              stroke="#dc2626"
              strokeWidth="2"
            />
            <text
              x={Cx + 8}
              y={(Cy + Ay) / 2 + 4}
              fontSize="12"
              fontWeight="800"
              fill="#dc2626"
            >
              t = 5
            </text>

            {/* Titik Puncak Oranye (Bisa Ditarik Langsung) */}
            <circle
              id="l05-apex-handle"
              cx={Cx}
              cy={Cy}
              r="11"
              fill="#f97316"
              stroke="#ffffff"
              strokeWidth="3"
              className="draggable-handle"
            />
            <text
              x={Cx}
              y={Cy - 14}
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill="#c2410c"
              className="pointer-events-none"
            >
              Geser Aku!
            </text>
          </svg>
        </div>

        {/* 2 Kontrol Utama: Shear & Duplikat 180° */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-4 rounded-2xl bg-orange-50/80 border-2 border-orange-200 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="l05-slider-apex"
                className="font-display font-extrabold text-orange-950 text-sm sm:text-base"
              >
                🟠 Fitur A: Geser Titik Puncak (Shear)
              </label>
              <span className="px-2.5 py-0.5 rounded-lg bg-orange-500 text-white font-mono text-xs font-extrabold tabular-nums">
                x = {apexX.toFixed(1)}
              </span>
            </div>
            <input
              id="l05-slider-apex"
              type="range"
              min={0}
              max={10}
              step={0.5}
              value={apexX}
              onChange={(e) => onChangeApexX(parseFloat(e.target.value))}
              className="w-full gemar-slider gemar-slider-orange"
            />
            <div className="flex justify-between text-[11px] font-semibold text-orange-900">
              <span>0 (Siku-siku)</span>
              <span>4 (Lancip)</span>
              <span>8 (Siku-siku)</span>
              <span>10 (Tumpul)</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-sky-50/80 border-2 border-sky-200 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="l05-slider-dup"
                className="font-display font-extrabold text-sky-950 text-sm sm:text-base"
              >
                🔄 Fitur B: Duplikat &amp; Putar 180°
              </label>
              <span className="px-2.5 py-0.5 rounded-lg bg-sky-600 text-white font-mono text-xs font-extrabold tabular-nums">
                {dupPct}%
              </span>
            </div>
            <input
              id="l05-slider-dup"
              type="range"
              min={0}
              max={100}
              step={1}
              value={dupPct}
              onChange={(e) => {
                stopAnim();
                onChangeDupPct(parseInt(e.target.value, 10));
              }}
              className="w-full gemar-slider gemar-slider-sky"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-sky-900 font-medium">
                {dupPct === 100
                  ? '✨ Menyatu presisi! 2 segitiga = Jajar Genjang (Luas 40), 1 segitiga = 20!'
                  : 'Geser ke 100% untuk melihat 2 segitiga menyatu!'}
              </span>
              <button
                type="button"
                onClick={handleAnimateDup}
                className="px-3 py-1.5 min-h-[36px] rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold shrink-0 shadow-xs transition-colors flex items-center gap-1"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Putar Otomatis</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Aktivitas Penalaran L-05: Susun Rumus & Justifikasi */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 space-y-6">
        <div className="space-y-4">
          <div>
            <div className="text-xs font-extrabold text-indigo-700 mb-1">
              Aktivitas 1 · Susun Rumus Segitiga
            </div>
            <h3 className="text-xl font-display font-extrabold text-slate-800">
              Klik kartu simbol untuk menyusun rumus luas segitiga!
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
                  aria-label={`Kotak rumus segitiga ${idx + 1}: ${val || 'kosong'}`}
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 font-mono font-extrabold text-xl flex items-center justify-center shadow-xs transition-colors ${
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
            Aktivitas 2 · Justifikasi Penalaran
          </div>
          <h3 className="text-lg font-display font-extrabold text-slate-800">
            Mengapa luas segitiga selalu setengah dari luas persegi
            panjang/jajar genjang pembungkusnya?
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

      {/* Kartu Refleksi Mini L-05 */}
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
            &ldquo;Aha! Ternyata walaupun titik puncak segitiga digeser ke kiri
            atau ke kanan, luasnya tetap sama karena...&rdquo;
          </div>
          <textarea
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
            <span>Kembali ke L-04</span>
          </button>

          <button
            type="button"
            onClick={handleComplete}
            className="px-6 py-3.5 min-h-[46px] rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-extrabold text-sm sm:text-base shadow-md hover:shadow-lg transition-all flex items-center gap-2"
          >
            <Award className="w-5 h-5" aria-hidden="true" />
            <span>Simpan Refleksi &amp; Buka L-06</span>
          </button>
        </div>
      </div>
    </section>
  );
};
