import './BackgroundEffects.css'

const LETTERS = ['B','U','R','G','E','R']

export default function BackgroundEffects() {
  return (
    <div className="bg-root" aria-hidden="true">

      {/* Kitchen wall tiles */}
      <div className="kitchen-wall" />

      {/* Ambient warm light blobs */}
      <div className="light-blob lb1" />
      <div className="light-blob lb2" />
      <div className="light-blob lb3" />

      {/* Depth blur overlay */}
      <div className="depth-blur" />

      {/* NEON BURGER sign */}
      <div className="neon-sign">
        {LETTERS.map((l, i) => (
          <span key={i} className={`neon-letter nl-${i}`}>{l}</span>
        ))}
      </div>

      {/* Counter / bar surface at bottom */}
      <div className="counter-surface" />
      <div className="counter-edge" />

      {/* Subtle dark vignette */}
      <div className="vignette" />
    </div>
  )
}
