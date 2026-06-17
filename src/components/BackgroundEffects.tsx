const BURGER_LETTERS = ['B', 'U', 'R', 'G', 'E', 'R']

export default function BackgroundEffects() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Blurred modern kitchen backdrop */}
      <div className="kitchen-bg" />

      {/* Neon BURGER sign glowing behind everything */}
      <div className="absolute top-[6%] left-0 right-0 flex justify-center opacity-70 mix-blend-screen">
        <div className="neon-sign">
          {BURGER_LETTERS.map((letter, i) => (
            <div className="neon-letter-wrap" key={`${letter}-${i}`}>
              <span className="neon-letter">{letter}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Steam / smoke puffs rising behind burger */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-[26%] w-[1px] h-[1px]">
        <span className="steam-puff w-20 h-20 left-[-60px]" style={{ animationDelay: '0s' }} />
        <span className="steam-puff w-24 h-24 left-[10px]" style={{ animationDelay: '1.2s' }} />
        <span className="steam-puff w-16 h-16 left-[60px]" style={{ animationDelay: '2.4s' }} />
        <span className="steam-puff w-20 h-20 left-[-10px]" style={{ animationDelay: '3.4s' }} />
      </div>

      {/* Warm cinematic vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-char-950 via-transparent to-char-950/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-char-950/80 via-transparent to-char-950/60" />
    </div>
  )
}
