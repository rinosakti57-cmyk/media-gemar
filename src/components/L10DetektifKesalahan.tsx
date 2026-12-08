import React, { useEffect, useState } from 'react';
import { ArrowLeft, ClipboardList, Trophy } from 'lucide-react';
import { MoodOption } from '../types/gemar';
import { GemaDialogue } from './GemaMascot';

interface CaseRow {
  text: string;
  wrong: boolean;
}

interface CaseCard {
  name: string;
  avatar: string;
  isWrongCard: boolean;
  rows: CaseRow[];
}

interface CaseData {
  subtitle: string;
  correctArea: number;
  cards: CaseCard[];
  reasons: { id: string; text: string }[];
  correctReason: string;
}

const CASES_DATA: Record<1 | 2, CaseData> = {
  1: {
    subtitle:
      'Bukti Gambar — Kasus 1: Taman Jajar Genjang (alas = 8 m, tinggi = 5 m, sisi miring = 6 m)',
    correctArea: 40,
    cards: [
      {
        name: 'Raka',
        avatar: '👦',
        isWrongCard: true,
        rows: [
          {
            text: '1. Diketahui: alas = 8 m, tinggi = 5 m, sisi miring = 6 m',
            wrong: false,
          },
          { text: '2. Rumus Luas = alas × sisi miring', wrong: true },
          { text: '3. Luas = 8 × 6 = 48 m²', wrong: true },
        ],
      },
      {
        name: 'Sinta',
        avatar: '👧',
        isWrongCard: false,
        rows: [
          {
            text: '1. Diketahui: alas = 8 m, tinggi = 5 m, sisi miring = 6 m',
            wrong: false,
          },
          { text: '2. Rumus Luas = alas × tinggi', wrong: false },
          { text: '3. Luas = 8 × 5 = 40 m²', wrong: false },
        ],
      },
    ],
    reasons: [
      {
        id: 'A',
        text: 'A. Raka keliru memakai sisi miring (6 m), padahal luas jajar genjang harus menggunakan tinggi yang tegak lurus alas (5 m).',
      },
      {
        id: 'B',
        text: 'B. Raka seharusnya menjumlahkan alas dan tinggi (8 + 5) bukan mengalikannya.',
      },
      {
        id: 'C',
        text: 'C. Sisi miring jajar genjang seharusnya dibagi 2 terlebih dahulu.',
      },
    ],
    correctReason: 'A',
  },
  2: {
    subtitle:
      'Bukti Gambar — Kasus 2: Taman Persegi (sisi 6 m) + Segitiga Siku-siku (alas 4 m, tinggi 6 m)',
    correctArea: 48,
    cards: [
      {
        name: 'Budi',
        avatar: '👦',
        isWrongCard: false,
        rows: [
          { text: '1. Luas Persegi = 6 × 6 = 36 m²', wrong: false },
          { text: '2. Luas Segitiga = ½ × 4 × 6 = 12 m²', wrong: false },
          { text: '3. Total Luas = 36 + 12 = 48 m²', wrong: false },
        ],
      },
      {
        name: 'Dina',
        avatar: '👧',
        isWrongCard: true,
        rows: [
          { text: '1. Luas Persegi = 6 × 6 = 36 m²', wrong: false },
          {
            text: '2. Luas Segitiga = alas × tinggi = 4 × 6 = 24 m²',
            wrong: true,
          },
          { text: '3. Total Luas = 36 + 24 = 60 m²', wrong: false },
        ],
      },
    ],
    reasons: [
      {
        id: 'A',
        text: 'A. Dina lupa mengalikan dengan ½ pada rumus luas segitiga (seharusnya ½ × 4 × 6 = 12 m²).',
      },
      {
        id: 'B',
        text: 'B. Dina salah menghitung luas persegi karena 6 × 6 seharusnya 12 m².',
      },
      {
        id: 'C',
        text: 'C. Dina seharusnya mengurangi luas persegi dengan luas segitiga.',
      },
    ],
    correctReason: 'A',
  },
};

const MOODS: { label: Exclude<MoodOption, ''>; icon: string }[] = [
  { label: 'Paham Banget', icon: '😄' },
  { label: 'Lumayan Paham', icon: '🙂' },
  { label: 'Masih Agak Bingung', icon: '🤔' },
];

interface L10DetektifKesalahanProps {
  activeCase: 1 | 2;
  c1: { errorFound: boolean; reasonSelected: string; solved: boolean };
  c2: { errorFound: boolean; reasonSelected: string; solved: boolean };
  reflectionText: string;
  reflectionMood: MoodOption;
  completed: boolean;
  onSwitchCase: (caseNum: 1 | 2) => void;
  onFoundError: (caseNum: 1 | 2) => void;
  onSelectReason: (caseNum: 1 | 2, reason: string) => void;
  onMarkCaseSolved: (caseNum: 1 | 2) => void;
  onUpdateMood: (mood: MoodOption) => void;
  onComplete: (reflectionText: string, mood: MoodOption) => void;
  onOpenSummary: () => void;
  onBack: () => void;
  onPlayPop: () => void;
  onPlaySuccess: () => void;
  onPlayError: () => void;
  onShowToast: (
    msg: string,
    type?: 'info' | 'success' | 'badge' | 'warn'
  ) => void;
}

export const L10DetektifKesalahan: React.FC<L10DetektifKesalahanProps> = ({
  activeCase,
  c1,
  c2,
  reflectionText: initialReflectionText,
  reflectionMood,
  completed,
  onSwitchCase,
  onFoundError,
  onSelectReason,
  onMarkCaseSolved,
  onUpdateMood,
  onComplete,
  onOpenSummary,
  onBack,
  onPlayPop,
  onPlaySuccess,
  onPlayError,
  onShowToast,
}) => {
  const [reflectionText, setReflectionText] = useState(initialReflectionText);
  const [completeError, setCompleteError] = useState('');

  const data = CASES_DATA[activeCase];
  const currentCaseState = activeCase === 1 ? c1 : c2;

  const [fixInput, setFixInput] = useState(
    currentCaseState.solved ? String(data.correctArea) : ''
  );
  const [fixFeedback, setFixFeedback] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);
  const [clickedRightRowHint, setClickedRightRowHint] = useState(false);

  useEffect(() => {
    setReflectionText(initialReflectionText);
  }, [initialReflectionText]);

  useEffect(() => {
    const cs = activeCase === 1 ? c1 : c2;
    const cd = CASES_DATA[activeCase];
    setFixInput(cs.solved ? String(cd.correctArea) : '');
    setFixFeedback(null);
    setClickedRightRowHint(false);
  }, [activeCase, c1, c2]);

  const handleSwitchCase = (num: 1 | 2) => {
    onPlayPop();
    onSwitchCase(num);
  };

  const handleClickRow = (isWrong: boolean) => {
    if (isWrong) {
      onPlaySuccess();
      setClickedRightRowHint(false);
      onFoundError(activeCase);
      onShowToast(
        '🔍 Tepat! Kamu menemukan baris langkah kerja yang keliru!',
        'success'
      );
    } else {
      onPlayError();
      setClickedRightRowHint(true);
      onShowToast('Baris ini sudah benar. Cari baris yang keliru ya!', 'warn');
    }
  };

  const handleSelectReason = (id: string) => {
    onPlayPop();
    setFixFeedback(null);
    onSelectReason(activeCase, id);
  };

  const handleSubmitFix = () => {
    const val = parseFloat(fixInput);
    if (
      val === data.correctArea &&
      currentCaseState.reasonSelected === data.correctReason
    ) {
      onPlaySuccess();
      onMarkCaseSolved(activeCase);
      setCompleteError('');
      setFixFeedback({
        ok: true,
        text: `🎉 Laporan Detektif Terverifikasi! Luas yang benar memang ${data.correctArea} m² dan alasanmu sangat tepat!`,
      });
    } else {
      onPlayError();
      setFixFeedback({
        ok: false,
        text: '🤔 Periksa kembali hasil luas total atau pilihan alasanmu ya!',
      });
    }
  };

  const handleComplete = () => {
    const trimmed = reflectionText.trim();
    if (!c1.solved || !c2.solved) {
      onPlayError();
      setCompleteError(
        'Pecahkan dulu kedua kasus detektif (Kasus 1 DAN Kasus 2) sampai terverifikasi ya!'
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

  // Status Gema
  let gemaExpr: 'friendly' | 'thinking' | 'celebrate' = 'thinking';
  let gemaTitle = 'Gema · Misi Detektif';
  let gemaMsg: React.ReactNode = (
    <>
      Periksa langkah kerja kedua tokoh di bawah ini.{' '}
      <strong>Klik langsung pada baris langkah kerja yang salah</strong>!
    </>
  );

  if (currentCaseState.solved) {
    gemaExpr = 'celebrate';
    gemaTitle = 'Gema · Kasus Terpecahkan!';
    gemaMsg =
      'Kerja detektif yang sangat teliti! Pastikan kedua kasus (Kasus 1 & Kasus 2) terpecahkan untuk mengklaim Lencana Detektif Geometri.';
  } else if (clickedRightRowHint) {
    gemaExpr = 'thinking';
    gemaTitle = 'Gema · Cek Lagi Ya!';
    gemaMsg =
      'Baris yang baru kamu klik itu sudah benar lho! Coba periksa rumus dan angka yang dipakai pada kartu sebelahnya.';
  } else if (currentCaseState.errorFound) {
    gemaExpr = 'celebrate';
    gemaTitle = 'Gema · Kesalahan Ditemukan!';
    gemaMsg = (
      <>
        Aha! Kamu berhasil menangkap baris yang keliru! Sekarang lengkapi panel{' '}
        <strong>Perbaikan &amp; Justifikasi</strong> di bawah.
      </>
    );
  }

  return (
    <section className="space-y-6 animate-pop">
      {/* Header & Maskot Gema */}
      <div className="bg-white rounded-3xl shadow-sm border border-rose-200/80 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
          <span className="font-extrabold text-rose-800">
            L-10 · Mode &ldquo;Detektif Kesalahan&rdquo; (Evaluate &amp; Justify)
          </span>
          <span className="font-bold text-amber-800">
            🕵️ Target Lencana: Detektif Geometri
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-800 mb-4">
          Temukan &amp; Perbaiki Kesalahan Hitungan!
        </h2>

        <GemaDialogue expression={gemaExpr} title={gemaTitle} tone="amber">
          {gemaMsg}
        </GemaDialogue>
      </div>

      {/* Tab Pemilih 2 Kasus Detektif */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => handleSwitchCase(1)}
          aria-pressed={activeCase === 1}
          className={`p-4 min-h-[72px] rounded-2xl border-2 text-left transition-colors flex items-center justify-between gap-2 ${
            activeCase === 1
              ? 'bg-rose-50 border-rose-400'
              : 'bg-white border-slate-200 hover:border-rose-300'
          }`}
        >
          <div>
            <div className="font-display font-extrabold text-rose-950">
              🔍 Kasus 1: Taman Jajar Genjang
            </div>
            <div className="text-xs text-rose-800 mt-0.5">
              Bandingkan langkah kerja Raka vs Sinta
            </div>
          </div>
          <span
            className={`px-2.5 py-1 rounded-lg text-xs font-extrabold shrink-0 ${
              c1.solved
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-200 text-slate-600'
            }`}
          >
            {c1.solved ? '✓ Terpecahkan' : 'Belum'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleSwitchCase(2)}
          aria-pressed={activeCase === 2}
          className={`p-4 min-h-[72px] rounded-2xl border-2 text-left transition-colors flex items-center justify-between gap-2 ${
            activeCase === 2
              ? 'bg-rose-50 border-rose-400'
              : 'bg-white border-slate-200 hover:border-rose-300'
          }`}
        >
          <div>
            <div className="font-display font-extrabold text-slate-800">
              🔍 Kasus 2: Taman Persegi + Segitiga
            </div>
            <div className="text-xs text-slate-600 mt-0.5">
              Bandingkan langkah kerja Budi vs Dina
            </div>
          </div>
          <span
            className={`px-2.5 py-1 rounded-lg text-xs font-extrabold shrink-0 ${
              c2.solved
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-200 text-slate-600'
            }`}
          >
            {c2.solved ? '✓ Terpecahkan' : 'Belum'}
          </span>
        </button>
      </div>

      {/* Ilustrasi SVG Kasus Aktif */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-5 flex flex-col items-center">
        <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-2 text-center">
          {data.subtitle}
        </div>
        <div className="w-full max-w-md bg-slate-50 rounded-2xl border border-slate-200 p-3">
          <svg
            viewBox="0 0 380 200"
            className="w-full h-auto select-none"
            role="img"
            aria-label={data.subtitle}
          >
            {activeCase === 1 ? (
              <>
                <polygon
                  points="60,165 260,165 320,40 120,40"
                  fill="#10b981"
                  fillOpacity="0.3"
                  stroke="#047857"
                  strokeWidth="2.5"
                />
                <line
                  x1="60"
                  y1="165"
                  x2="120"
                  y2="40"
                  stroke="#2563eb"
                  strokeWidth="3.5"
                />
                <line
                  x1="120"
                  y1="40"
                  x2="120"
                  y2="165"
                  stroke="#dc2626"
                  strokeWidth="2.5"
                  strokeDasharray="6,4"
                />
                <rect
                  x="120"
                  y="153"
                  width="12"
                  height="12"
                  fill="none"
                  stroke="#dc2626"
                  strokeWidth="2"
                />
                <text
                  x="160"
                  y="188"
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="800"
                  fill="#047857"
                >
                  alas = 8 m
                </text>
                <text
                  x="128"
                  y="108"
                  fontSize="13"
                  fontWeight="800"
                  fill="#dc2626"
                >
                  tinggi = 5 m
                </text>
                <text
                  x="72"
                  y="96"
                  textAnchor="end"
                  fontSize="13"
                  fontWeight="800"
                  fill="#2563eb"
                >
                  sisi miring = 6 m
                </text>
              </>
            ) : (
              <>
                <rect
                  x="75"
                  y="40"
                  width="120"
                  height="120"
                  fill="#0ea5e9"
                  fillOpacity="0.32"
                  stroke="#0369a1"
                  strokeWidth="2.5"
                />
                <polygon
                  points="195,160 275,160 195,40"
                  fill="#f59e0b"
                  fillOpacity="0.38"
                  stroke="#b45309"
                  strokeWidth="2.5"
                />
                <rect
                  x="195"
                  y="148"
                  width="12"
                  height="12"
                  fill="none"
                  stroke="#b45309"
                  strokeWidth="2"
                />
                <text
                  x="135"
                  y="105"
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="800"
                  fill="#0369a1"
                >
                  Persegi
                </text>
                <text
                  x="225"
                  y="128"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="800"
                  fill="#b45309"
                >
                  Segitiga
                </text>
                <text
                  x="64"
                  y="105"
                  textAnchor="end"
                  fontSize="13"
                  fontWeight="800"
                  fill="#0369a1"
                >
                  6 m
                </text>
                <text
                  x="135"
                  y="182"
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="800"
                  fill="#0369a1"
                >
                  6 m
                </text>
                <text
                  x="235"
                  y="182"
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="800"
                  fill="#b45309"
                >
                  4 m
                </text>
              </>
            )}
          </svg>
        </div>
      </div>

      {/* Split-Screen 2 Kartu Tokoh (Klik langsung baris yang salah) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {data.cards.map((card) => {
          const stamped = currentCaseState.errorFound && card.isWrongCard;
          return (
            <div
              key={card.name}
              className={`relative rounded-3xl shadow-sm border-2 p-5 space-y-3 transition-colors ${
                stamped
                  ? 'border-rose-400 bg-rose-50/30'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="text-3xl" aria-hidden="true">
                    {card.avatar}
                  </span>
                  <div>
                    <div className="font-display font-extrabold text-base text-slate-800">
                      Jawaban {card.name}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-500">
                      Klik baris jika menurutmu keliru
                    </div>
                  </div>
                </div>
                {stamped && (
                  <span className="animate-stamp px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-black tracking-wide shadow-xs">
                    🔍 KESALAHAN DITEMUKAN!
                  </span>
                )}
              </div>

              <div className="space-y-2">
                {card.rows.map((r, idx) => {
                  const highlightWrong =
                    currentCaseState.errorFound && r.wrong;
                  return (
                    <button
                      key={`${card.name}-${idx}`}
                      type="button"
                      onClick={() => handleClickRow(r.wrong)}
                      className={`w-full text-left p-3 min-h-[44px] rounded-xl border-2 text-xs sm:text-sm font-semibold transition-colors flex items-center justify-between gap-2 ${
                        highlightWrong
                          ? 'bg-rose-100 border-rose-500 text-rose-950'
                          : 'bg-slate-50 border-slate-200 hover:border-amber-400 hover:bg-amber-50/50 text-slate-700'
                      }`}
                    >
                      <span>{r.text}</span>
                      <span className="shrink-0" aria-hidden="true">
                        {highlightWrong ? '❌' : '🔍'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Panel Perbaikan & Justifikasi */}
      {currentCaseState.errorFound && (
        <div className="bg-gradient-to-br from-indigo-50 to-white rounded-3xl shadow-sm border-2 border-indigo-200 p-6 space-y-4 animate-pop">
          <div className="flex items-start gap-2.5">
            <span className="text-2xl shrink-0" aria-hidden="true">
              🛠️
            </span>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-700">
                Langkah 2 · Perbaikan &amp; Justifikasi Detektif
              </div>
              <h3 className="text-lg font-display font-extrabold text-slate-800 mt-0.5">
                Buktikan Jawaban yang Benar &amp; Pilih Alasannya!
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label
              htmlFor="l10-fix-input"
              className="text-sm font-bold text-slate-700"
            >
              Luas total taman yang benar seharusnya:
            </label>
            <div className="flex items-center gap-2">
              <input
                id="l10-fix-input"
                type="number"
                value={fixInput}
                onChange={(e) => {
                  setFixInput(e.target.value);
                  setFixFeedback(null);
                }}
                placeholder="?"
                className="w-24 rounded-xl border-2 border-indigo-300 focus:border-indigo-500 px-3 py-2 text-center font-mono font-black text-lg outline-none"
              />
              <span className="font-bold text-slate-600">m²</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-bold text-slate-700">
              Pilih alasan logis mengapa langkah tersebut keliru:
            </div>
            <div className="grid grid-cols-1 gap-2">
              {data.reasons.map((r) => {
                const active = currentCaseState.reasonSelected === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => handleSelectReason(r.id)}
                    aria-pressed={active}
                    className={`p-3.5 min-h-[46px] rounded-xl border-2 text-left text-xs sm:text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-indigo-100 border-indigo-500 text-indigo-950'
                        : 'bg-white border-slate-200 hover:border-indigo-300 text-slate-700'
                    }`}
                  >
                    {r.text}
                  </button>
                );
              })}
            </div>
          </div>

          {fixFeedback && (
            <div
              role="status"
              className={`p-3.5 rounded-xl text-sm font-semibold border ${
                fixFeedback.ok
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-rose-50 border-rose-200 text-rose-900'
              }`}
            >
              {fixFeedback.text}
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleSubmitFix}
              className="px-6 py-2.5 min-h-[44px] rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-display font-extrabold text-sm shadow-xs transition-colors"
            >
              ✓ Verifikasi Laporan Detektif
            </button>
          </div>
        </div>
      )}

      {/* Kartu Refleksi Mini L-10 */}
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
            &ldquo;Aha! Ternyata kesalahan yang paling sering terjadi saat
            menghitung luas bangun datar adalah...&rdquo;
          </div>
          <textarea
            rows={2}
            value={reflectionText}
            onChange={(e) => {
              setReflectionText(e.target.value);
              if (completeError) setCompleteError('');
            }}
            placeholder="Tuliskan pelajaran penting agar kamu tidak mengulangi kesalahan yang sama..."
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
            <span>Kembali ke L-09</span>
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
              <span>Selesaikan L-10 &amp; Ambil Lencana</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
