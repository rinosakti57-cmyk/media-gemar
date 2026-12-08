import { useCallback, useEffect, useState } from 'react';
import { HeaderNav } from './components/HeaderNav';
import { L01Beranda } from './components/L01Beranda';
import { L02Pemantik } from './components/L02Pemantik';
import { L03PersegiPanjang } from './components/L03PersegiPanjang';
import { L04JajarGenjang } from './components/L04JajarGenjang';
import { L05Segitiga } from './components/L05Segitiga';
import { L06Trapesium } from './components/L06Trapesium';
import { L07BelahKetupatLayang } from './components/L07BelahKetupatLayang';
import { L08SimulasiSkala } from './components/L08SimulasiSkala';
import { L09LabGabungan } from './components/L09LabGabungan';
import { L10DetektifKesalahan } from './components/L10DetektifKesalahan';
import { L11EvaluasiTIMSS } from './components/L11EvaluasiTIMSS';
import { L12RefleksiLaporan } from './components/L12RefleksiLaporan';
import { Modals, ModalType } from './components/Modals';
import {
  ConceptNodeKey,
  DEFAULT_STATE,
  GemarState,
  L09Plan1Tool,
  L09Plan2Tool,
  MoodOption,
  ScreenId,
  STORAGE_KEY,
  TrialRecord,
} from './types/gemar';
import {
  launchConfetti,
  playBadgeSound,
  playError,
  playPop,
  playSuccess,
} from './utils/audio';

interface ToastItem {
  id: number;
  message: string;
  type: 'info' | 'success' | 'badge' | 'warn';
}

function loadInitialState(): GemarState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw) as Partial<GemarState>;
    const merged: GemarState = {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      badges: { ...DEFAULT_STATE.badges, ...(parsed.badges ?? {}) },
      l02: { ...DEFAULT_STATE.l02, ...(parsed.l02 ?? {}) },
      l03: { ...DEFAULT_STATE.l03, ...(parsed.l03 ?? {}) },
      l04: { ...DEFAULT_STATE.l04, ...(parsed.l04 ?? {}) },
      l05: { ...DEFAULT_STATE.l05, ...(parsed.l05 ?? {}) },
      l06: { ...DEFAULT_STATE.l06, ...(parsed.l06 ?? {}) },
      l07: { ...DEFAULT_STATE.l07, ...(parsed.l07 ?? {}) },
      l08: { ...DEFAULT_STATE.l08, ...(parsed.l08 ?? {}) },
      l09: {
        ...DEFAULT_STATE.l09,
        ...(parsed.l09 ?? {}),
        d1: { ...DEFAULT_STATE.l09.d1, ...(parsed.l09?.d1 ?? {}) },
        d2: { ...DEFAULT_STATE.l09.d2, ...(parsed.l09?.d2 ?? {}) },
      },
      l10: {
        ...DEFAULT_STATE.l10,
        ...(parsed.l10 ?? {}),
        c1: { ...DEFAULT_STATE.l10.c1, ...(parsed.l10?.c1 ?? {}) },
        c2: { ...DEFAULT_STATE.l10.c2, ...(parsed.l10?.c2 ?? {}) },
      },
      l11: {
        ...DEFAULT_STATE.l11,
        ...(parsed.l11 ?? {}),
        answers: { ...(parsed.l11?.answers ?? {}) },
        reasons: { ...(parsed.l11?.reasons ?? {}) },
        scores: { ...DEFAULT_STATE.l11.scores, ...(parsed.l11?.scores ?? {}) },
      },
      l12: { ...DEFAULT_STATE.l12, ...(parsed.l12 ?? {}) },
    };
    if (merged.l04.completed && merged.unlockedUpTo < 5) {
      merged.unlockedUpTo = 5;
    }
    if (merged.l05.completed && merged.unlockedUpTo < 6) {
      merged.unlockedUpTo = 6;
    }
    if (merged.l06.completed && merged.unlockedUpTo < 7) {
      merged.unlockedUpTo = 7;
    }
    if (merged.l07.completed && merged.unlockedUpTo < 8) {
      merged.unlockedUpTo = 8;
    }
    if (merged.l08.completed && merged.unlockedUpTo < 9) {
      merged.unlockedUpTo = 9;
    }
    if (merged.l09.completed && merged.unlockedUpTo < 10) {
      merged.unlockedUpTo = 10;
    }
    if (merged.l10.completed && merged.unlockedUpTo < 11) {
      merged.unlockedUpTo = 11;
    }
    if (merged.l11.completed && merged.unlockedUpTo < 12) {
      merged.unlockedUpTo = 12;
    }
    if (merged.unlockedUpTo > 2 || merged.l02.completed) {
      merged.badges.l01 = true;
    }
    if (!merged.testMode && merged.currentScreen > merged.unlockedUpTo) {
      merged.currentScreen = 1;
    }
    return merged;
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export default function App() {
  const [state, setState] = useState<GemarState>(() => loadInitialState());
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Abaikan jika penyimpanan browser penuh atau dibatasi
    }
  }, [state]);

  const showToast = useCallback(
    (message: string, type: ToastItem['type'] = 'info') => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev, { id, message, type }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3400);
    },
    []
  );

  const handleNavigate = (screenId: ScreenId) => {
    if (!state.testMode && screenId > state.unlockedUpTo) {
      playError(state.soundMuted);
      showToast(
        '🔒 Selesaikan pos sebelumnya dulu (atau aktifkan Mode Uji Coba di footer) ya!',
        'warn'
      );
      return;
    }
    playPop(state.soundMuted);
    setState((prev) => ({
      ...prev,
      currentScreen: screenId,
      badges:
        screenId >= 2 && !prev.badges.l01
          ? { ...prev.badges, l01: true }
          : prev.badges,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleTestMode = () => {
    playPop(state.soundMuted);
    setState((prev) => {
      const next = !prev.testMode;
      showToast(
        next
          ? '🔓 Mode Uji Coba Aktif: Seluruh Pos L-01 s.d. L-12 kini bebas diakses!'
          : '🔒 Mode Uji Coba Dimatikan: Kembali ke navigasi berjenjang.',
        next ? 'badge' : 'info'
      );
      return {
        ...prev,
        testMode: next,
        currentScreen:
          !next && prev.currentScreen > prev.unlockedUpTo
            ? prev.unlockedUpTo
            : prev.currentScreen,
      };
    });
  };

  const handleToggleMute = () => {
    setState((prev) => {
      const nextMuted = !prev.soundMuted;
      if (!nextMuted) playPop(false);
      return { ...prev, soundMuted: nextMuted };
    });
  };

  const handleOpenModal = (modal: ModalType) => {
    playPop(state.soundMuted);
    setActiveModal(modal);
  };

  const handleConfirmReset = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Abaikan
    }
    const fresh = structuredClone(DEFAULT_STATE);
    setState(fresh);
    setActiveModal(null);
    playPop(fresh.soundMuted);
    showToast('Progres belajar berhasil direset ke awal!', 'info');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handler L-02
  const handleL02Submit = (choice: string, reason: string) => {
    const isFirstTime = !state.badges.l02;
    setState((prev) => ({
      ...prev,
      currentScreen: 3,
      unlockedUpTo: prev.unlockedUpTo < 3 ? 3 : prev.unlockedUpTo,
      badges: { ...prev.badges, l02: true },
      l02: { choice, reason, completed: true },
    }));

    if (isFirstTime) {
      playBadgeSound(state.soundMuted);
      showToast(
        '🏅 Lencana Baru Diraih: Penjelajah Awal! Pos L-03 kini terbuka.',
        'badge'
      );
    } else {
      playSuccess(state.soundMuted);
      showToast('Dugaan awalmu diperbarui! Melanjutkan ke Pos L-03...', 'success');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handler L-03
  const handleAddTrial = (trial: TrialRecord) => {
    setState((prev) => ({
      ...prev,
      l03: {
        ...prev.l03,
        trials: [...prev.l03.trials, trial],
      },
    }));
  };

  const handleL03Complete = (reflectionText: string, mood: MoodOption) => {
    const isFirstTime = !state.badges.l03;
    setState((prev) => ({
      ...prev,
      currentScreen: 4,
      unlockedUpTo: prev.unlockedUpTo < 4 ? 4 : prev.unlockedUpTo,
      badges: { ...prev.badges, l03: true },
      l03: {
        ...prev.l03,
        reflectionText,
        reflectionMood: mood,
        completed: true,
      },
    }));

    if (isFirstTime) {
      playBadgeSound(state.soundMuted);
      showToast(
        '🏅 Lencana Baru Diraih: Ahli Petak! Pos L-04 kini terbuka.',
        'badge'
      );
    } else {
      playSuccess(state.soundMuted);
      showToast('Catatan L-03 tersimpan! Melanjutkan ke Pos L-04...', 'success');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handler L-04
  const handleL04Complete = (
    checkReason: string,
    reflectionText: string,
    mood: MoodOption
  ) => {
    const isFirstTime = !state.badges.l04;
    setState((prev) => ({
      ...prev,
      currentScreen: 5,
      unlockedUpTo: prev.unlockedUpTo < 5 ? 5 : prev.unlockedUpTo,
      badges: { ...prev.badges, l04: true },
      l04: {
        ...prev.l04,
        checkReason,
        reflectionText,
        reflectionMood: mood,
        completed: true,
      },
    }));

    if (isFirstTime) {
      playBadgeSound(state.soundMuted);
      launchConfetti();
      showToast(
        '🏅 Lencana Baru Diraih: Penakluk Geser! Pos L-05 (Segitiga) kini terbuka.',
        'badge'
      );
    } else {
      playSuccess(state.soundMuted);
      showToast('Catatan L-04 tersimpan! Melanjutkan ke Pos L-05...', 'success');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handler L-05
  const handleL05Complete = (reflectionText: string, mood: MoodOption) => {
    const isFirstTime = !state.badges.l05;
    setState((prev) => ({
      ...prev,
      currentScreen: 6,
      unlockedUpTo: prev.unlockedUpTo < 6 ? 6 : prev.unlockedUpTo,
      badges: { ...prev.badges, l05: true },
      l05: {
        ...prev.l05,
        reflectionText,
        reflectionMood: mood,
        completed: true,
      },
    }));

    if (isFirstTime) {
      playBadgeSound(state.soundMuted);
      launchConfetti();
      showToast(
        '🏅 Lencana Diraih: Master Puncak! Pos L-06 (Trapesium) kini terbuka.',
        'badge'
      );
    } else {
      playSuccess(state.soundMuted);
      showToast('Catatan L-05 tersimpan! Melanjutkan ke Pos L-06...', 'success');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handler L-06
  const handleL06Complete = (reflectionText: string, mood: MoodOption) => {
    const isFirstTime = !state.badges.l06;
    setState((prev) => ({
      ...prev,
      currentScreen: 7,
      unlockedUpTo: prev.unlockedUpTo < 7 ? 7 : prev.unlockedUpTo,
      badges: { ...prev.badges, l06: true },
      l06: {
        ...prev.l06,
        reflectionText,
        reflectionMood: mood,
        completed: true,
      },
    }));

    if (isFirstTime) {
      playBadgeSound(state.soundMuted);
      launchConfetti();
      showToast(
        '🏅 Lencana Diraih: Perakit Trapesium! Pos L-07 kini terbuka.',
        'badge'
      );
    } else {
      playSuccess(state.soundMuted);
      showToast('Catatan L-06 tersimpan! Melanjutkan ke Pos L-07...', 'success');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handler L-07
  const handleL07Complete = (reflectionText: string, mood: MoodOption) => {
    const isFirstTime = !state.badges.l07;
    setState((prev) => ({
      ...prev,
      currentScreen: 8,
      unlockedUpTo: prev.unlockedUpTo < 8 ? 8 : prev.unlockedUpTo,
      badges: { ...prev.badges, l07: true },
      l07: {
        ...prev.l07,
        reflectionText,
        reflectionMood: mood,
        completed: true,
      },
    }));

    if (isFirstTime) {
      playBadgeSound(state.soundMuted);
      launchConfetti();
      showToast(
        '🏅 Lencana Diraih: Ahli Diagonal! Pos L-08 kini terbuka.',
        'badge'
      );
    } else {
      playSuccess(state.soundMuted);
      showToast('Catatan L-07 tersimpan! Melanjutkan ke Pos L-08...', 'success');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handler L-08
  const handleL08Complete = (reflectionText: string, mood: MoodOption) => {
    const isFirstTime = !state.badges.l08;
    setState((prev) => ({
      ...prev,
      currentScreen: 9,
      unlockedUpTo: prev.unlockedUpTo < 9 ? 9 : prev.unlockedUpTo,
      badges: { ...prev.badges, l08: true },
      l08: {
        ...prev.l08,
        reflectionText,
        reflectionMood: mood,
        completed: true,
      },
    }));

    if (isFirstTime) {
      playBadgeSound(state.soundMuted);
      launchConfetti();
      showToast(
        '🔬 Lencana Diraih: Ilmuwan Pola! Pos L-09 kini terbuka.',
        'badge'
      );
    } else {
      playSuccess(state.soundMuted);
      showToast('Catatan L-08 tersimpan! Melanjutkan ke Pos L-09...', 'success');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handler L-09
  const handleL09Complete = (reflectionText: string, mood: MoodOption) => {
    const isFirstTime = !state.badges.l09;
    setState((prev) => ({
      ...prev,
      currentScreen: 10,
      unlockedUpTo: prev.unlockedUpTo < 10 ? 10 : prev.unlockedUpTo,
      badges: { ...prev.badges, l09: true },
      l09: {
        ...prev.l09,
        reflectionText,
        reflectionMood: mood,
        completed: true,
      },
    }));

    if (isFirstTime) {
      playBadgeSound(state.soundMuted);
      launchConfetti();
      showToast(
        '🏗️ Lencana Diraih: Arsitek Andal! Pos L-10 kini terbuka.',
        'badge'
      );
    } else {
      playSuccess(state.soundMuted);
      showToast('Catatan L-09 tersimpan! Melanjutkan ke Pos L-10...', 'success');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handler L-10
  const handleL10Complete = (reflectionText: string, mood: MoodOption) => {
    const isFirstTime = !state.badges.l10;
    setState((prev) => ({
      ...prev,
      currentScreen: 11,
      unlockedUpTo: prev.unlockedUpTo < 11 ? 11 : prev.unlockedUpTo,
      badges: { ...prev.badges, l10: true },
      l10: {
        ...prev.l10,
        reflectionText,
        reflectionMood: mood,
        completed: true,
      },
    }));

    if (isFirstTime) {
      playBadgeSound(state.soundMuted);
      launchConfetti();
      showToast(
        '🕵️ Lencana Diraih: Detektif Geometri! Pos L-11 (Evaluasi TIMSS) kini terbuka.',
        'badge'
      );
    } else {
      playSuccess(state.soundMuted);
      showToast('Catatan L-10 tersimpan! Melanjutkan ke Pos L-11...', 'success');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handler L-11
  const handleL11Submit = (scores: {
    total: number;
    knowing: number;
    applying: number;
    reasoning: number;
  }) => {
    const isFirstTime = !state.badges.l11;
    setState((prev) => ({
      ...prev,
      unlockedUpTo: prev.unlockedUpTo < 12 ? 12 : prev.unlockedUpTo,
      badges: { ...prev.badges, l11: true },
      l11: {
        ...prev.l11,
        quizSubmitted: true,
        scores,
        completed: true,
      },
    }));

    if (isFirstTime) {
      playBadgeSound(state.soundMuted);
      launchConfetti();
      showToast(
        '🎓 Lencana Diraih: Arsitek Tersertifikasi! Pos L-12 kini terbuka!',
        'badge'
      );
    } else {
      playSuccess(state.soundMuted);
      showToast('Hasil Evaluasi TIMSS L-11 diperbarui!', 'success');
    }
  };

  // Handler L-12
  const handleL12Complete = () => {
    const isFirstTime = !state.badges.l12;
    setState((prev) => ({
      ...prev,
      badges: { ...prev.badges, l12: true },
      l12: { ...prev.l12, completed: true },
    }));
    if (isFirstTime) {
      playBadgeSound(state.soundMuted);
      launchConfetti();
      showToast(
        '🏆 Lencana Diraih: Master GEMAR! Seluruh Misi L-01 s.d. L-12 tuntas!',
        'badge'
      );
    } else {
      playSuccess(state.soundMuted);
      showToast('Refleksi akhir & laporan siap dicetak!', 'success');
    }
  };

  const toastStyles: Record<ToastItem['type'], string> = {
    info: 'bg-slate-800 text-white',
    success: 'bg-emerald-600 text-white',
    badge: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white',
    warn: 'bg-amber-600 text-white',
  };

  return (
    <div className="min-h-screen antialiased selection:bg-emerald-200 selection:text-emerald-900">
      <HeaderNav
        state={state}
        onNavigate={handleNavigate}
        onOpenBadges={() => handleOpenModal('badges')}
        onToggleMute={handleToggleMute}
        onOpenReset={() => handleOpenModal('reset')}
      />

      {/* Toast Notifications */}
      <div
        aria-live="polite"
        className="no-print fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm pointer-events-none px-4 sm:px-0"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto px-4 py-3 rounded-2xl shadow-xl font-semibold text-sm animate-pop ${toastStyles[t.type]}`}
          >
            {t.message}
          </div>
        ))}
      </div>

      {/* Konten Utama 12 Layar (L-01 s.d. L-12) */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {state.currentScreen === 1 && (
          <L01Beranda
            state={state}
            onNavigate={handleNavigate}
            onOpenGuide={() => handleOpenModal('guide')}
            onOpenGoals={() => handleOpenModal('goals')}
            onOpenSummary={() => handleOpenModal('summary')}
          />
        )}

        {state.currentScreen === 2 && (
          <L02Pemantik
            initialChoice={state.l02.choice}
            initialReason={state.l02.reason}
            completed={state.l02.completed}
            onSelectChoice={(choice) => {
              playPop(state.soundMuted);
              setState((prev) => ({
                ...prev,
                l02: { ...prev.l02, choice },
              }));
            }}
            onSubmit={handleL02Submit}
            onBack={() => handleNavigate(1)}
            onPlayError={() => playError(state.soundMuted)}
          />
        )}

        {state.currentScreen === 3 && (
          <L03PersegiPanjang
            trials={state.l03.trials}
            formulaSlots={state.l03.formulaSlots}
            formulaSolved={state.l03.formulaSolved}
            reflectionText={state.l03.reflectionText}
            reflectionMood={state.l03.reflectionMood}
            completed={state.l03.completed}
            onAddTrial={handleAddTrial}
            onDuplicateTrial={(p, l) =>
              showToast(
                `Ukuran p=${p}, l=${l} sudah tercatat di tabel. Coba ukuran lain ya!`,
                'info'
              )
            }
            onUpdateFormulaSlots={(formulaSlots) =>
              setState((prev) => ({
                ...prev,
                l03: { ...prev.l03, formulaSlots },
              }))
            }
            onFormulaSolved={() =>
              setState((prev) => ({
                ...prev,
                l03: { ...prev.l03, formulaSolved: true },
              }))
            }
            onUpdateMood={(reflectionMood) =>
              setState((prev) => ({
                ...prev,
                l03: { ...prev.l03, reflectionMood },
              }))
            }
            onComplete={handleL03Complete}
            onBack={() => handleNavigate(2)}
            onPlayPop={() => playPop(state.soundMuted)}
            onPlaySuccess={() => playSuccess(state.soundMuted)}
            onPlayError={() => playError(state.soundMuted)}
          />
        )}

        {state.currentScreen === 4 && (
          <L04JajarGenjang
            l02Choice={state.l02.choice}
            l02Reason={state.l02.reason}
            cutTested={state.l04.cutTested}
            shearTested={state.l04.shearTested}
            formulaSlots={state.l04.formulaSlots}
            formulaSolved={state.l04.formulaSolved}
            changedMind={state.l04.changedMind}
            checkReason={state.l04.checkReason}
            reflectionText={state.l04.reflectionText}
            reflectionMood={state.l04.reflectionMood}
            completed={state.l04.completed}
            onMarkCutTested={() =>
              setState((prev) => ({
                ...prev,
                l04: { ...prev.l04, cutTested: true },
              }))
            }
            onMarkShearTested={() =>
              setState((prev) => ({
                ...prev,
                l04: { ...prev.l04, shearTested: true },
              }))
            }
            onUpdateFormulaSlots={(formulaSlots) =>
              setState((prev) => ({
                ...prev,
                l04: { ...prev.l04, formulaSlots },
              }))
            }
            onFormulaSolved={() =>
              setState((prev) => ({
                ...prev,
                l04: { ...prev.l04, formulaSolved: true },
              }))
            }
            onUpdateChangedMind={(changedMind) =>
              setState((prev) => ({
                ...prev,
                l04: { ...prev.l04, changedMind },
              }))
            }
            onUpdateMood={(reflectionMood) =>
              setState((prev) => ({
                ...prev,
                l04: { ...prev.l04, reflectionMood },
              }))
            }
            onComplete={handleL04Complete}
            onOpenSummary={() => handleOpenModal('summary')}
            onBack={() => handleNavigate(3)}
            onPlayPop={() => playPop(state.soundMuted)}
            onPlaySuccess={() => playSuccess(state.soundMuted)}
            onPlayError={() => playError(state.soundMuted)}
          />
        )}

        {state.currentScreen === 5 && (
          <L05Segitiga
            apexX={state.l05.apexX}
            dupPct={state.l05.dupPct}
            formulaSlots={state.l05.formulaSlots}
            formulaSolved={state.l05.formulaSolved}
            justChoice={state.l05.justChoice}
            justSolved={state.l05.justSolved}
            reflectionText={state.l05.reflectionText}
            reflectionMood={state.l05.reflectionMood}
            completed={state.l05.completed}
            onChangeApexX={(apexX) =>
              setState((prev) => ({
                ...prev,
                l05: { ...prev.l05, apexX },
              }))
            }
            onChangeDupPct={(dupPct) =>
              setState((prev) => ({
                ...prev,
                l05: { ...prev.l05, dupPct },
              }))
            }
            onUpdateFormulaSlots={(formulaSlots) =>
              setState((prev) => ({
                ...prev,
                l05: { ...prev.l05, formulaSlots },
              }))
            }
            onFormulaSolved={() =>
              setState((prev) => ({
                ...prev,
                l05: { ...prev.l05, formulaSolved: true },
              }))
            }
            onSelectJustification={(justChoice, justSolved) =>
              setState((prev) => ({
                ...prev,
                l05: { ...prev.l05, justChoice, justSolved },
              }))
            }
            onUpdateMood={(reflectionMood) =>
              setState((prev) => ({
                ...prev,
                l05: { ...prev.l05, reflectionMood },
              }))
            }
            onComplete={handleL05Complete}
            onBack={() => handleNavigate(4)}
            onPlayPop={() => playPop(state.soundMuted)}
            onPlaySuccess={() => playSuccess(state.soundMuted)}
            onPlayError={() => playError(state.soundMuted)}
          />
        )}

        {state.currentScreen === 6 && (
          <L06Trapesium
            activeMode={state.l06.activeMode}
            mode1Done={state.l06.mode1Done}
            mode2Done={state.l06.mode2Done}
            pct={state.l06.pct}
            formulaSlots={state.l06.formulaSlots}
            formulaSolved={state.l06.formulaSolved}
            justChoice={state.l06.justChoice}
            justSolved={state.l06.justSolved}
            reflectionText={state.l06.reflectionText}
            reflectionMood={state.l06.reflectionMood}
            completed={state.l06.completed}
            onSwitchMode={(activeMode) =>
              setState((prev) => ({
                ...prev,
                l06: { ...prev.l06, activeMode, pct: 0 },
              }))
            }
            onChangePct={(pct) =>
              setState((prev) => ({
                ...prev,
                l06: {
                  ...prev.l06,
                  pct,
                  mode1Done:
                    prev.l06.mode1Done ||
                    (prev.l06.activeMode === 1 && pct === 100),
                  mode2Done:
                    prev.l06.mode2Done ||
                    (prev.l06.activeMode === 2 && pct === 100),
                },
              }))
            }
            onUpdateFormulaSlots={(formulaSlots) =>
              setState((prev) => ({
                ...prev,
                l06: { ...prev.l06, formulaSlots },
              }))
            }
            onFormulaSolved={() =>
              setState((prev) => ({
                ...prev,
                l06: { ...prev.l06, formulaSolved: true },
              }))
            }
            onSelectJustification={(justChoice, justSolved) =>
              setState((prev) => ({
                ...prev,
                l06: { ...prev.l06, justChoice, justSolved },
              }))
            }
            onUpdateMood={(reflectionMood) =>
              setState((prev) => ({
                ...prev,
                l06: { ...prev.l06, reflectionMood },
              }))
            }
            onComplete={handleL06Complete}
            onBack={() => handleNavigate(5)}
            onPlayPop={() => playPop(state.soundMuted)}
            onPlaySuccess={() => playSuccess(state.soundMuted)}
            onPlayError={() => playError(state.soundMuted)}
          />
        )}

        {state.currentScreen === 7 && (
          <L07BelahKetupatLayang
            shape={state.l07.shape}
            wrapped={state.l07.wrapped}
            packPct={state.l07.packPct}
            rhombusDone={state.l07.rhombusDone}
            kiteDone={state.l07.kiteDone}
            justChoice={state.l07.justChoice}
            justSolved={state.l07.justSolved}
            reflectionText={state.l07.reflectionText}
            reflectionMood={state.l07.reflectionMood}
            completed={state.l07.completed}
            onSwitchShape={(shape) =>
              setState((prev) => ({
                ...prev,
                l07: { ...prev.l07, shape, packPct: 0 },
              }))
            }
            onToggleWrap={() =>
              setState((prev) => ({
                ...prev,
                l07: { ...prev.l07, wrapped: !prev.l07.wrapped },
              }))
            }
            onEnsureWrappedForAnim={() =>
              setState((prev) => ({
                ...prev,
                l07: { ...prev.l07, wrapped: true },
              }))
            }
            onChangePackPct={(packPct) =>
              setState((prev) => ({
                ...prev,
                l07: {
                  ...prev.l07,
                  packPct,
                  rhombusDone:
                    prev.l07.rhombusDone ||
                    (prev.l07.shape === 'rhombus' && packPct === 100),
                  kiteDone:
                    prev.l07.kiteDone ||
                    (prev.l07.shape === 'kite' && packPct === 100),
                },
              }))
            }
            onSelectJustification={(justChoice, justSolved) =>
              setState((prev) => ({
                ...prev,
                l07: { ...prev.l07, justChoice, justSolved },
              }))
            }
            onUpdateMood={(reflectionMood) =>
              setState((prev) => ({
                ...prev,
                l07: { ...prev.l07, reflectionMood },
              }))
            }
            onComplete={handleL07Complete}
            onOpenSummary={() => handleOpenModal('summary')}
            onBack={() => handleNavigate(6)}
            onPlayPop={() => playPop(state.soundMuted)}
            onPlaySuccess={() => playSuccess(state.soundMuted)}
            onPlayError={() => playError(state.soundMuted)}
          />
        )}

        {state.currentScreen === 8 && (
          <L08SimulasiSkala
            shape={state.l08.shape}
            prediction={state.l08.prediction}
            sqMult={state.l08.sqMult}
            triMult={state.l08.triMult}
            rectPMult={state.l08.rectPMult}
            rectLMult={state.l08.rectLMult}
            tested2x={state.l08.tested2x}
            reflectionText={state.l08.reflectionText}
            reflectionMood={state.l08.reflectionMood}
            completed={state.l08.completed}
            onSwitchShape={(shape) =>
              setState((prev) => ({
                ...prev,
                l08: { ...prev.l08, shape },
              }))
            }
            onSelectPrediction={(prediction) =>
              setState((prev) => ({
                ...prev,
                l08: { ...prev.l08, prediction },
              }))
            }
            onSliderChange={(prop, val) =>
              setState((prev) => ({
                ...prev,
                l08: {
                  ...prev.l08,
                  [prop]: val,
                  tested2x:
                    prev.l08.tested2x || (prop === 'sqMult' && val === 2),
                },
              }))
            }
            onUpdateMood={(reflectionMood) =>
              setState((prev) => ({
                ...prev,
                l08: { ...prev.l08, reflectionMood },
              }))
            }
            onComplete={handleL08Complete}
            onBack={() => handleNavigate(7)}
            onPlayPop={() => playPop(state.soundMuted)}
            onPlaySuccess={() => playSuccess(state.soundMuted)}
            onPlayError={() => playError(state.soundMuted)}
          />
        )}

        {state.currentScreen === 9 && (
          <L09LabGabungan
            activePlan={state.l09.activePlan}
            d1={state.l09.d1}
            d2={state.l09.d2}
            reflectionText={state.l09.reflectionText}
            reflectionMood={state.l09.reflectionMood}
            completed={state.l09.completed}
            onSwitchPlan={(activePlan) =>
              setState((prev) => ({
                ...prev,
                l09: { ...prev.l09, activePlan },
              }))
            }
            onSolveHidden={(plan) =>
              setState((prev) => {
                if (plan === 1) {
                  return {
                    ...prev,
                    l09: {
                      ...prev.l09,
                      d1: {
                        ...prev.l09.d1,
                        hiddenSolved: true,
                        tool:
                          prev.l09.d1.tool === 'none'
                            ? 'horiz'
                            : prev.l09.d1.tool,
                      },
                    },
                  };
                }
                return {
                  ...prev,
                  l09: {
                    ...prev.l09,
                    d2: {
                      ...prev.l09.d2,
                      hiddenSolved: true,
                      tool:
                        prev.l09.d2.tool === 'none'
                          ? 'horiz'
                          : prev.l09.d2.tool,
                    },
                  },
                };
              })
            }
            onSelectTool={(plan, tool) =>
              setState((prev) => {
                if (plan === 1) {
                  return {
                    ...prev,
                    l09: {
                      ...prev.l09,
                      d1: { ...prev.l09.d1, tool: tool as L09Plan1Tool },
                    },
                  };
                }
                return {
                  ...prev,
                  l09: {
                    ...prev.l09,
                    d2: { ...prev.l09.d2, tool: tool as L09Plan2Tool },
                  },
                };
              })
            }
            onMarkPlanSolved={(plan) =>
              setState((prev) => {
                if (plan === 1) {
                  return {
                    ...prev,
                    l09: {
                      ...prev.l09,
                      d1: { ...prev.l09.d1, solved: true },
                    },
                  };
                }
                return {
                  ...prev,
                  l09: {
                    ...prev.l09,
                    d2: { ...prev.l09.d2, solved: true },
                  },
                };
              })
            }
            onUpdateMood={(reflectionMood) =>
              setState((prev) => ({
                ...prev,
                l09: { ...prev.l09, reflectionMood },
              }))
            }
            onComplete={handleL09Complete}
            onBack={() => handleNavigate(8)}
            onPlayPop={() => playPop(state.soundMuted)}
            onPlaySuccess={() => playSuccess(state.soundMuted)}
            onPlayError={() => playError(state.soundMuted)}
            onShowToast={showToast}
          />
        )}

        {state.currentScreen === 10 && (
          <L10DetektifKesalahan
            activeCase={state.l10.activeCase}
            c1={state.l10.c1}
            c2={state.l10.c2}
            reflectionText={state.l10.reflectionText}
            reflectionMood={state.l10.reflectionMood}
            completed={state.l10.completed}
            onSwitchCase={(activeCase) =>
              setState((prev) => ({
                ...prev,
                l10: { ...prev.l10, activeCase },
              }))
            }
            onFoundError={(caseNum) =>
              setState((prev) => {
                const key = caseNum === 1 ? 'c1' : 'c2';
                return {
                  ...prev,
                  l10: {
                    ...prev.l10,
                    [key]: { ...prev.l10[key], errorFound: true },
                  },
                };
              })
            }
            onSelectReason={(caseNum, reasonSelected) =>
              setState((prev) => {
                const key = caseNum === 1 ? 'c1' : 'c2';
                return {
                  ...prev,
                  l10: {
                    ...prev.l10,
                    [key]: { ...prev.l10[key], reasonSelected },
                  },
                };
              })
            }
            onMarkCaseSolved={(caseNum) =>
              setState((prev) => {
                const key = caseNum === 1 ? 'c1' : 'c2';
                return {
                  ...prev,
                  l10: {
                    ...prev.l10,
                    [key]: { ...prev.l10[key], solved: true },
                  },
                };
              })
            }
            onUpdateMood={(reflectionMood) =>
              setState((prev) => ({
                ...prev,
                l10: { ...prev.l10, reflectionMood },
              }))
            }
            onComplete={handleL10Complete}
            onOpenSummary={() => handleOpenModal('summary')}
            onBack={() => handleNavigate(9)}
            onPlayPop={() => playPop(state.soundMuted)}
            onPlaySuccess={() => playSuccess(state.soundMuted)}
            onPlayError={() => playError(state.soundMuted)}
            onShowToast={showToast}
          />
        )}

        {state.currentScreen === 11 && (
          <L11EvaluasiTIMSS
            studentName={state.l11.studentName}
            studentClass={state.l11.studentClass}
            currentQ={state.l11.currentQ}
            answers={state.l11.answers}
            reasons={state.l11.reasons}
            quizSubmitted={state.l11.quizSubmitted}
            scores={state.l11.scores}
            onUpdateStudentInfo={(studentName, studentClass) =>
              setState((prev) => ({
                ...prev,
                l11: { ...prev.l11, studentName, studentClass },
              }))
            }
            onJumpQuestion={(currentQ) =>
              setState((prev) => ({
                ...prev,
                l11: { ...prev.l11, currentQ },
              }))
            }
            onSelectAnswer={(qId, optId) =>
              setState((prev) => ({
                ...prev,
                l11: {
                  ...prev.l11,
                  answers: { ...prev.l11.answers, [qId]: optId },
                },
              }))
            }
            onSelectReason={(qId, rId) =>
              setState((prev) => ({
                ...prev,
                l11: {
                  ...prev.l11,
                  reasons: { ...prev.l11.reasons, [qId]: rId },
                },
              }))
            }
            onSubmitQuiz={handleL11Submit}
            onRetakeQuiz={() =>
              setState((prev) => ({
                ...prev,
                l11: {
                  ...prev.l11,
                  quizSubmitted: false,
                  currentQ: 0,
                  answers: {},
                  reasons: {},
                },
              }))
            }
            onGoToL12={() => handleNavigate(12)}
            onBack={() => handleNavigate(10)}
            onPlayPop={() => playPop(state.soundMuted)}
            onPlayError={() => playError(state.soundMuted)}
          />
        )}

        {state.currentScreen === 12 && (
          <L12RefleksiLaporan
            state={state}
            onSelectConcept={(selectedConcept: ConceptNodeKey) =>
              setState((prev) => ({
                ...prev,
                l12: { ...prev.l12, selectedConcept },
              }))
            }
            onUpdateFinalReflection={(reflectionFun, reflectionStrategy) =>
              setState((prev) => ({
                ...prev,
                l12: { ...prev.l12, reflectionFun, reflectionStrategy },
              }))
            }
            onUpdateStudentInfo={(studentName, studentClass) =>
              setState((prev) => ({
                ...prev,
                l11: { ...prev.l11, studentName, studentClass },
              }))
            }
            onCompleteL12={handleL12Complete}
            onBack={() => handleNavigate(11)}
            onPlayPop={() => playPop(state.soundMuted)}
            onShowToast={showToast}
          />
        )}
      </main>

      {/* Footer Pengembang & Validator: Mode Uji Coba / Buka Semua Pos */}
      <footer className="no-print max-w-6xl mx-auto px-4 sm:px-6 pb-8 pt-2">
        <div className="bg-white/80 backdrop-blur-xs border border-slate-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
          <div>
            <strong className="text-slate-800">Media GEMAR</strong> · Matematika
            Kelas V SD (Kurikulum Merdeka) · Progres tersimpan otomatis di
            browser.
          </div>
          <button
            type="button"
            onClick={handleToggleTestMode}
            aria-pressed={state.testMode}
            title="Khusus Guru & Validator Ahli: Buka seluruh 12 layar (L-01 s.d. L-12) tanpa harus mengerjakan berurutan"
            className={`px-3.5 py-2 min-h-[38px] rounded-xl border font-bold text-xs transition-colors flex items-center gap-2 ${
              state.testMode
                ? 'bg-indigo-600 border-indigo-700 text-white shadow-xs'
                : 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-700'
            }`}
          >
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                state.testMode ? 'bg-amber-300' : 'bg-slate-400'
              }`}
              aria-hidden="true"
            />
            <span>
              {state.testMode
                ? 'Mode Uji Coba Aktif (Semua Pos Terbuka)'
                : 'Mode Uji Coba / Buka Semua Pos'}
            </span>
          </button>
        </div>
      </footer>

      <Modals
        activeModal={activeModal}
        state={state}
        onClose={() => setActiveModal(null)}
        onConfirmReset={handleConfirmReset}
        onGoHome={() => handleNavigate(1)}
      />
    </div>
  );
}
