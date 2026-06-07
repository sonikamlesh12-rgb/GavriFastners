'use client';

import React from 'react';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  monochrome?: boolean;
  height?: number;
}

export default function Logo({ className = '', iconOnly = false, monochrome = false, height = 36 }: LogoProps) {
  // Gradients IDs need to be unique to avoid collisions
  const chromeGradId = 'logo-chrome-grad';
  const blueGradId = 'logo-blue-grad';
  const silverGradId = 'logo-silver-grad';

  return (
    <div className={`flex items-center gap-3 select-none ${className}`} style={{ height: `${height}px` }}>
      <svg
        viewBox="0 0 100 100"
        className="h-full w-auto aspect-square"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Metallic Chrome Gradient */}
          <linearGradient id={chromeGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="30%" stopColor="#94a3b8" />
            <stop offset="50%" stopColor="#e2e8f0" />
            <stop offset="70%" stopColor="#475569" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          {/* Electric Blue Accent Gradient */}
          <linearGradient id={blueGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00d2ff" />
            <stop offset="100%" stopColor="#0070f3" />
          </linearGradient>

          {/* Silver/Steel Metallic Gradient */}
          <linearGradient id={silverGradId} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#64748b" />
            <stop offset="50%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#f1f5f9" />
          </linearGradient>
        </defs>

        {/* Abstract 3D Industrial Nut (Hexagonal Shape with Hole) */}
        <path
          d="M50 10 L84.6 30 L84.6 70 L50 90 L15.4 70 L15.4 30 Z"
          fill={monochrome ? 'currentColor' : `url(#${silverGradId})`}
          stroke={monochrome ? 'currentColor' : `url(#${chromeGradId})`}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Inner Circular Hole of the Nut */}
        <circle
          cx="50"
          cy="50"
          r="22"
          fill="#080a0c"
          className="dark:fill-[#080a0c] light:fill-[#f1f5f9]"
          stroke={monochrome ? 'currentColor' : `url(#${chromeGradId})`}
          strokeWidth="2"
        />

        {/* Bolt Shank / Screw Thread Details passing through diagonally */}
        <g opacity="0.95">
          {/* Thread Ridge 1 */}
          <path
            d="M32 40 L68 40"
            stroke={monochrome ? 'currentColor' : `url(#${blueGradId})`}
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Thread Ridge 2 (Center) */}
          <path
            d="M28 50 L72 50"
            stroke={monochrome ? 'currentColor' : `url(#${blueGradId})`}
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          {/* Thread Ridge 3 */}
          <path
            d="M32 60 L68 60"
            stroke={monochrome ? 'currentColor' : `url(#${blueGradId})`}
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>

        {/* Tiny Hex Bolt Head Center Accent */}
        <polygon
          points="50,42 57,46 57,54 50,58 43,54 43,46"
          fill={monochrome ? 'currentColor' : `url(#${chromeGradId})`}
        />
      </svg>

      {!iconOnly && (
        <div className="flex flex-col justify-center leading-none">
          <span className="font-heading font-black tracking-wider text-xl uppercase text-slate-900 dark:text-slate-100 transition-colors">
            Gavari
          </span>
          <span className="font-heading font-medium tracking-[0.25em] text-[10px] uppercase text-sky-600 dark:text-sky-400 transition-colors mt-0.5">
            Fastners
          </span>
        </div>
      )}
    </div>
  );
}
