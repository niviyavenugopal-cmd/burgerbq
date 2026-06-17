interface IconProps {
  className?: string
}

export function TomatoIcon({ className = '' }: IconProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <ellipse cx="50" cy="55" rx="38" ry="36" fill="#e0432b" />
      <ellipse cx="38" cy="42" rx="14" ry="10" fill="#ff8a72" opacity="0.5" />
      <path d="M50 18 C44 10 36 12 34 20 C42 18 46 22 50 28 C54 22 58 18 66 20 C64 12 56 10 50 18 Z" fill="#5e9a2c" />
    </svg>
  )
}

export function OnionIcon({ className = '' }: IconProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <ellipse cx="50" cy="50" rx="40" ry="40" fill="#e9d6f0" />
      <ellipse cx="50" cy="50" rx="40" ry="40" fill="none" stroke="#caa0d9" strokeWidth="4" />
      <ellipse cx="50" cy="50" rx="28" ry="28" fill="none" stroke="#caa0d9" strokeWidth="4" />
      <ellipse cx="50" cy="50" rx="16" ry="16" fill="none" stroke="#caa0d9" strokeWidth="4" />
      <ellipse cx="50" cy="50" rx="6" ry="6" fill="#dab7e8" />
    </svg>
  )
}

export function LettuceIcon({ className = '' }: IconProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        d="M10 60 C20 30 40 40 50 30 C60 20 80 30 90 55 C95 70 85 85 65 85 C40 90 15 80 10 60 Z"
        fill="#7bb73a"
      />
      <path d="M20 58 C30 48 45 52 50 44 C58 36 72 44 80 56" stroke="#a9e066" strokeWidth="5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function CheeseIcon({ className = '' }: IconProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M10 30 L90 15 L92 60 L8 78 Z" fill="#f5a623" />
      <path d="M10 30 L90 15 L92 60 L8 78 Z" fill="none" stroke="#ffd54a" strokeWidth="3" />
      <circle cx="35" cy="42" r="5" fill="#ffd54a" />
      <circle cx="60" cy="34" r="4" fill="#ffd54a" />
      <circle cx="50" cy="58" r="6" fill="#ffd54a" />
    </svg>
  )
}

export function PickleIcon({ className = '' }: IconProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <ellipse cx="50" cy="50" rx="42" ry="20" transform="rotate(-20 50 50)" fill="#7bb73a" />
      <ellipse cx="50" cy="50" rx="42" ry="20" transform="rotate(-20 50 50)" fill="none" stroke="#5e9a2c" strokeWidth="3" />
      <g fill="#a9e066">
        <ellipse cx="30" cy="55" rx="4" ry="6" transform="rotate(-20 30 55)" />
        <ellipse cx="45" cy="48" rx="4" ry="6" transform="rotate(-20 45 48)" />
        <ellipse cx="60" cy="42" rx="4" ry="6" transform="rotate(-20 60 42)" />
        <ellipse cx="75" cy="35" rx="4" ry="6" transform="rotate(-20 75 35)" />
      </g>
    </svg>
  )
}
