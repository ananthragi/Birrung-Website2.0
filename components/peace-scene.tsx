"use client";

import { useEffect, useState } from "react";

export function OfflineIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <OfflineGlyph />
    </svg>
  );
}

function OfflineGlyph() {
  return (
    <g fill="none" stroke="#e4453a" strokeWidth="2.7" strokeLinecap="round">
      <path d="M2.2 10.6a14.2 14.2 0 0 1 19.6 0" />
      <path d="M5.5 13.6a9.4 9.4 0 0 1 13 0" />
      <path d="M8.5 16.4a5.1 5.1 0 0 1 7 0" />
      <circle cx="12" cy="19.7" r="1.7" fill="#e4453a" stroke="none" />
      <path d="M4.6 3.6 19.6 21.2" strokeWidth="2.9" />
    </g>
  );
}

const beats = [
  { id: "day", emoji: "😊" },
  { id: "dusk", emoji: "😌" },
  { id: "night", emoji: "😴" },
] as const;

function WideArt() {
  return (
    <svg viewBox="0 0 420 200" role="img">
      <circle className="peace-glow" cx="78" cy="112" r="46" fill="#ffe4cc" />
      <g className="peace-sun">
        <circle cx="346" cy="48" r="16" fill="#f58634" />
        <g stroke="#f58634" strokeWidth="3" strokeLinecap="round">
          <path d="M346 22v8M346 66v8M322 48h8M362 48h8M328 30l6 6M358 60l6 6M364 30l-6 6M334 60l-6 6" />
        </g>
      </g>
      <g className="peace-moon">
        <circle cx="346" cy="48" r="28" fill="#ffd7b0" />
        <path d="M338 28a20 20 0 1 0 0 38 14 14 0 1 1 0-38z" fill="#f58634" />
      </g>
      <g fill="#e7b48a">
        <circle cx="150" cy="36" r="2" />
        <circle cx="188" cy="54" r="1.6" />
        <circle cx="230" cy="30" r="2.2" />
        <circle cx="268" cy="64" r="1.5" />
      </g>
      <rect x="148" y="58" width="132" height="86" rx="14" fill="#fff" stroke="#f58634" strokeWidth="3" />
      <rect x="160" y="70" width="108" height="54" rx="8" fill="#fff4ea" />
      <svg x="192" y="74" width="44" height="44" viewBox="0 0 24 24">
        <OfflineGlyph />
      </svg>
      <rect x="198" y="144" width="32" height="6" rx="3" fill="#f58634" />
      <rect x="210" y="150" width="8" height="10" rx="2" fill="#f3c49a" />
      <g transform="translate(300 122)">
        <rect x="6" y="18" width="70" height="9" rx="3" fill="#f3c49a" />
        <rect x="12" y="4" width="58" height="16" rx="4" fill="#fff" stroke="#e7b48a" strokeWidth="3" />
      </g>
    </svg>
  );
}

function TallArt() {
  return (
    <svg viewBox="0 0 280 420" role="img" preserveAspectRatio="xMidYMid meet">
      <circle className="peace-glow" cx="70" cy="168" r="52" fill="#ffe4cc" opacity="0.9" />
      <circle cx="214" cy="318" r="38" fill="#ffd9b8" opacity="0.55" />

      <g className="peace-sun">
        <circle cx="210" cy="58" r="18" fill="#f58634" />
        <g stroke="#f58634" strokeWidth="3" strokeLinecap="round">
          <path d="M210 28v10M210 78v10M182 58h10M228 58h10M190 38l7 7M223 73l7 7M230 38l-7 7M197 73l-7 7" />
        </g>
      </g>
      <g className="peace-moon">
        <circle cx="210" cy="58" r="30" fill="#ffd7b0" />
        <path d="M202 36a22 22 0 1 0 0 42 15 15 0 1 1 0-42z" fill="#f58634" />
      </g>

      <g fill="#e7b48a">
        <circle cx="48" cy="86" r="2.2" />
        <circle cx="72" cy="112" r="1.6" />
        <circle cx="246" cy="128" r="2" />
        <circle cx="38" cy="250" r="1.7" />
        <circle cx="236" cy="236" r="1.5" />
        <circle cx="54" cy="340" r="2" />
      </g>

      {/* Portrait signage stack */}
      <g transform="translate(78 96)">
        <rect x="0" y="0" width="124" height="198" rx="18" fill="#fff" stroke="#f58634" strokeWidth="3.5" />
        <rect x="12" y="14" width="100" height="154" rx="10" fill="#fff4ea" />
        <svg x="36" y="56" width="52" height="52" viewBox="0 0 24 24">
          <OfflineGlyph />
        </svg>
        <rect x="34" y="128" width="56" height="8" rx="4" fill="#f3c49a" />
        <rect x="42" y="142" width="40" height="6" rx="3" fill="#ffd7b0" />
        <rect x="48" y="198" width="28" height="8" rx="3" fill="#f58634" />
        <rect x="56" y="206" width="12" height="14" rx="3" fill="#f3c49a" />
      </g>

      {/* Floating content chips */}
      <g transform="translate(28 250)">
        <rect width="54" height="28" rx="10" fill="#fff" stroke="#e7b48a" strokeWidth="2.5" />
        <rect x="10" y="9" width="34" height="5" rx="2.5" fill="#f58634" />
        <rect x="14" y="17" width="22" height="4" rx="2" fill="#f3c49a" />
      </g>
      <g transform="translate(198 188)">
        <rect width="58" height="34" rx="11" fill="#fff" stroke="#e7b48a" strokeWidth="2.5" />
        <circle cx="18" cy="17" r="6" fill="#ffe4cc" />
        <rect x="28" y="12" width="20" height="4" rx="2" fill="#f58634" />
        <rect x="28" y="19" width="14" height="4" rx="2" fill="#f3c49a" />
      </g>

      {/* Pedestal / player */}
      <g transform="translate(96 328)">
        <rect x="8" y="22" width="72" height="10" rx="4" fill="#f3c49a" />
        <rect x="16" y="0" width="56" height="24" rx="8" fill="#fff" stroke="#e7b48a" strokeWidth="3" />
        <circle cx="44" cy="12" r="4" fill="#f58634" />
      </g>

      {/* Soft ground shadow */}
      <ellipse cx="140" cy="372" rx="70" ry="10" fill="#e7b48a" opacity="0.28" />
    </svg>
  );
}

export function PeaceScene({ variant = "wide" }: { variant?: "wide" | "tall" }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % beats.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  const beat = beats[index];

  return (
    <div className={`peace-art is-${beat.id} is-${variant}`} aria-hidden="true">
      {variant === "tall" ? <TallArt /> : <WideArt />}
      {beats.map((item) => (
        <span key={item.id} className={item.id === beat.id ? "peace-emoji is-on" : "peace-emoji"}>
          {item.emoji}
        </span>
      ))}
    </div>
  );
}
