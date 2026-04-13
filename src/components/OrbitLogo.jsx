import React from 'react'

export default function OrbitLogo({ size = 'md', variant = 'color' }) {
  const sizes = {
    sm: { width: 90, dot: 6, circleR: 9, cx: 14, cy: 14, fontSize: 22 },
    md: { width: 120, dot: 8, circleR: 12, cx: 18, cy: 18, fontSize: 30 },
    lg: { width: 180, dot: 11, circleR: 17, cx: 26, cy: 26, fontSize: 44 },
  }
  const s = sizes[size] || sizes.md
  const blue = variant === 'white' ? '#FFFFFF' : '#1878BD'
  const dark = variant === 'white' ? '#FFFFFF' : '#1A1A1A'

  return (
    <svg
      width={s.width}
      viewBox={`0 0 ${s.width} ${s.cx * 2}`}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Orbit"
    >
      {/* Dot above "o" */}
      <circle cx={s.cx * 0.52} cy={s.cx * 0.22} r={s.dot * 0.55} fill={dark} />
      {/* "o" circle ring */}
      <circle cx={s.cx} cy={s.cx} r={s.circleR} fill="none" stroke={blue} strokeWidth={s.circleR * 0.26} />
      {/* "rbit" text */}
      <text
        x={s.cx * 2 + 2}
        y={s.cx + s.fontSize * 0.38}
        fontFamily="'Inter', Arial, sans-serif"
        fontWeight="800"
        fontSize={s.fontSize}
        fill={dark}
        letterSpacing="-0.5"
      >
        rbit
      </text>
    </svg>
  )
}
