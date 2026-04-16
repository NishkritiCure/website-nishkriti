"use client";

import { useId } from "react";

export function Logo({ size = 30, className = "" }: { size?: number; className?: string }) {
  const reactId = useId();
  const width = size;
  const height = Math.round(size * (214 / 180));
  const id = `logo${reactId.replace(/:/g, "")}`;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 180 214"
      fill="none"
      className={className}
      aria-label="Nishkriti logo"
    >
      <defs>
        <linearGradient id={`${id}-grad`} x1="0" y1="0" x2="180" y2="214">
          <stop stopColor="#B0F5DC" />
          <stop offset="0.3" stopColor="#3EDBA5" />
          <stop offset="0.7" stopColor="#22B88A" />
          <stop offset="1" stopColor="#1B6B54" />
        </linearGradient>
        <mask id={`${id}-mask`}>
          <rect width="180" height="214" fill="white" />
          {/* Medical cross cutout */}
          <rect x="81" y="80" width="18" height="68" rx="9" fill="black" />
          <rect x="56" y="105" width="68" height="18" rx="9" fill="black" />
        </mask>
      </defs>

      {/* शिरोरेखा (top bar) */}
      <rect x="8" y="4" width="164" height="7" rx="3.5" fill={`url(#${id}-grad)`} />

      {/* N letterform with cross cutout */}
      <path
        d="M12,28Q12,20 20,20L36,20Q44,20 44,28L44,122L136,20Q136,20 144,20L160,20Q168,20 168,28L168,200Q168,208 160,208L144,208Q136,208 136,200L136,106L44,208Q44,208 36,208L20,208Q12,208 12,200Z"
        fill={`url(#${id}-grad)`}
        mask={`url(#${id}-mask)`}
      />

      {/* ECG pulse line */}
      <path
        d="M10,114 L50,114 L58,90 L66,138 L74,100 L82,128 L90,114 L170,114"
        stroke="#3EDBA5"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="ecg-pulse"
      />
    </svg>
  );
}

export function LogoFull({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Logo size={28} />
      <div className="flex flex-col">
        <span className="font-display text-sm font-semibold tracking-[0.12em] text-white uppercase leading-none">
          Nishkriti
        </span>
        <span className="font-mono text-[6px] tracking-[0.35em] text-spring uppercase leading-none mt-0.5">
          Human Optimization
        </span>
      </div>
    </div>
  );
}
