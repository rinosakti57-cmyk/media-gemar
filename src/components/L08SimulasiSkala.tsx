import React, { useEffect, useState } from 'react';
import { ArrowLeft, Trophy } from 'lucide-react';
import { MoodOption } from '../types/gemar';
import { GemaDialogue } from './GemaMascot';

interface L08SimulasiSkalaProps {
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
  onSwitchShape: (shape: 'square' | 'triangle' | 'rect') => void;
  onSelectPrediction: (val: number) => void;
  onSliderChange: (
    prop: 'sqMult' | 'triMult' | 'rectPMult' | 'rectLMult',
    val: number
  ) => void;
  onUpdateMood: (mood: MoodOption) => void;
  onComplete: (reflectionText: string, mood: MoodOption) => void;
  onBack: () => void;
  onPlayPop: () => void;
  onPlaySuccess: () => void;
  onPlayError: () => void;
}

const MOODS: { label: Exclude<MoodOption, ''>; icon: string }[] = [
  { label: 'Paham Banget', icon: '😄' },
  { label: 'Lumayan Paham', icon: '🙂' },
  { label: 'Masih Agak Bingung', icon: '🤔' },
];

export const L08SimulasiSkala: React.FC<L08SimulasiSkalaProps> = ({
  shape,
  prediction,
  sqMult,
  triMult,
  rectPMult,
  rectLMult,
  tested2x,
  reflectionText: initialReflectionText,
  reflectionMood,
  completed,
  onSwitchShape,
  onSelectPrediction,
  onSliderChange,
  onUpdateMood,
  onComplete,
  onBack,
  onPlayPop,
  onPlaySuccess,
  onPlayError,
}) => {
  const [reflectionText, setReflectionText] = useState(initialReflectionText);
  const [completeError, setCompleteError] = useState('');

  useEffect(() => {
    setReflectionText(initialReflectionText);
  }, [initialReflectionText]);

  const handleSelectPred = (val: number) => {
    onPlayPop();
    onSelectPrediction(val);
    setCompleteError('');
  };

  const handleSlider = (
    prop: 'sqMult' | 'triMult' | 'rectPMult' | 'rectLMult',
    rawVal: string
  ) => {
    onPlayPop();
    const num = parseInt(rawVal, 10);
    if (prop === 'sqMult' && num === 2 && !tested2x) {
      onPlaySuccess();
      setCompleteError('');
    }
    onSliderChange(prop, num);
  };

  const handleComplete = () => {
    const trimmed = reflectionText.trim();
    if (!tested2x) {
      onPlayError();
      setCompleteError(
        'Uji dulu Tantangan Prediksi pada Tab Persegi (geser pengali sisi ke 2×) sebelum mengklaim lencana ya!'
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

  // Hitung luas awal, luas baru, & skala grafik batang
  let initArea = 9;
  let newArea = 9;
  let maxArea = 81;

  if (shape === 'square') {
    const s1 = 3 * sqMult;
    initArea = 9;
    newArea = s1 * s1;
    maxArea = 81;
  } else if (shape === 'triangle') {
    const a1 = 4 * triMult;
    initArea = 6;
    newArea = (a1 * 3) / 2;
    maxArea = 18;
  } else {
    const p1 = 3 * rectPMult;
    const l1 = 2 * rectLMult;
    initArea = 6;
    newArea = p1 * l1;
    maxArea = 54;
  }

  const ratio = newArea / initArea;

  // Status Gema dinamis
  let gemaExpr: 'friendly' | 'thinking' | 'celebrate' = 'friendly';
  let gemaTitle = 'Gema · Lab Eksperimen Skala';
  let gemaMsg: React.ReactNode =
    'Geser slider pengali ukuran, lalu amati garis putus-putus pembagi dan grafik batang real-time di sebelah kanan!';

  if (completed) {
    gemaExpr = 'celebrate';
    gemaTitle = 'Gema · Ilmuwan Pola Hebat!';
    gemaMsg =
      'Kamu sudah membuktikan hubungan skala ukuran terhadap luas bangun datar. Silakan bebas bereksperimen lagi atau lanjut ke Pos L-09!';
  } else if (shape === 'square' && !prediction) {
    gemaExpr = 'thinking';
    gemaTitle = 'Gema menantangmu menebak!';
    gemaMsg = (
      <>
        Sebelum menggeser slider Persegi, pilih dulu tebakanmu di kotak{' '}
        <strong>Tantangan Prediksi</strong> di bawah ini ya!
      </>
    );
  } else if (shape === 'square' && tested2x && sqMult === 2) {
    gemaExpr = 'celebrate';
    gemaTitle = 'Gema · Lihat Hasil Pembuktiannya!';
    gemaMsg = (
      <>
        Hitung kotak putus-putus di dalam Persegi Baru! Ada{' '}
        <strong>4 buah</strong> persegi awal di dalamnya. Jadi luasnya menjadi{' '}
        <strong>4× lipat</strong> (36 satuan²)!
      </>
    );
  } else if (shape === 'square' && prediction) {
    gemaExpr = 'friendly';
    gemaTitle = 'Gema · Prediksi Tercatat!';
    gemaMsg = (
      <>
        Kamu menebak <strong>{prediction} kali lipat</strong>. Sekarang slider
        sudah terbuka! Geser pengali sisi Persegi ke <strong>2×</strong> untuk
        membuktikan tebakanmu!
      </>
    );
  }

  const sqSliderLocked = prediction === null;

  return (
    <section className="space-y-6 animate-pop">
      {/* Header & Maskot Gema */}
      <div className="bg-white rounded-3xl shadow-sm border border-amber-200/80 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
          <span className="font-extrabold text-amber-800">
            L-08 · Simulasi &ldquo;Apa Jadinya Jika...&rdquo; (Analyze &amp; Draw
            Conclusions)
          </span>
          <span className="font-bold text-amber-800">
            🔬 Target Lencana: Ilmuwan Pola
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-800 mb-4">
          Eksperimen Perubahan Ukuran &amp; Luas Bangun
        </h2>

        <GemaDialogue expression={gemaExpr} title={gemaTitle} tone="amber">
          {gemaMsg}
        </GemaDialogue>
      </div>

      {/* Tab Pemilih 3 Eksperimen Bangun */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => {
            onPlayPop();
            onSwitchShape('square');
          }}
          aria-pressed={shape === 'square'}
          className={`p-4 min-h-[72px] rounded-2xl border-2 text-left transition-colors ${
            shape === 'square'
              ? 'bg-emerald-50 border-emerald-500'
              : 'bg-white border-slate-200 hover:border-emerald-300'
          }`}
        >
          <div className="font-display font-extrabold text-emerald-950">
            🟩 1. Persegi
          </div>
          <div className="text-xs text-emerald-800 mt-0.5">
            Sisi awal = 3 satuan (pengali 1× s.d. 3×)
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            onPlayPop();
            onSwitchShape('triangle');
          }}
          aria-pressed={shape === 'triangle'}
          className={`p-4 min-h-[72px] rounded-2xl border-2 text-left transition-colors ${
            shape === 'triangle'
              ? 'bg-sky-50 border-sky-500'
              : 'bg-white border-slate-200 hover:border-sky-300'
          }`}
        >
          <div className="font-display font-extrabold text-slate-800">
            📐 2. Segitiga
          </div>
          <div className="text-xs text-slate-600 mt-0.5">
            Alas awal = 4, tinggi tetap = 3 (pengali alas 1× s.d. 3×)
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            onPlayPop();
            onSwitchShape('rect');
          }}
          aria-pressed={shape === 'rect'}
          className={`p-4 min-h-[72px] rounded-2xl border-2 text-left transition-colors ${
            shape === 'rect'
              ? 'bg-amber-50 border-amber-500'
              : 'bg-white border-slate-200 hover:border-amber-300'
          }`}
        >
          <div className="font-display font-extrabold text-slate-800">
            ▭ 3. Persegi Panjang
          </div>
          <div className="text-xs text-slate-600 mt-0.5">
            p = 3, l = 2 (2 slider pengali terpisah 1× s.d. 3×)
          </div>
        </button>
      </div>

      {/* Tantangan Prediksi Dulu (Khusus Tab Persegi) */}
      {shape === 'square' && (
        <div className="bg-gradient-to-r from-indigo-50 to-sky-50 rounded-3xl border-2 border-indigo-200 p-5 sm:p-6 space-y-4">
          <div className="flex items-start gap-3">
            <span className="text-2xl shrink-0" aria-hidden="true">
              🤔
            </span>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-700">
                Tantangan Prediksi Dulu!
              </div>
              <h3 className="text-lg font-display font-extrabold text-slate-800 mt-0.5">
                Jika panjang sisi persegi dibuat 2 kali lebih panjang, luasnya
                menjadi berapa kali lipat?
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[2, 4, 6].map((val) => {
              const active = prediction === val;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => handleSelectPred(val)}
                  aria-pressed={active}
                  className={`p-3.5 min-h-[48px] rounded-2xl border-2 font-display font-extrabold text-sm sm:text-base transition-colors ${
                    active
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                      : 'bg-white border-slate-200 hover:border-indigo-400 text-slate-800'
                  }`}
                >
                  {val} kali lipat
                </button>
              );
            })}
          </div>

          {prediction !== null && tested2x && (
            <div
              role="status"
              className={`p-3.5 rounded-2xl text-sm font-semibold border ${
                prediction === 4
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              {prediction === 4 ? (
                <>
                  🎉 <strong>Prediksimu TEPAT!</strong> Saat sisi persegi
                  dikali 2, panjang dan lebarnya sama-sama dikali 2, sehingga
                  luasnya menjadi 2 × 2 = <strong>4 kali lipat</strong>!
                </>
              ) : (
                <>
                  💡 <strong>Penemuan Seru!</strong> Tadi kamu menebak{' '}
                  {prediction}× lipat, tetapi simulasi membuktikan persegi awal
                  muat <strong>4 kali</strong> di dalam persegi baru (Luas
                  menjadi <strong>4× lipat</strong>)!
                </>
              )}
            </div>
          )}

          {prediction !== null && !tested2x && (
            <div
              role="status"
              className="p-3.5 rounded-2xl text-sm font-semibold bg-indigo-50 border border-indigo-200 text-indigo-900"
            >
              ✅ Tebakanmu (<strong>{prediction} kali lipat</strong>) sudah
              dicatat! Sekarang geser slider pengali sisi ke <strong>2×</strong>{' '}
              di bawah untuk mengujinya.
            </div>
          )}
        </div>
      )}

      {/* Area Simulasi: Slider + Kanvas SVG + Grafik Batang Real-time */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-5 sm:p-6 space-y-6">
        {/* Panel Slider Dinamis */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
          {shape === 'square' && (
            <div className="md:col-span-2 space-y-2">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <label
                  htmlFor="l08-sq-slider"
                  className="font-display font-extrabold text-sm sm:text-base text-emerald-950"
                >
                  Pengali Panjang Sisi Persegi (sisi awal = 3 satuan)
                </label>
                <span className="px-3 py-0.5 rounded-lg bg-emerald-600 text-white text-xs font-mono font-extrabold tabular-nums">
                  {sqMult}× (sisi = {3 * sqMult})
                </span>
              </div>
              <input
                id="l08-sq-slider"
                type="range"
                min={1}
                max={3}
                step={1}
                value={sqMult}
                disabled={sqSliderLocked}
                onChange={(e) => handleSlider('sqMult', e.target.value)}
                className="w-full gemar-slider"
              />
              <div className="flex justify-between text-xs font-bold text-slate-600 font-mono tabular-nums">
                <span>1× (sisi 3)</span>
                <span>2× (sisi 6)</span>
                <span>3× (sisi 9)</span>
              </div>
              {sqSliderLocked && (
                <p className="text-xs text-rose-700 font-bold">
                  🔒 Pilih dulu tebakanmu pada Tantangan Prediksi di atas untuk
                  membuka slider!
                </p>
              )}
            </div>
          )}

          {shape === 'triangle' && (
            <div className="md:col-span-2 space-y-2">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <label
                  htmlFor="l08-tri-slider"
                  className="font-display font-extrabold text-sm sm:text-base text-sky-950"
                >
                  Pengali Alas Segitiga (alas awal = 4, tinggi TETAP = 3)
                </label>
                <span className="px-3 py-0.5 rounded-lg bg-sky-600 text-white text-xs font-mono font-extrabold tabular-nums">
                  {triMult}× (alas = {4 * triMult})
                </span>
              </div>
              <input
                id="l08-tri-slider"
                type="range"
                min={1}
                max={3}
                step={1}
                value={triMult}
                onChange={(e) => handleSlider('triMult', e.target.value)}
                className="w-full gemar-slider gemar-slider-sky"
              />
              <div className="flex justify-between text-xs font-bold text-slate-600 font-mono tabular-nums">
                <span>1× (alas 4)</span>
                <span>2× (alas 8)</span>
                <span>3× (alas 12)</span>
              </div>
            </div>
          )}

          {shape === 'rect' && (
            <>
              <div className="space-y-2">
                <div className="flex justify-between items-center gap-2">
                  <label
                    htmlFor="l08-rect-p-slider"
                    className="font-display font-extrabold text-sm text-amber-950"
                  >
                    Pengali Panjang (p awal = 3)
                  </label>
                  <span className="px-2.5 py-0.5 rounded-lg bg-amber-500 text-white text-xs font-mono font-extrabold tabular-nums">
                    {rectPMult}× (p = {3 * rectPMult})
                  </span>
                </div>
                <input
                  id="l08-rect-p-slider"
                  type="range"
                  min={1}
                  max={3}
                  step={1}
                  value={rectPMult}
                  onChange={(e) => handleSlider('rectPMult', e.target.value)}
                  className="w-full gemar-slider gemar-slider-amber"
                />
                <div className="flex justify-between text-xs font-bold text-slate-600 font-mono tabular-nums">
                  <span>1×</span>
                  <span>2×</span>
                  <span>3×</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center gap-2">
                  <label
                    htmlFor="l08-rect-l-slider"
                    className="font-display font-extrabold text-sm text-emerald-950"
                  >
                    Pengali Lebar (l awal = 2)
                  </label>
                  <span className="px-2.5 py-0.5 rounded-lg bg-emerald-600 text-white text-xs font-mono font-extrabold tabular-nums">
                    {rectLMult}× (l = {2 * rectLMult})
                  </span>
                </div>
                <input
                  id="l08-rect-l-slider"
                  type="range"
                  min={1}
                  max={3}
                  step={1}
                  value={rectLMult}
                  onChange={(e) => handleSlider('rectLMult', e.target.value)}
                  className="w-full gemar-slider"
                />
                <div className="flex justify-between text-xs font-bold text-slate-600 font-mono tabular-nums">
                  <span>1×</span>
                  <span>2×</span>
                  <span>3×</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Kanvas SVG Berdampingan + Grafik Batang */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Kanvas SVG Bangun Awal vs Bangun Baru */}
          <div className="lg:col-span-8 bg-slate-50 rounded-2xl border-2 border-slate-200 p-3 flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2 px-1">
              <span className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
                Perbandingan Visual di Atas Grid Satuan
              </span>
              <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-mono font-extrabold shadow-xs tabular-nums">
                {ratio === 1
                  ? 'Luas tetap 1× lipat'
                  : `Luas menjadi ${ratio}× lipat!`}
              </span>
            </div>

            <div className="flex-1 flex items-center justify-center">
              <svg
                viewBox="0 0 580 280"
                className="w-full h-auto select-none"
                role="img"
                aria-label={`Perbandingan bangun awal dengan luas ${initArea} dan bangun baru dengan luas ${newArea}, yaitu ${ratio} kali lipat`}
              >
                {shape === 'square' &&
                  (() => {
                    const m = sqMult;
                    const s0 = 3;
                    const s1 = 3 * m;
                    const cell = 22;
                    const x0 = 30;
                    const y0 = 175;
                    const x1 = 175;
                    const y1 = 240 - s1 * cell;
                    return (
                      <>
                        <text
                          x={x0 + (s0 * cell) / 2}
                          y={y0 - 10}
                          textAnchor="middle"
                          fontSize="13"
                          fontWeight="800"
                          fill="#0369a1"
                        >
                          Bangun Awal (3×3)
                        </text>
                        <rect
                          x={x0}
                          y={y0}
                          width={s0 * cell}
                          height={s0 * cell}
                          fill="#0ea5e9"
                          fillOpacity="0.35"
                          stroke="#0284c7"
                          strokeWidth="2.5"
                        />
                        {Array.from({ length: s0 - 1 }).map((_, idx) => {
                          const i = idx + 1;
                          return (
                            <React.Fragment key={`sq0-${i}`}>
                              <line
                                x1={x0 + i * cell}
                                y1={y0}
                                x2={x0 + i * cell}
                                y2={y0 + s0 * cell}
                                stroke="#0284c7"
                                strokeOpacity="0.35"
                              />
                              <line
                                x1={x0}
                                y1={y0 + i * cell}
                                x2={x0 + s0 * cell}
                                y2={y0 + i * cell}
                                stroke="#0284c7"
                                strokeOpacity="0.35"
                              />
                            </React.Fragment>
                          );
                        })}
                        <text
                          x={x0 + (s0 * cell) / 2}
                          y={y0 + s0 * cell + 18}
                          textAnchor="middle"
                          fontSize="12"
                          fontWeight="800"
                          fill="#0369a1"
                        >
                          Luas = 9
                        </text>

                        <text
                          x={x1 + (s1 * cell) / 2}
                          y={y1 - 10}
                          textAnchor="middle"
                          fontSize="13"
                          fontWeight="800"
                          fill="#047857"
                        >
                          Bangun Baru ({s1}×{s1})
                        </text>
                        <rect
                          x={x1}
                          y={y1}
                          width={s1 * cell}
                          height={s1 * cell}
                          fill="#10b981"
                          fillOpacity="0.32"
                          stroke="#047857"
                          strokeWidth="2.5"
                        />
                        {Array.from({ length: s1 - 1 }).map((_, idx) => {
                          const i = idx + 1;
                          return (
                            <React.Fragment key={`sq1-${i}`}>
                              <line
                                x1={x1 + i * cell}
                                y1={y1}
                                x2={x1 + i * cell}
                                y2={y1 + s1 * cell}
                                stroke="#047857"
                                strokeOpacity="0.25"
                              />
                              <line
                                x1={x1}
                                y1={y1 + i * cell}
                                x2={x1 + s1 * cell}
                                y2={y1 + i * cell}
                                stroke="#047857"
                                strokeOpacity="0.25"
                              />
                            </React.Fragment>
                          );
                        })}
                        {Array.from({ length: m - 1 }).map((_, idx) => {
                          const k = idx + 1;
                          return (
                            <React.Fragment key={`sqd-${k}`}>
                              <line
                                x1={x1 + k * s0 * cell}
                                y1={y1}
                                x2={x1 + k * s0 * cell}
                                y2={y1 + s1 * cell}
                                stroke="#f97316"
                                strokeWidth="2.5"
                                strokeDasharray="6,4"
                              />
                              <line
                                x1={x1}
                                y1={y1 + k * s0 * cell}
                                x2={x1 + s1 * cell}
                                y2={y1 + k * s0 * cell}
                                stroke="#f97316"
                                strokeWidth="2.5"
                                strokeDasharray="6,4"
                              />
                            </React.Fragment>
                          );
                        })}
                        <text
                          x={x1 + (s1 * cell) / 2}
                          y={y1 + s1 * cell + 18}
                          textAnchor="middle"
                          fontSize="12"
                          fontWeight="800"
                          fill="#047857"
                        >
                          Luas = {newArea} ({m * m}× salinan awal)
                        </text>
                      </>
                    );
                  })()}

                {shape === 'triangle' &&
                  (() => {
                    const m = triMult;
                    const a0 = 4;
                    const t = 3;
                    const a1 = 4 * m;
                    const cell = 24;
                    const x0 = 30;
                    const baseY = 200;
                    const x1 = 180;
                    return (
                      <>
                        <text
                          x={x0 + (a0 * cell) / 2}
                          y={baseY - t * cell - 12}
                          textAnchor="middle"
                          fontSize="13"
                          fontWeight="800"
                          fill="#0369a1"
                        >
                          Awal (a=4, t=3)
                        </text>
                        <polygon
                          points={`${x0},${baseY} ${x0 + a0 * cell},${baseY} ${x0 + (a0 * cell) / 2},${baseY - t * cell}`}
                          fill="#0ea5e9"
                          fillOpacity="0.38"
                          stroke="#0284c7"
                          strokeWidth="2.5"
                        />
                        <text
                          x={x0 + (a0 * cell) / 2}
                          y={baseY + 20}
                          textAnchor="middle"
                          fontSize="12"
                          fontWeight="800"
                          fill="#0369a1"
                        >
                          Luas = 6
                        </text>

                        <text
                          x={x1 + (a1 * cell) / 2}
                          y={baseY - t * cell - 12}
                          textAnchor="middle"
                          fontSize="13"
                          fontWeight="800"
                          fill="#047857"
                        >
                          Baru (a={a1}, t=3)
                        </text>
                        <polygon
                          points={`${x1},${baseY} ${x1 + a1 * cell},${baseY} ${x1 + (a1 * cell) / 2},${baseY - t * cell}`}
                          fill="#10b981"
                          fillOpacity="0.35"
                          stroke="#047857"
                          strokeWidth="2.5"
                        />
                        {Array.from({ length: m - 1 }).map((_, idx) => {
                          const k = idx + 1;
                          return (
                            <line
                              key={`trid-${k}`}
                              x1={x1 + (a1 * cell) / 2}
                              y1={baseY - t * cell}
                              x2={x1 + k * a0 * cell}
                              y2={baseY}
                              stroke="#f97316"
                              strokeWidth="2.5"
                              strokeDasharray="6,4"
                            />
                          );
                        })}
                        <text
                          x={x1 + (a1 * cell) / 2}
                          y={baseY + 20}
                          textAnchor="middle"
                          fontSize="12"
                          fontWeight="800"
                          fill="#047857"
                        >
                          Luas = {newArea} ({m}× lipat)
                        </text>
                      </>
                    );
                  })()}

                {shape === 'rect' &&
                  (() => {
                    const mp = rectPMult;
                    const ml = rectLMult;
                    const p0 = 3;
                    const l0 = 2;
                    const p1 = 3 * mp;
                    const l1 = 2 * ml;
                    const cell = 26;
                    const x0 = 30;
                    const y0 = 180;
                    const x1 = 175;
                    const y1 = 232 - l1 * cell;
                    return (
                      <>
                        <text
                          x={x0 + (p0 * cell) / 2}
                          y={y0 - 10}
                          textAnchor="middle"
                          fontSize="13"
                          fontWeight="800"
                          fill="#0369a1"
                        >
                          Awal (3×2)
                        </text>
                        <rect
                          x={x0}
                          y={y0}
                          width={p0 * cell}
                          height={l0 * cell}
                          fill="#0ea5e9"
                          fillOpacity="0.35"
                          stroke="#0284c7"
                          strokeWidth="2.5"
                        />
                        <text
                          x={x0 + (p0 * cell) / 2}
                          y={y0 + l0 * cell + 18}
                          textAnchor="middle"
                          fontSize="12"
                          fontWeight="800"
                          fill="#0369a1"
                        >
                          Luas = 6
                        </text>

                        <text
                          x={x1 + (p1 * cell) / 2}
                          y={y1 - 10}
                          textAnchor="middle"
                          fontSize="13"
                          fontWeight="800"
                          fill="#047857"
                        >
                          Baru ({p1}×{l1})
                        </text>
                        <rect
                          x={x1}
                          y={y1}
                          width={p1 * cell}
                          height={l1 * cell}
                          fill="#10b981"
                          fillOpacity="0.32"
                          stroke="#047857"
                          strokeWidth="2.5"
                        />
                        {Array.from({ length: p1 - 1 }).map((_, idx) => {
                          const i = idx + 1;
                          return (
                            <line
                              key={`rv-${i}`}
                              x1={x1 + i * cell}
                              y1={y1}
                              x2={x1 + i * cell}
                              y2={y1 + l1 * cell}
                              stroke="#047857"
                              strokeOpacity="0.25"
                            />
                          );
                        })}
                        {Array.from({ length: l1 - 1 }).map((_, idx) => {
                          const j = idx + 1;
                          return (
                            <line
                              key={`rh-${j}`}
                              x1={x1}
                              y1={y1 + j * cell}
                              x2={x1 + p1 * cell}
                              y2={y1 + j * cell}
                              stroke="#047857"
                              strokeOpacity="0.25"
                            />
                          );
                        })}
                        {Array.from({ length: mp - 1 }).map((_, idx) => {
                          const kp = idx + 1;
                          return (
                            <line
                              key={`rdv-${kp}`}
                              x1={x1 + kp * p0 * cell}
                              y1={y1}
                              x2={x1 + kp * p0 * cell}
                              y2={y1 + l1 * cell}
                              stroke="#f97316"
                              strokeWidth="2.5"
                              strokeDasharray="6,4"
                            />
                          );
                        })}
                        {Array.from({ length: ml - 1 }).map((_, idx) => {
                          const kl = idx + 1;
                          return (
                            <line
                              key={`rdh-${kl}`}
                              x1={x1}
                              y1={y1 + kl * l0 * cell}
                              x2={x1 + p1 * cell}
                              y2={y1 + kl * l0 * cell}
                              stroke="#f97316"
                              strokeWidth="2.5"
                              strokeDasharray="6,4"
                            />
                          );
                        })}
                        <text
                          x={x1 + (p1 * cell) / 2}
                          y={y1 + l1 * cell + 18}
                          textAnchor="middle"
                          fontSize="12"
                          fontWeight="800"
                          fill="#047857"
                        >
                          Luas = {newArea} ({mp * ml}× salinan awal)
                        </text>
                      </>
                    );
                  })()}
              </svg>
            </div>

            <p className="text-xs text-slate-600 text-center mt-2">
              Garis putus-putus oranye pada <strong>Bangun Baru</strong>{' '}
              menunjukkan berapa banyak salinan <strong>Bangun Awal</strong>{' '}
              yang muat di dalamnya!
            </p>
          </div>

          {/* Grafik Batang Real-Time */}
          <div className="lg:col-span-4 bg-gradient-to-b from-white to-slate-50 rounded-2xl border-2 border-slate-200 p-4 flex flex-col justify-between">
            <div>
              <h3 className="font-display font-extrabold text-slate-800 text-base mb-1">
                📊 Grafik Luas Real-Time
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Bandingkan tinggi batang luas awal vs luas baru.
              </p>
            </div>

            <div className="flex items-end justify-around h-48 border-b-2 border-slate-300 pb-2 px-2 gap-4">
              <div className="flex flex-col items-center justify-end h-full w-20">
                <span className="text-sm font-mono font-black text-sky-700 mb-1 tabular-nums">
                  {initArea}
                </span>
                <div
                  className="w-12 rounded-t-xl bg-gradient-to-t from-sky-500 to-sky-400 transition-all duration-300 shadow-xs"
                  style={{
                    height: `${Math.max(12, (initArea / maxArea) * 100)}%`,
                  }}
                />
              </div>

              <div className="flex flex-col items-center justify-end h-full w-20">
                <span className="text-sm font-mono font-black text-emerald-700 mb-1 tabular-nums">
                  {newArea}
                </span>
                <div
                  className="w-12 rounded-t-xl bg-gradient-to-t from-emerald-600 to-emerald-400 transition-all duration-300 shadow-xs"
                  style={{
                    height: `${Math.max(12, (newArea / maxArea) * 100)}%`,
                  }}
                />
              </div>
            </div>

            <div className="flex justify-around text-xs font-extrabold text-slate-600 pt-2">
              <span>Bangun Awal</span>
              <span>Bangun Baru</span>
            </div>

            <div className="mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900 text-center font-mono tabular-nums">
              Luas Awal = {initArea} · Luas Baru = {newArea} ({ratio}× lipat)
            </div>
          </div>
        </div>
      </div>

      {/* Kartu Refleksi Mini L-08 */}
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
            &ldquo;Aha! Ternyata jika ukuran sisi persegi digandakan 2 kali,
            luasnya menjadi...&rdquo;
          </div>
          <textarea
            rows={2}
            value={reflectionText}
            onChange={(e) => {
              setReflectionText(e.target.value);
              if (completeError) setCompleteError('');
            }}
            placeholder="Tuliskan penemuan polamu di sini (contoh: menjadi 4 kali lipat karena 2 × 2 = 4)..."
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
            <span>Kembali ke L-07</span>
          </button>

          <button
            type="button"
            onClick={handleComplete}
            className="px-6 py-3.5 min-h-[46px] rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-extrabold text-sm sm:text-base shadow-md hover:shadow-lg transition-all flex items-center gap-2"
          >
            <Trophy className="w-5 h-5" aria-hidden="true" />
            <span>
              {completed
                ? 'Simpan Refleksi & Buka L-09'
                : 'Selesaikan L-08 & Buka L-09'}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
