import React, { useState } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import { GemaDialogue } from './GemaMascot';

interface L02PemantikProps {
  initialChoice: string;
  initialReason: string;
  completed: boolean;
  onSelectChoice: (choice: string) => void;
  onSubmit: (choice: string, reason: string) => void;
  onBack: () => void;
  onPlayError: () => void;
}

const CHOICES = [
  {
    value: 'Taman A lebih luas',
    icon: '🌿',
    desc: 'Persegi panjang butuh lebih banyak rumput',
  },
  {
    value: 'Taman B lebih luas',
    icon: '🌼',
    desc: 'Jajar genjang butuh lebih banyak rumput',
  },
  {
    value: 'Keduanya sama luas',
    icon: '⚖️',
    desc: 'Jumlah rumput yang dibutuhkan sama',
  },
];

export const L02Pemantik: React.FC<L02PemantikProps> = ({
  initialChoice,
  initialReason,
  completed,
  onSelectChoice,
  onSubmit,
  onBack,
  onPlayError,
}) => {
  const [choice, setChoice] = useState(initialChoice);
  const [reason, setReason] = useState(initialReason);
  const [errorMsg, setErrorMsg] = useState('');

  const cell = 30;
  const cols = 11;
  const rows = 6;
  const ox = 25;
  const oy = 20;

  // Taman A: 6 x 4 (col 2..8, row 1..5)
  const ax = ox + 2 * cell;
  const ay = oy + 1 * cell;
  const aw = 6 * cell;
  const ah = 4 * cell;

  // Taman B: Jajar genjang alas 6, tinggi 4, offset 3 (sisi miring = 5)
  const bx1 = ox + 1 * cell;
  const by1 = oy + 5 * cell;
  const bx2 = ox + 7 * cell;
  const by2 = oy + 5 * cell;
  const bx3 = ox + 10 * cell;
  const by3 = oy + 1 * cell;
  const bx4 = ox + 4 * cell;
  const by4 = oy + 1 * cell;

  const handleChoiceClick = (val: string) => {
    setChoice(val);
    setErrorMsg('');
    onSelectChoice(val);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = reason.trim();
    if (!choice) {
      onPlayError();
      setErrorMsg(
        'Pilih dulu salah satu taman (Taman A, Taman B, atau Keduanya sama luas) ya!'
      );
      return;
    }
    if (trimmed.length < 6) {
      onPlayError();
      setErrorMsg(
        'Yuk tuliskan alasan singkatmu dulu (minimal 6 karakter) agar Gema bisa mencatat pemikiranmu!'
      );
      return;
    }
    setErrorMsg('');
    onSubmit(choice, trimmed);
  };

  const renderGridLines = () => (
    <>
      {Array.from({ length: cols + 1 }).map((_, c) => {
        const x = ox + c * cell;
        return (
          <line
            key={`vc-${c}`}
            x1={x}
            y1={oy}
            x2={x}
            y2={oy + rows * cell}
            stroke="#cbd5e1"
            strokeWidth="1"
          />
        );
      })}
      {Array.from({ length: rows + 1 }).map((_, r) => {
        const y = oy + r * cell;
        return (
          <line
            key={`hr-${r}`}
            x1={ox}
            y1={y}
            x2={ox + cols * cell}
            y2={y}
            stroke="#cbd5e1"
            strokeWidth="1"
          />
        );
      })}
    </>
  );

  return (
    <section className="space-y-6 animate-pop">
      {/* Header Layar + Dialog Maskot Gema */}
      <div className="bg-white rounded-3xl shadow-sm border border-emerald-200/80 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
          <span className="font-extrabold text-emerald-800">
            L-02 · Masalah Pemantik (Analyze)
          </span>
          <span className="font-medium text-slate-500">
            Tanpa rumus dulu ya — gunakan pengamatanmu!
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-800 mb-4">
          Taman Mana yang Lebih Luas?
        </h2>

        <GemaDialogue
          expression={completed ? 'celebrate' : 'thinking'}
          title={
            completed
              ? 'Gema · Dugaanmu Sudah Tercatat!'
              : 'Gema bertanya kepadamu:'
          }
          tone="emerald"
        >
          {completed ? (
            <>
              Kamu sudah memilih <strong>&ldquo;{choice}&rdquo;</strong>. Kamu
              bisa memperbarui alasanmu di sini atau langsung lanjut ke Pos L-03
              untuk mulai membuktikannya!
            </>
          ) : (
            <>
              Coba perhatikan <strong>Taman A</strong> dan{' '}
              <strong>Taman B</strong> di bawah ini baik-baik. Menurut
              intuisimu, taman mana yang butuh rumput lebih banyak? Jangan takut
              salah ya—semua ilmuwan hebat memulai dari dugaan!
            </>
          )}
        </GemaDialogue>
      </div>

      {/* Visual 2 Petak Taman di atas Grid 1x1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Taman A: Persegi Panjang 6 x 4 */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-5 flex flex-col items-center justify-between">
          <div className="w-full flex items-center justify-between mb-3">
            <span className="px-3.5 py-1 rounded-xl bg-emerald-600 text-white font-display font-extrabold text-sm">
              🌿 Taman A
            </span>
            <span className="text-xs font-semibold text-slate-600">
              1 petak = 1 satuan luas
            </span>
          </div>
          <div className="w-full overflow-hidden rounded-2xl bg-slate-50 border border-slate-200 p-2">
            <svg
              viewBox="0 0 380 230"
              className="w-full h-auto"
              role="img"
              aria-label="Diagram Taman A berbentuk persegi panjang 6 kali 4 satuan di atas grid"
            >
              {renderGridLines()}
              <rect
                x={ax}
                y={ay}
                width={aw}
                height={ah}
                fill="#22c55e"
                fillOpacity="0.38"
                stroke="#15803d"
                strokeWidth="3"
                rx="2"
              />
              {[1, 2, 3, 4, 5].map((i) => (
                <line
                  key={`av-${i}`}
                  x1={ax + i * cell}
                  y1={ay}
                  x2={ax + i * cell}
                  y2={ay + ah}
                  stroke="#15803d"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
              ))}
              {[1, 2, 3].map((j) => (
                <line
                  key={`ah-${j}`}
                  x1={ax}
                  y1={ay + j * cell}
                  x2={ax + aw}
                  y2={ay + j * cell}
                  stroke="#15803d"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
              ))}
              <text
                x={ax + aw / 2}
                y={ay + ah + 20}
                textAnchor="middle"
                fontSize="13"
                fontWeight="800"
                fill="#15803d"
              >
                6 satuan
              </text>
              <text
                x={ax - 12}
                y={ay + ah / 2 + 4}
                textAnchor="end"
                fontSize="13"
                fontWeight="800"
                fill="#15803d"
              >
                4
              </text>
            </svg>
          </div>
          <p className="mt-3 text-sm text-slate-600 text-center">
            Bentuk persegi panjang: panjang <strong>6 satuan</strong> dan lebar{' '}
            <strong>4 satuan</strong>.
          </p>
        </div>

        {/* Taman B: Jajar Genjang alas 6, tinggi 4, sisi miring 5 */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-5 flex flex-col items-center justify-between">
          <div className="w-full flex items-center justify-between mb-3">
            <span className="px-3.5 py-1 rounded-xl bg-sky-600 text-white font-display font-extrabold text-sm">
              🌼 Taman B
            </span>
            <span className="text-xs font-semibold text-slate-600">
              1 petak = 1 satuan luas
            </span>
          </div>
          <div className="w-full overflow-hidden rounded-2xl bg-slate-50 border border-slate-200 p-2">
            <svg
              viewBox="0 0 380 230"
              className="w-full h-auto"
              role="img"
              aria-label="Diagram Taman B berbentuk jajar genjang dengan alas 6, tinggi 4, dan sisi miring 5 satuan di atas grid"
            >
              {renderGridLines()}
              <polygon
                points={`${bx1},${by1} ${bx2},${by2} ${bx3},${by3} ${bx4},${by4}`}
                fill="#0ea5e9"
                fillOpacity="0.32"
                stroke="#0369a1"
                strokeWidth="2.5"
              />
              {/* Sisi miring kiri disorot biru tegas */}
              <line
                x1={bx1}
                y1={by1}
                x2={bx4}
                y2={by4}
                stroke="#2563eb"
                strokeWidth="3.5"
              />
              {/* Garis tinggi merah putus-putus + tanda siku-siku */}
              <line
                x1={bx4}
                y1={by4}
                x2={bx4}
                y2={by1}
                stroke="#dc2626"
                strokeWidth="2.5"
                strokeDasharray="6,4"
              />
              <rect
                x={bx4}
                y={by1 - 12}
                width="12"
                height="12"
                fill="none"
                stroke="#dc2626"
                strokeWidth="2"
              />
              {/* Alas hijau tegas */}
              <line
                x1={bx1}
                y1={by1}
                x2={bx2}
                y2={by2}
                stroke="#15803d"
                strokeWidth="3.5"
              />
              <text
                x={(bx1 + bx2) / 2}
                y={by1 + 20}
                textAnchor="middle"
                fontSize="13"
                fontWeight="800"
                fill="#15803d"
              >
                alas = 6 satuan
              </text>
              <text
                x={bx4 + 8}
                y={(by4 + by1) / 2 + 4}
                textAnchor="start"
                fontSize="12"
                fontWeight="800"
                fill="#dc2626"
              >
                t = 4
              </text>
              <text
                x={(bx1 + bx4) / 2 - 14}
                y={(by1 + by4) / 2 - 4}
                textAnchor="end"
                fontSize="12"
                fontWeight="800"
                fill="#2563eb"
              >
                s = 5
              </text>
            </svg>
          </div>
          <p className="mt-3 text-sm text-slate-600 text-center">
            Bentuk jajar genjang: alas <strong className="text-emerald-700">6</strong>,
            tinggi <strong className="text-rose-600">4</strong>, sisi miring{' '}
            <strong className="text-blue-600">5</strong> satuan.
          </p>
        </div>
      </div>

      {/* Panel Pilihan & Alasan Intuitif */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 space-y-5"
      >
        <div>
          <h3 className="text-lg font-display font-extrabold text-slate-800 mb-1">
            1. Menurutmu, taman mana yang membutuhkan rumput lebih banyak?
          </h3>
          <p className="text-sm text-slate-500">
            Pilih satu jawaban sesuai dugaan awalmu (tidak ada penalti salah di
            sini!).
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {CHOICES.map((c) => {
            const active = choice === c.value;
            return (
              <button
                key={c.value}
                type="button"
                onClick={() => handleChoiceClick(c.value)}
                aria-pressed={active}
                className={`p-4 min-h-[72px] rounded-2xl border-2 text-left transition-all flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  active
                    ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-200'
                    : 'border-slate-200 hover:border-emerald-300 bg-slate-50'
                }`}
              >
                <span className="text-2xl shrink-0" aria-hidden="true">
                  {c.icon}
                </span>
                <div>
                  <div className="font-display font-extrabold text-slate-800 text-sm sm:text-base">
                    {c.value}
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">{c.desc}</div>
                </div>
              </button>
            );
          })}
        </div>

        <div>
          <label
            htmlFor="l02-reason"
            className="block text-base font-display font-extrabold text-slate-800 mb-1.5"
          >
            2. Tuliskan alasanmu berdasarkan pengamatan gambar!{' '}
            <span className="text-rose-600">*</span>
          </label>
          <textarea
            id="l02-reason"
            rows={3}
            value={reason}
            onChange={(e) => {
              setReason(e.target.value);
              if (errorMsg) setErrorMsg('');
            }}
            placeholder="Contoh: Menurutku Taman B lebih luas karena sisi miringnya 5 satuan, lebih panjang dari 4 satuan..."
            className="w-full rounded-2xl border-2 border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 p-3.5 text-sm sm:text-base outline-none transition-colors"
          />
          <div className="flex flex-wrap justify-between items-center mt-1.5 gap-2 text-xs text-slate-500">
            <span>
              Jawabanmu akan disimpan di Buku Arsitek untuk kita buktikan di Pos
              L-04.
            </span>
            <span className="font-mono tabular-nums">
              {reason.length} karakter
            </span>
          </div>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-semibold"
          >
            ⚠️ {errorMsg}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={onBack}
            className="px-5 py-3 min-h-[44px] rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-colors flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Peta</span>
          </button>

          <button
            type="submit"
            className="px-6 py-3.5 min-h-[46px] rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-extrabold text-sm sm:text-base shadow-md hover:shadow-lg transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            <span>Simpan Dugaan &amp; Lanjut</span>
          </button>
        </div>
      </form>
    </section>
  );
};
