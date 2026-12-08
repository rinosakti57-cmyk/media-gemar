import React from 'react';
import { GemaExpression } from '../types/gemar';

interface GemaSvgProps {
  expression?: GemaExpression;
  className?: string;
}

export const GemaSvg: React.FC<GemaSvgProps> = ({
  expression = 'friendly',
  className = 'w-20 h-20',
}) => {
  return (
    <svg
      viewBox="0 0 120 120"
      className={`${className} shrink-0 drop-shadow-sm`}
      aria-label={`Maskot Gema berekspresi ${
        expression === 'thinking'
          ? 'berpikir'
          : expression === 'celebrate'
            ? 'merayakan'
            : 'ramah'
      }`}
    >
      {/* Sayap */}
      <ellipse
        cx="22"
        cy="76"
        rx="11"
        ry="20"
        fill="#92400e"
        transform="rotate(14 22 76)"
      />
      <ellipse
        cx="98"
        cy="76"
        rx="11"
        ry="20"
        fill="#92400e"
        transform="rotate(-14 98 76)"
      />
      {/* Badan Burung Hantu */}
      <ellipse cx="60" cy="72" rx="38" ry="38" fill="#b45309" />
      {/* Perut Krem */}
      <ellipse cx="60" cy="83" rx="25" ry="23" fill="#fef3c7" />
      <path
        d="M48 77 Q52 82 56 77 M64 77 Q68 82 72 77 M54 88 Q60 93 66 88"
        stroke="#d97706"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      {/* Lingkar Mata Putih */}
      <circle
        cx="42"
        cy="54"
        r="14"
        fill="#ffffff"
        stroke="#78350f"
        strokeWidth="2"
      />
      <circle
        cx="78"
        cy="54"
        r="14"
        fill="#ffffff"
        stroke="#78350f"
        strokeWidth="2"
      />

      {/* Mata Dinamis berdasarkan 3 ekspresi */}
      {expression === 'celebrate' ? (
        <>
          <path
            d="M35 55 Q42 47 49 55"
            stroke="#1e293b"
            strokeWidth="3.2"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M71 55 Q78 47 85 55"
            stroke="#1e293b"
            strokeWidth="3.2"
            fill="none"
            strokeLinecap="round"
          />
        </>
      ) : expression === 'thinking' ? (
        <>
          <circle cx="43" cy="52" r="4.8" fill="#1e293b" />
          <circle cx="44.5" cy="50.5" r="1.6" fill="#ffffff" />
          <circle cx="79" cy="52" r="4.8" fill="#1e293b" />
          <circle cx="80.5" cy="50.5" r="1.6" fill="#ffffff" />
          <path
            d="M32 43 Q42 39 50 44"
            stroke="#78350f"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M70 44 Q78 38 88 41"
            stroke="#78350f"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <circle cx="42" cy="54" r="5" fill="#1e293b" />
          <circle cx="44" cy="52" r="1.8" fill="#ffffff" />
          <circle cx="78" cy="54" r="5" fill="#1e293b" />
          <circle cx="80" cy="52" r="1.8" fill="#ffffff" />
        </>
      )}

      {/* Paruh */}
      <polygon points="60,59 54,67 66,67" fill="#f59e0b" />

      {/* Helm Arsitek Cilik Kuning */}
      <path
        d="M26 36 C26 15, 94 15, 94 36 Z"
        fill="#facc15"
        stroke="#ca8a04"
        strokeWidth="2.5"
      />
      <rect
        x="20"
        y="33"
        width="80"
        height="7"
        rx="3.5"
        fill="#eab308"
        stroke="#ca8a04"
        strokeWidth="2"
      />
      <rect
        x="52"
        y="18"
        width="16"
        height="16"
        rx="4"
        fill="#fef08a"
        opacity="0.7"
      />

      {/* Kaki */}
      <path
        d="M45 108 L45 114 M41 112 L49 112 M75 108 L75 114 M71 112 L79 112"
        stroke="#f59e0b"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Simbol Ekspresi Tambahan */}
      {expression === 'thinking' && (
        <text x="96" y="34" fontSize="20" fontWeight="bold" fill="#f59e0b">
          ?
        </text>
      )}
      {expression === 'celebrate' && (
        <>
          <text x="8" y="32" fontSize="16">
            ✨
          </text>
          <text x="95" y="30" fontSize="16">
            🌟
          </text>
        </>
      )}
    </svg>
  );
};

interface GemaDialogueProps {
  expression: GemaExpression;
  title: string;
  children: React.ReactNode;
  tone?: 'emerald' | 'sky' | 'indigo' | 'amber';
}

const TONE_CLASSES: Record<NonNullable<GemaDialogueProps['tone']>, string> = {
  emerald: 'bg-emerald-50/90 border-emerald-200',
  sky: 'bg-sky-50/90 border-sky-200',
  indigo: 'bg-indigo-50/90 border-indigo-200',
  amber: 'bg-amber-50/90 border-amber-200',
};

const TITLE_CLASSES: Record<NonNullable<GemaDialogueProps['tone']>, string> = {
  emerald: 'text-emerald-800',
  sky: 'text-sky-900',
  indigo: 'text-indigo-900',
  amber: 'text-amber-900',
};

export const GemaDialogue: React.FC<GemaDialogueProps> = ({
  expression,
  title,
  children,
  tone = 'emerald',
}) => {
  return (
    <div
      className={`flex flex-col sm:flex-row items-center sm:items-start gap-4 border rounded-2xl p-4 ${TONE_CLASSES[tone]}`}
    >
      <GemaSvg
        expression={expression}
        className="w-16 h-16 sm:w-20 sm:h-20"
      />
      <div className="flex-1 text-center sm:text-left">
        <div
          className={`font-display font-extrabold text-sm mb-1 ${TITLE_CLASSES[tone]}`}
        >
          {title}
        </div>
        <div className="text-sm sm:text-base text-slate-700 leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
};
