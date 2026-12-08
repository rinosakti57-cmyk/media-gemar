import React from 'react';
import { Volume2, VolumeX, RotateCcw, Award, Lock, Check } from 'lucide-react';
import { GemarState, NAV_SCREENS, ScreenId } from '../types/gemar';

interface HeaderNavProps {
  state: GemarState;
  onNavigate: (screenId: ScreenId) => void;
  onOpenBadges: () => void;
  onToggleMute: () => void;
  onOpenReset: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  state,
  onNavigate,
  onOpenBadges,
  onToggleMute,
  onOpenReset,
}) => {
  const earnedCount = Object.values(state.badges).filter(Boolean).length;

  return (
    <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-xs">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2 flex flex-wrap lg:flex-nowrap items-center justify-between gap-2 lg:gap-6">
        {/* Zona 1: Logo Brand */}
        <button
          type="button"
          onClick={() => onNavigate(1)}
          className="flex items-center gap-2.5 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-xl shrink-0"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <polygon
                points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"
                fill="rgba(255,255,255,0.2)"
              />
              <path d="M12 22V12M22 8.5L12 12 2 8.5" />
            </svg>
          </div>
          <div className="whitespace-nowrap">
            <div className="font-display font-extrabold text-base sm:text-lg leading-tight text-emerald-800 tracking-tight">
              Media <span className="text-amber-500">GEMAR</span>
            </div>
            <div className="text-[11px] font-medium text-slate-500 hidden sm:block">
              Misi Arsitek Taman Cilik · Kelas V SD
            </div>
          </div>
        </button>

        {/* Zona 2: Navigasi Hybrid Stepper (L-01 s.d. L-12) */}
        <nav
          aria-label="Navigasi Pos Misi"
          className="flex items-center gap-1 sm:gap-1.5 order-3 lg:order-2 w-full lg:w-auto justify-start lg:justify-center overflow-x-auto pb-0.5 lg:pb-0"
        >
          {NAV_SCREENS.map((item) => {
            const isActive = state.currentScreen === item.id;
            const isUnlocked =
              state.testMode || item.id <= state.unlockedUpTo;
            const isDone =
              (item.id === 2 && state.l02.completed) ||
              (item.id === 3 && state.l03.completed) ||
              (item.id === 4 && state.l04.completed) ||
              (item.id === 5 && state.l05.completed) ||
              (item.id === 6 && state.l06.completed) ||
              (item.id === 7 && state.l07.completed) ||
              (item.id === 8 && state.l08.completed) ||
              (item.id === 9 && state.l09.completed) ||
              (item.id === 10 && state.l10.completed) ||
              (item.id === 11 && state.l11.completed) ||
              (item.id === 12 && state.l12.completed);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                title={`${item.code} · ${item.label}`}
                className={`px-2.5 sm:px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : isUnlocked
                      ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200'
                      : 'bg-slate-100 text-slate-500 cursor-not-allowed border border-transparent'
                }`}
              >
                <span className="font-mono">{item.code}</span>
                <span className="hidden 2xl:inline">{item.label}</span>
                {!isUnlocked ? (
                  <Lock className="w-3 h-3 opacity-80" aria-label="Terkunci" />
                ) : isDone ? (
                  <Check className="w-3.5 h-3.5" aria-label="Selesai" />
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* Zona 3: Aksi Kanan (Lencana, Mute/Unmute Audio, Reset) */}
        <div className="flex items-center gap-1.5 sm:gap-2 order-2 lg:order-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBadges}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 min-h-[38px] rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 font-bold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            <Award className="w-4 h-4 text-amber-600" aria-hidden="true" />
            <span className="hidden sm:inline">Lencana</span>
            <span className="px-1.5 py-0.5 text-[11px] font-mono font-bold bg-amber-500 text-white rounded-md tabular-nums">
              {earnedCount}/12
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={
              state.soundMuted
                ? 'Suara mati, klik untuk menyalakan'
                : 'Suara aktif, klik untuk membisukan'
            }
            title={
              state.soundMuted
                ? 'Suara Mati (Klik untuk Nyalakan)'
                : 'Suara Aktif (Klik untuk Bisukan)'
            }
            className={`p-2 sm:px-2.5 min-h-[38px] min-w-[38px] rounded-xl border text-sm font-semibold transition-colors flex items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
              state.soundMuted
                ? 'bg-slate-100 border-slate-200 text-slate-500 hover:bg-slate-200'
                : 'bg-sky-50 border-sky-200 text-sky-700 hover:bg-sky-100'
            }`}
          >
            {state.soundMuted ? (
              <VolumeX className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenReset}
            title="Reset Progres Uji Coba"
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 min-h-[38px] rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Reset</span>
          </button>
        </div>
      </div>
    </header>
  );
};
