import React from 'react';
import { BookOpen, Target, Rocket, ClipboardList, Lock, Check } from 'lucide-react';
import { BADGES_META, GemarState, ScreenId } from '../types/gemar';
import { GemaSvg } from './GemaMascot';

interface L01BerandaProps {
  state: GemarState;
  onNavigate: (screenId: ScreenId) => void;
  onOpenGuide: () => void;
  onOpenGoals: () => void;
  onOpenSummary: () => void;
}

export const L01Beranda: React.FC<L01BerandaProps> = ({
  state,
  onNavigate,
  onOpenGuide,
  onOpenGoals,
  onOpenSummary,
}) => {
  const handleStartContinue = () => {
    const target: ScreenId = state.l12.completed ? 12 : state.unlockedUpTo;
    onNavigate(target);
  };

  const unlockedCode = `L-${String(state.unlockedUpTo).padStart(2, '0')}`;
  const startLabel = state.l12.completed
    ? 'Buka Laporan & Sertifikat (L-12)'
    : state.l02.completed
      ? `Lanjutkan Misi (${unlockedCode})`
      : 'Mulai Misi Sekarang';

  const activeNodes: {
    id: ScreenId;
    code: string;
    title: string;
    sub: string;
    icon: string;
    done: boolean;
  }[] = [
    {
      id: 1,
      code: 'L-01',
      title: 'Beranda & Peta Misi',
      sub: 'Pengenalan Misi Arsitek Taman Cilik',
      icon: '🗺️',
      done: true,
    },
    {
      id: 2,
      code: 'L-02',
      title: 'Masalah Pemantik',
      sub: 'Taman A vs Taman B (Grid 1×1)',
      icon: '🌿',
      done: state.l02.completed,
    },
    {
      id: 3,
      code: 'L-03',
      title: 'Persegi & Persegi Panjang',
      sub: 'Eksplorasi Petak & Pola Rumus',
      icon: '🟩',
      done: state.l03.completed,
    },
    {
      id: 4,
      code: 'L-04',
      title: 'Transformasi Jajar Genjang',
      sub: 'Potong-Geser & Cek Dugaan Awal',
      icon: '✂️',
      done: state.l04.completed,
    },
    {
      id: 5,
      code: 'L-05',
      title: 'Eksplorasi Segitiga',
      sub: 'Geser Titik Puncak & Faktor ½',
      icon: '📐',
      done: state.l05.completed,
    },
    {
      id: 6,
      code: 'L-06',
      title: 'Konstruksi Trapesium',
      sub: '2 Mode Pembuktian Luas Trapesium',
      icon: '🧱',
      done: state.l06.completed,
    },
    {
      id: 7,
      code: 'L-07',
      title: 'Belah Ketupat & Layang-layang',
      sub: 'Puzzle 4 Segitiga & Rahasia Diagonal',
      icon: '🪁',
      done: state.l07.completed,
    },
    {
      id: 8,
      code: 'L-08',
      title: 'Simulasi "Apa Jadinya Jika..."',
      sub: 'Prediksi & Eksperimen Skala Luas',
      icon: '🔬',
      done: state.l08.completed,
    },
    {
      id: 9,
      code: 'L-09',
      title: 'Lab Bangun Gabungan',
      sub: 'Sisi Tersembunyi & Strategi Potong',
      icon: '🏗️',
      done: state.l09.completed,
    },
    {
      id: 10,
      code: 'L-10',
      title: 'Detektif Kesalahan',
      sub: 'Analisis & Perbaikan Miskonsepsi',
      icon: '🕵️',
      done: state.l10.completed,
    },
    {
      id: 11,
      code: 'L-11',
      title: 'Evaluasi Penalaran TIMSS',
      sub: '6 Soal Knowing, Applying & Reasoning',
      icon: '🎓',
      done: state.l11.completed,
    },
    {
      id: 12,
      code: 'L-12',
      title: 'Peta Konsep & Laporan PDF',
      sub: 'Pohon Luas, Radar Chart & Sertifikat A4',
      icon: '🌳',
      done: state.l12.completed,
    },
  ];

  return (
    <section className="space-y-8 animate-pop">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-600 to-sky-600 text-white shadow-lg p-6 sm:p-10">
        <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-white/10 blur-xl pointer-events-none" />
        <div className="absolute -left-10 -bottom-14 w-48 h-48 rounded-full bg-amber-300/20 blur-xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-4">
            <div className="text-xs sm:text-sm font-bold text-emerald-100 tracking-wide">
              Kurikulum Merdeka · Matematika Kelas V (Bab 5)
            </div>
            <h1 className="text-3xl sm:text-5xl font-display font-extrabold leading-tight text-balance">
              Media <span className="text-amber-300 border-[#3036ff]">GEMAR</span>
            </h1>
            <p className="text-emerald-50 font-semibold text-base sm:text-lg">
              Geometri Menyenangkan, Aktif, dan Reflektif
            </p>
            <div className="bg-white/15 backdrop-blur-xs border border-white/25 rounded-2xl p-4 text-sm sm:text-base leading-relaxed">
              <strong className="text-amber-200 block mb-1">
                Misi Arsitek Taman Cilik
              </strong>
              Halo, Arsitek Cilik! Sekolah kita sedang merancang taman baru
              dengan berbagai bentuk bangun datar. Ayo bantu{' '}
              <strong>Gema</strong> menemukan sendiri rahasia luas bangun datar
              lewat eksperimen seru—<em>bukan sekadar menghafal rumus!</em>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={handleStartContinue}
                className="px-6 py-3.5 min-h-[46px] rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-display font-extrabold text-sm sm:text-base shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Rocket className="w-5 h-5" aria-hidden="true" />
                <span>{startLabel}</span>
              </button>
              <button
                type="button"
                onClick={onOpenGuide}
                className="px-5 py-3.5 min-h-[46px] rounded-2xl bg-white/20 hover:bg-white/30 text-white font-bold text-sm sm:text-base backdrop-blur-xs border border-white/30 transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Petunjuk Belajar</span>
              </button>
              <button
                type="button"
                onClick={onOpenGoals}
                className="px-5 py-3.5 min-h-[46px] rounded-2xl bg-white/20 hover:bg-white/30 text-white font-bold text-sm sm:text-base backdrop-blur-xs border border-white/30 transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Target className="w-4 h-4" aria-hidden="true" />
                <span>Tujuan Belajar</span>
              </button>
            </div>
          </div>

          {/* Maskot Gema di Hero */}
          <div className="md:col-span-4 flex flex-col items-center justify-center">
            <div className="w-40 h-40 sm:w-52 sm:h-52 animate-float">
              <GemaSvg
                expression={state.l12.completed ? 'celebrate' : 'friendly'}
                className="w-full h-full"
              />
            </div>
            <div className="mt-2 text-xs sm:text-sm font-bold text-amber-100 text-center">
              Gema · Burung Hantu Arsitek Cilik
            </div>
          </div>
        </div>
      </div>

      {/* Etalase 12 Lencana Penemu */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-xl font-display font-extrabold text-slate-800">
              🏅 Etalase 12 Lencana Penemu (Pos L-01 s.d. L-12)
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Selesaikan setiap pos eksplorasi untuk mengumpulkan seluruh
              lencana arsitekmu!
            </p>
          </div>
          {(state.l04.completed ||
            state.l07.completed ||
            state.l10.completed ||
            state.l11.completed ||
            state.l12.completed) && (
            <button
              type="button"
              onClick={onOpenSummary}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-xs transition-colors flex items-center gap-2"
            >
              <ClipboardList className="w-4 h-4" aria-hidden="true" />
              <span>Lihat Rangkuman Misi</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BADGES_META.map((b) => {
            const earned = state.badges[b.key];
            return (
              <div
                key={b.key}
                className={`rounded-2xl p-4 border-2 flex flex-col items-center text-center transition-all ${
                  earned
                    ? 'bg-gradient-to-b from-amber-50 to-white border-amber-300 shadow-xs'
                    : 'bg-slate-50 border-dashed border-slate-200 opacity-75 grayscale'
                }`}
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-2.5 ${
                    earned ? 'bg-amber-100' : 'bg-slate-200'
                  }`}
                >
                  {b.icon}
                </div>
                <div className="font-display font-extrabold text-sm text-slate-800">
                  {b.name}
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-snug">
                  {b.desc}
                </p>
                <span
                  className={`mt-3 text-[11px] font-extrabold ${
                    earned ? 'text-emerald-700' : 'text-slate-500'
                  }`}
                >
                  {earned ? '✓ Sudah Diraih' : '🔒 Belum Diraih'}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Peta Jalur Misi Visual 12 Pos (L-01 s.d. L-12) */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6">
        <div className="mb-6">
          <h2 className="text-xl font-display font-extrabold text-slate-800">
            🗺️ Peta Jalur Misi Arsitek Taman (12 Pos)
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Alur belajar dibuka bertahap (L-01 → L-02 → L-03 → L-04 → L-05 → L-06
            → L-07 → L-08 → L-09 → L-10 → L-11 → L-12). Setelah terbuka, kamu
            bebas mengunjungi ulang pos mana saja!
          </p>
        </div>

        {/* Seluruh 12 Pos Aktif (L-01 s.d. L-12) */}
        <div>
          <div className="text-xs font-extrabold text-emerald-700 mb-3">
            Seluruh Pos Misi Aktif (L-01 s.d. L-12)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {activeNodes.map((n) => {
              const unlocked = state.testMode || n.id <= state.unlockedUpTo;
              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => onNavigate(n.id)}
                  className={`text-left p-5 rounded-2xl border-2 transition-all flex flex-col justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    n.done
                      ? 'bg-emerald-50/70 border-emerald-300 hover:shadow-md'
                      : unlocked
                        ? 'bg-white border-sky-300 hover:border-sky-500 hover:shadow-md'
                        : 'bg-slate-50 border-slate-200 opacity-75 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-start justify-between w-full gap-2">
                    <span className="text-3xl" aria-hidden="true">
                      {n.icon}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-lg ${
                        n.done
                          ? 'bg-emerald-600 text-white'
                          : unlocked
                            ? 'bg-sky-100 text-sky-900'
                            : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {n.done ? (
                        <>
                          <Check className="w-3 h-3" aria-hidden="true" />
                          <span>Selesai</span>
                        </>
                      ) : unlocked ? (
                        <span>▶ Terbuka</span>
                      ) : (
                        <>
                          <Lock className="w-3 h-3" aria-hidden="true" />
                          <span>Terkunci</span>
                        </>
                      )}
                    </span>
                  </div>
                  <div>
                    <div className="text-xs font-mono font-bold text-emerald-700">
                      {n.code}
                    </div>
                    <div className="font-display font-extrabold text-base text-slate-800 mt-0.5">
                      {n.title}
                    </div>
                    <div className="text-xs text-slate-600 mt-1 leading-snug">
                      {n.sub}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
