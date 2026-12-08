import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { BADGES_META, GemarState } from '../types/gemar';

export type ModalType = 'guide' | 'goals' | 'badges' | 'reset' | 'summary' | null;

interface ModalsProps {
  activeModal: ModalType;
  state: GemarState;
  onClose: () => void;
  onConfirmReset: () => void;
  onGoHome: () => void;
}

export const Modals: React.FC<ModalsProps> = ({
  activeModal,
  state,
  onClose,
  onConfirmReset,
  onGoHome,
}) => {
  useEffect(() => {
    if (!activeModal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  const earnedCount = Object.values(state.badges).filter(Boolean).length;

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
    >
      {activeModal === 'guide' && (
        <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden animate-pop">
          <div className="bg-emerald-600 text-white px-6 py-4 flex items-center justify-between">
            <h3 className="font-display font-extrabold text-lg sm:text-xl">
              📖 Petunjuk Belajar GEMAR
            </h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup modal"
              className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6 space-y-3.5 text-sm sm:text-base text-slate-700 leading-relaxed">
            <div className="flex gap-3 items-start">
              <span className="text-xl shrink-0">1️⃣</span>
              <p>
                <strong>Ikuti Alur Berjenjang:</strong> Mulai dari Pos L-02
                hingga Pos L-12 secara bertahap. Pos yang sudah terbuka bisa
                kamu kunjungi ulang kapan saja.
              </p>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-xl shrink-0">2️⃣</span>
              <p>
                <strong>Bereksperimen Aktif:</strong> Jangan takut mencoba!
                Geser slider, uji prediksi skala, pecah denah gabungan, jadi
                detektif kesalahan, lalu kerjakan Evaluasi TIMSS di Pos L-11.
              </p>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-xl shrink-0">3️⃣</span>
              <p>
                <strong>Tulis Refleksimu:</strong> Di akhir eksplorasi, lengkapi
                kartu <em>&ldquo;Aha! Ternyata...&rdquo;</em> agar kamu makin
                paham mengapa suatu rumus bisa bekerja.
              </p>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-xl shrink-0">4️⃣</span>
              <p>
                <strong>Kumpulkan 12 Lencana &amp; Cetak Sertifikat:</strong>{' '}
                Raih seluruh 12 Lencana Penemu (L-01 s.d. L-12) dan cetak
                Laporan &amp; Sertifikat PDF di Pos L-12!
              </p>
            </div>
          </div>
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 text-right">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-colors"
            >
              Siap Mengerti!
            </button>
          </div>
        </div>
      )}

      {activeModal === 'goals' && (
        <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden animate-pop">
          <div className="bg-sky-600 text-white px-6 py-4 flex items-center justify-between">
            <h3 className="font-display font-extrabold text-lg sm:text-xl">
              🎯 Tujuan Belajar (Bab 5 Kelas V)
            </h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup modal"
              className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6 space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p className="font-semibold text-sky-900">
              Setelah menyelesaikan misi L-01 s.d. L-12, kamu diharapkan mampu:
            </p>
            <ul className="space-y-2.5 list-disc pl-5">
              <li>
                Menganalisis perbandingan luas bangun datar menggunakan petak
                satuan (<em>Analyze</em>).
              </li>
              <li>
                Menemukan pola rumus luas <strong>persegi</strong>,{' '}
                <strong>persegi panjang</strong>, dan{' '}
                <strong>jajar genjang</strong> melalui percobaan dan transformasi
                potong-geser (<em>Generalize</em>).
              </li>
              <li>
                Membuktikan faktor ½ pada luas <strong>segitiga</strong>, dua
                cara konstruksi luas <strong>trapesium</strong>, serta kesamaan
                rumus diagonal <strong>belah ketupat</strong> dan{' '}
                <strong>layang-layang</strong> (<em>Draw Conclusions</em>).
              </li>
              <li>
                Menyelidiki dampak perubahan skala sisi, memecah bangun
                gabungan (<em>Integrate</em>), serta mengevaluasi dan
                memperbaiki kesalahan hitung luas (<em>Evaluate &amp; Justify</em>).
              </li>
            </ul>
          </div>
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 text-right">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm transition-colors"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {activeModal === 'badges' && (
        <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-pop">
          <div className="bg-amber-500 text-white px-6 py-4 flex items-center justify-between shrink-0">
            <h3 className="font-display font-extrabold text-lg sm:text-xl">
              🏅 Etalase 12 Lencana Penemu ({earnedCount}/12)
            </h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup modal"
              className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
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
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-2 ${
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
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 text-right">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm transition-colors"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {activeModal === 'reset' && (
        <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden animate-pop">
          <div className="bg-rose-600 text-white px-6 py-4 flex items-center justify-between">
            <h3 className="font-display font-extrabold text-lg sm:text-xl">
              ↺ Reset Progres Belajar?
            </h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup modal"
              className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6 text-sm sm:text-base text-slate-700 space-y-2.5 leading-relaxed">
            <p>
              Semua progres pos, tabel percobaan, koleksi lencana, dan catatan
              refleksi yang tersimpan di browser ini akan dikembalikan ke awal.
            </p>
            <p className="font-semibold text-rose-700">
              Apakah kamu yakin ingin memulai ulang misi dari awal?
            </p>
          </div>
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-sm transition-colors"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={onConfirmReset}
              className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm transition-colors"
            >
              Ya, Reset Semua
            </button>
          </div>
        </div>
      )}

      {activeModal === 'summary' && (
        <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-pop">
          <div className="bg-gradient-to-r from-emerald-600 to-indigo-600 text-white px-6 py-4 flex items-center justify-between shrink-0">
            <div>
              <h3 className="font-display font-extrabold text-lg sm:text-xl">
                📋 Rangkuman Misi GEMAR
              </h3>
              <p className="text-xs text-emerald-100">
                Laporan Refleksi &amp; Pencapaian Arsitek Taman Cilik (L-01 s.d.
                L-12)
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup modal"
              className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 overflow-y-auto space-y-5 text-sm text-slate-700">
            {/* Koleksi Lencana */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="font-display font-extrabold text-amber-900">
                  🏅 Koleksi Lencana ({earnedCount}/12)
                </span>
                {state.l11.quizSubmitted && (
                  <span className="px-2.5 py-0.5 rounded-lg bg-emerald-600 text-white text-xs font-mono font-extrabold">
                    Skor TIMSS L-11: {state.l11.scores.total}/100
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {BADGES_META.map((b) => (
                  <span
                    key={b.key}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border ${
                      state.badges[b.key]
                        ? 'bg-white border-amber-300 text-amber-900 shadow-xs'
                        : 'bg-slate-100 border-slate-200 text-slate-400'
                    }`}
                  >
                    {b.icon} {b.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Perbandingan Siklus Refleksi L-02 vs L-04 */}
            <div className="bg-indigo-50/70 border border-indigo-200 rounded-2xl p-4 space-y-3">
              <div className="font-display font-extrabold text-indigo-900">
                🔄 Perjalanan Berpikirmu (L-02 → L-04)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-white p-3.5 rounded-xl border border-indigo-100">
                  <div className="text-xs font-bold text-slate-500">
                    Dugaan Awal (L-02)
                  </div>
                  <div className="font-bold text-indigo-800 mt-1">
                    {state.l02.choice || '-'}
                  </div>
                  <p className="text-xs text-slate-600 italic mt-1">
                    &ldquo;{state.l02.reason || '-'}&rdquo;
                  </p>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-emerald-200">
                  <div className="text-xs font-bold text-emerald-700">
                    Setelah Eksperimen (L-04)
                  </div>
                  <div className="font-bold text-emerald-800 mt-1">
                    {state.l04.changedMind || '-'}
                  </div>
                  <p className="text-xs text-slate-600 italic mt-1">
                    &ldquo;{state.l04.checkReason || '-'}&rdquo;
                  </p>
                </div>
              </div>
            </div>

            {/* Arsip Kartu Refleksi */}
            <div className="space-y-2.5">
              <div className="font-display font-extrabold text-slate-800">
                💡 Arsip Kartu &ldquo;Aha! Ternyata...&rdquo;
              </div>
              {[
                {
                  title: 'Pos L-03 · Persegi & Persegi Panjang',
                  color: 'text-emerald-700',
                  text: state.l03.reflectionText,
                  mood: state.l03.reflectionMood,
                },
                {
                  title: 'Pos L-04 · Jajar Genjang',
                  color: 'text-indigo-700',
                  text: state.l04.reflectionText,
                  mood: state.l04.reflectionMood,
                },
                {
                  title: 'Pos L-05 · Segitiga',
                  color: 'text-orange-700',
                  text: state.l05.reflectionText,
                  mood: state.l05.reflectionMood,
                },
                {
                  title: 'Pos L-06 · Trapesium',
                  color: 'text-teal-700',
                  text: state.l06.reflectionText,
                  mood: state.l06.reflectionMood,
                },
                {
                  title: 'Pos L-07 · Belah Ketupat & Layang-layang',
                  color: 'text-sky-700',
                  text: state.l07.reflectionText,
                  mood: state.l07.reflectionMood,
                },
                {
                  title: 'Pos L-08 · Simulasi "Apa Jadinya Jika..."',
                  color: 'text-amber-700',
                  text: state.l08.reflectionText,
                  mood: state.l08.reflectionMood,
                },
                {
                  title: 'Pos L-09 · Lab Dekomposisi Bangun Gabungan',
                  color: 'text-emerald-700',
                  text: state.l09.reflectionText,
                  mood: state.l09.reflectionMood,
                },
                {
                  title: 'Pos L-10 · Mode "Detektif Kesalahan"',
                  color: 'text-rose-700',
                  text: state.l10.reflectionText,
                  mood: state.l10.reflectionMood,
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-3.5"
                >
                  <div className="flex flex-wrap justify-between items-center gap-2 mb-1">
                    <span className={`text-xs font-extrabold ${item.color}`}>
                      {item.title}
                    </span>
                    <span className="text-xs font-bold text-slate-600">
                      {item.mood || 'Belum diisi'}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 italic">
                    &ldquo;Aha! Ternyata... {item.text || '-'}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="px-6 py-4 bg-slate-50 flex flex-wrap justify-between items-center gap-2 shrink-0 border-t border-slate-100">
            <span className="text-xs text-slate-500">
              Progres tersimpan otomatis di browser (tanpa database).
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoHome();
                }}
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-colors"
              >
                Ke Peta Misi
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-sm transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
