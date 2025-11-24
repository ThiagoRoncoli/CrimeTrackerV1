import React from 'react'

export default function GooglePlayBadge({ variant = 'dark', className = '' }: { variant?: 'dark' | 'light'; className?: string }) {
  // variant 'dark' -> white text/icon (for dark backgrounds)
  // variant 'light' -> black text/icon (for light backgrounds)
  const isDark = variant === 'dark'
  const textColor = isDark ? '#ffffff' : '#000000'
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 135 40"
      width="135"
      height="40"
      className={className}
      role="img"
      aria-label="Disponível no Google Play"
    >
      <g fill="none" fillRule="evenodd">
        {/* Play triangle (multicolor) */}
        <g transform="translate(6 6)">
          <path d="M0 0v28l22-14z" fill="#00A0FF" />
          <path d="M0 0l22 14-22 14z" fill="#00C853" transform="translate(0 0)" opacity="0.95" />
          <path d="M22 14L0 28V0z" fill="#FF3D00" opacity="0.9" />
        </g>
        {/* Text */}
        <g transform="translate(40 8)">
          <text x="0" y="0" fontFamily="Roboto, Arial, sans-serif" fontSize="7" fontWeight="700" fill={textColor}>
            <tspan x="0" y="8">Disponível no</tspan>
          </text>
          <text x="0" y="0" fontFamily="Roboto, Arial, sans-serif" fontSize="12" fontWeight="700" fill={textColor}>
            <tspan x="0" y="26">Google Play</tspan>
          </text>
        </g>
      </g>
    </svg>
  )
}
