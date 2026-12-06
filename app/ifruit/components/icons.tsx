type IconProps = { className?: string }

export function SignalIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 18" aria-hidden="true">
      <rect x="1" y="12" width="3.2" height="6" rx="0.6" fill="currentColor" />
      <rect x="6.4" y="8.5" width="3.2" height="9.5" rx="0.6" fill="currentColor" />
      <rect x="11.8" y="5" width="3.2" height="13" rx="0.6" fill="currentColor" />
      <rect x="17.2" y="1.5" width="3.2" height="16.5" rx="0.6" fill="currentColor" opacity="0.35" />
    </svg>
  )
}

export function PointIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 20 20" aria-hidden="true">
      <path fill="currentColor" d="M10 1.2 12.4 7.6 18.8 10 12.4 12.4 10 18.8 7.6 12.4 1.2 10 7.6 7.6z" />
    </svg>
  )
}

export function BatteryIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 28 14" aria-hidden="true">
      <rect x="0.8" y="0.8" width="22.6" height="12.4" rx="2.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <rect x="24.6" y="4.2" width="2.2" height="5.6" rx="0.7" fill="currentColor" />
      <rect x="2.6" y="2.6" width="15.2" height="8.8" rx="1" fill="currentColor" />
    </svg>
  )
}

export function BrandMark({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="36" r="18" fill="none" stroke="currentColor" strokeWidth="3.2" />
      <path
        d="M32 18c1.6-7.2 8.4-11.2 14.4-9.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path d="M33.2 16.8c7.2-.6 13.2 3.4 14.2 9.2-7.4 1.4-13.4-.8-14.2-9.2z" fill="currentColor" />
    </svg>
  )
}

export function ReturnIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M11 5V2L5 7l6 5V9c3.4.2 6 2.6 6 5.6 0 2.8-2.2 5.2-5.2 5.5v2.1C18.2 21.8 21 18.4 21 14.4 21 9.8 16.8 5.6 11 5z"
      />
    </svg>
  )
}

export function SearchIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.2" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M15.2 15.2 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function BackIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M15.4 4.6 7.1 12l8.3 7.4 1.7-1.6L10.6 12l6.5-5.8z" />
    </svg>
  )
}

export function TrashIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="currentColor" d="M18 7h12l1.2 3H38v3.2H10V10h6.8L18 7zm-3.2 8.2h18.4l-1.3 24.2c-.1 1.4-1.2 2.4-2.6 2.4H18.7c-1.4 0-2.5-1-2.6-2.4L14.8 15.2z" />
      <path fill="currentColor" d="M21 20.5h2.4v16H21zm5.6 0H29v16h-2.4z" opacity="0.55" />
    </svg>
  )
}

export function PhoneIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 7a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.5.57 3.6a1 1 0 0 1-.25 1l-2.22 2.2z"
      />
    </svg>
  )
}

export function HangupIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <g transform="rotate(135 12 12)">
        <path
          fill="currentColor"
          d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 7a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.5.57 3.6a1 1 0 0 1-.25 1l-2.22 2.2z"
        />
      </g>
    </svg>
  )
}

export function MessageIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 10h32a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H22.2L12 40.2c-1.1.9-2.7.1-2.7-1.3V32h-1.3a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3z"
      />
    </svg>
  )
}

export function PersonGlyph({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="16" r="7" fill="currentColor" />
      <path fill="currentColor" d="M10 40c1.6-8 7-12 14-12s12.4 4 14 12H10z" />
    </svg>
  )
}

export function ContactAvatar({
  name,
  hue,
  className,
}: {
  name: string
  hue: number
  className?: string
}) {
  const initial = name.trim().slice(0, 1) || '?'
  const bg = `hsl(${hue} 36% 28%)`
  const band = `hsl(${hue} 42% 42%)`
  const spot = `hsl(${hue} 55% 70%)`
  return (
    <svg className={className} viewBox="0 0 80 80" aria-hidden="true">
      <rect width="80" height="80" fill={bg} />
      <rect y="58" width="80" height="22" fill={band} />
      <circle cx="64" cy="16" r="9" fill={spot} />
      <text
        x="40"
        y="48"
        textAnchor="middle"
        fill="#fff"
        fontSize="30"
        fontFamily="Noto Sans TC, PingFang TC, Microsoft JhengHei, WenQuanYi Micro Hei, sans-serif"
      >
        {initial}
      </text>
    </svg>
  )
}
