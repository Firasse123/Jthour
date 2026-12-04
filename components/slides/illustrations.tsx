"use client";
import type { CSSProperties } from "react";

/**
 * Original flat illustration: Latifa sewing in her workshop (fictional character).
 * Palette = presentation tokens. Scales to any box (preserveAspectRatio slice).
 */
export function LatifaWorkshop({ style, animated = true, label = "Illustration: Latifa sewing in her workshop in Kasserine" }: { style?: CSSProperties; animated?: boolean; label?: string }) {
  return (
    <svg viewBox="0 0 300 210" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label} style={{ display: "block", width: "100%", height: "100%", ...style }}>
      <defs>
        <clipPath id="aw-win"><path d="M196 92 V52 a26 26 0 0 1 52 0 V92 Z" /></clipPath>
        <pattern id="aw-tile" width="14" height="14" patternUnits="userSpaceOnUse">
          <rect width="14" height="14" fill="#E3CFA8" />
          <path d="M7 0 L14 7 L7 14 L0 7 Z" fill="#D9C094" />
        </pattern>
      </defs>
      {/* wall + tiled floor band */}
      <rect width="300" height="210" fill="#EFE0C2" />
      <rect y="150" width="300" height="60" fill="url(#aw-tile)" />
      {/* arched window with warm light */}
      <path d="M192 96 V52 a30 30 0 0 1 60 0 V96 Z" fill="#4E5D2F" />
      <g clipPath="url(#aw-win)">
        <rect x="190" y="20" width="70" height="80" fill="#F6C46A" />
        <circle cx="236" cy="44" r="9" fill="#FBE3A8" />
        <path d="M190 84 Q205 70 222 80 T260 74 V100 H190 Z" fill="#E0A04A" />
      </g>
      <path d="M222 26 V92 M196 64 H248" stroke="#4E5D2F" strokeWidth="2.5" />
      {/* shelf with fabric rolls */}
      <rect x="18" y="58" width="110" height="5" rx="2" fill="#6B4A33" />
      {[["#C75B30", 22], ["#F0B13A", 44], ["#4E5D2F", 66], ["#9DB05A", 88], ["#E9B7A3", 106]].map(([c, x]) => (
        <g key={String(x)}>
          <rect x={Number(x)} y="34" width="18" height="24" rx="4" fill={String(c)} />
          <ellipse cx={Number(x) + 9} cy="34" rx="9" ry="3" fill="#00000022" />
        </g>
      ))}
      {/* dress form with a finished dress */}
      <g>
        <rect x="47" y="150" width="4" height="32" fill="#6B4A33" />
        <path d="M37 184 h24" stroke="#6B4A33" strokeWidth="4" strokeLinecap="round" />
        <path d="M40 92 q9 -8 18 0 l4 20 l9 40 h-44 l9 -40 Z" fill="#4E5D2F" />
        <path d="M40 112 h22" stroke="#F0B13A" strokeWidth="3" />
        <circle cx="49" cy="88" r="5" fill="#6B4A33" />
      </g>
      {/* table */}
      <rect x="86" y="132" width="200" height="10" rx="3" fill="#1E1A16" />
      <rect x="96" y="142" width="6" height="56" fill="#1E1A16" />
      <rect x="270" y="142" width="6" height="56" fill="#1E1A16" />
      {/* fabric flowing over the table */}
      <path d="M150 131 C 170 128 200 130 230 131 L 238 160 C 214 170 188 168 166 160 Z" fill="#E9B7A3" />
      <path d="M168 150 h56" stroke="#C75B30" strokeWidth="1.6" strokeDasharray="4 3" />
      {/* sewing machine */}
      <g>
        <path d="M190 131 V104 q0 -8 8 -8 h46 q8 0 8 8 V131 h-10 V112 h-38 V120 h-14 Z" fill="#C75B30" stroke="#1E1A16" strokeWidth="2" strokeLinejoin="round" />
        <rect x="176" y="118" width="20" height="10" rx="2" fill="#C75B30" stroke="#1E1A16" strokeWidth="2" />
        <circle cx="246" cy="112" r="9" fill="#FBF4E6" stroke="#1E1A16" strokeWidth="2" />
        <g>
          {animated && <animateTransform attributeName="transform" type="translate" values="0 0; 0 4; 0 0" dur="0.5s" repeatCount="indefinite" />}
          <rect x="184" y="127" width="3" height="7" fill="#8C8276" />
        </g>
        <rect x="204" y="99" width="34" height="4" rx="2" fill="#F0B13A" />
      </g>
      {/* Latifa: seated, sewing */}
      <g>
        {/* chair */}
        <rect x="104" y="150" width="40" height="6" rx="2" fill="#6B4A33" />
        <rect x="108" y="156" width="4" height="40" fill="#6B4A33" />
        <rect x="136" y="156" width="4" height="40" fill="#6B4A33" />
        <rect x="104" y="112" width="5" height="44" rx="2" fill="#6B4A33" />
        {/* body */}
        <path d="M118 150 C 114 128 118 108 134 102 C 148 98 158 108 160 122 L 162 150 Z" fill="#F0B13A" />
        <path d="M128 106 L 134 128 L 140 104" fill="none" stroke="#C75B30" strokeWidth="2" />
        {/* skirt over the chair */}
        <path d="M116 150 h50 l6 30 h-58 Z" fill="#C75B30" />
        {/* arm reaching to the fabric */}
        <path d="M150 112 C 162 118 170 124 180 128" fill="none" stroke="#F0B13A" strokeWidth="11" strokeLinecap="round" />
        <circle cx="182" cy="129" r="5" fill="#A8704C" />
        {/* head */}
        <rect x="134" y="92" width="10" height="10" rx="3" fill="#A8704C" />
        <circle cx="140" cy="82" r="13" fill="#A8704C" />
        {/* hair + bun */}
        <path d="M127 82 a13 13 0 0 1 26 -2 c -6 -4 -14 -6 -26 2 Z" fill="#2B1D14" />
        <circle cx="128" cy="76" r="7" fill="#2B1D14" />
        <path d="M151 84 q2 3 0 6" stroke="#6B3E26" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </g>
      {/* thread spools on the table */}
      <rect x="258" y="122" width="8" height="10" rx="1.5" fill="#4E5D2F" />
      <rect x="268" y="124" width="7" height="8" rx="1.5" fill="#F0B13A" />
    </svg>
  );
}
