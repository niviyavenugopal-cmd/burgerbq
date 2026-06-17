interface BurgerSVGProps {
  className?: string
}

/**
 * A detailed, layered burger illustration built entirely in SVG.
 * Contains 5 distinct visible layers on a wooden plate:
 * bottom bun -> chicken patty -> melted cheese -> lettuce -> tomato/onion -> top bun (fresh veg crown)
 */
export default function BurgerSVG({ className = '' }: BurgerSVGProps) {
  return (
    <svg
      viewBox="0 0 600 520"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Realistic layered burger on a wooden plate"
    >
      <defs>
        <radialGradient id="plateShine" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#caa46b" />
          <stop offset="100%" stopColor="#7a4f2a" />
        </radialGradient>
        <linearGradient id="bunTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2b860" />
          <stop offset="55%" stopColor="#d99a3f" />
          <stop offset="100%" stopColor="#b97a2c" />
        </linearGradient>
        <linearGradient id="bunBottom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d99a3f" />
          <stop offset="100%" stopColor="#a8702a" />
        </linearGradient>
        <linearGradient id="lettuce" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9bd64f" />
          <stop offset="50%" stopColor="#7bb73a" />
          <stop offset="100%" stopColor="#5e9a2c" />
        </linearGradient>
        <linearGradient id="cheeseGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffd54a" />
          <stop offset="100%" stopColor="#f5a623" />
        </linearGradient>
        <linearGradient id="pattyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8a5a32" />
          <stop offset="100%" stopColor="#5c3a1e" />
        </linearGradient>
        <linearGradient id="tomatoGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff6b52" />
          <stop offset="100%" stopColor="#e0432b" />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff8a1e" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ff8a1e" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ambient glow behind burger */}
      <circle cx="300" cy="240" r="260" fill="url(#glow)" />

      {/* wooden plate */}
      <ellipse cx="300" cy="430" rx="270" ry="48" fill="url(#plateShine)" />
      <ellipse cx="300" cy="420" rx="270" ry="44" fill="#8c5a30" opacity="0.9" />
      <ellipse cx="300" cy="412" rx="250" ry="36" fill="#6b4423" opacity="0.6" />

      {/* bottom bun */}
      <g>
        <ellipse cx="300" cy="392" rx="200" ry="44" fill="url(#bunBottom)" />
        <ellipse cx="300" cy="380" rx="195" ry="30" fill="#c4863a" opacity="0.5" />
      </g>

      {/* LAYER 1: Chicken patty (grilled, charred edges) */}
      <g>
        <ellipse cx="300" cy="358" rx="190" ry="28" fill="url(#pattyGrad)" />
        <ellipse cx="300" cy="350" rx="185" ry="22" fill="#6e4524" />
        {/* grill marks */}
        <g stroke="#3c2511" strokeWidth="4" strokeLinecap="round" opacity="0.7">
          <line x1="150" y1="345" x2="220" y2="362" />
          <line x1="200" y1="340" x2="270" y2="358" />
          <line x1="250" y1="338" x2="320" y2="355" />
          <line x1="300" y1="338" x2="370" y2="356" />
          <line x1="350" y1="340" x2="420" y2="358" />
          <line x1="400" y1="345" x2="450" y2="360" />
        </g>
      </g>

      {/* LAYER 2: Melted cheese (draping over patty) */}
      <g>
        <path
          d="M115 340
             C 140 300, 200 318, 230 332
             C 270 350, 320 308, 370 330
             C 420 350, 460 300, 485 338
             C 495 352, 480 366, 460 364
             C 430 380, 170 380, 140 364
             C 122 360, 108 352, 115 340 Z"
          fill="url(#cheeseGrad)"
        />
        {/* cheese drips */}
        <path d="M150 350 q4 22 10 30 q8 -4 6 -26 Z" fill="#ffd54a" />
        <path d="M260 358 q4 26 12 34 q9 -4 6 -30 Z" fill="#ffd54a" />
        <path d="M390 356 q4 24 11 32 q9 -4 6 -28 Z" fill="#ffd54a" />
        <path d="M450 348 q4 20 10 26 q8 -4 5 -24 Z" fill="#ffd54a" />
      </g>

      {/* LAYER 3: Lettuce (frilly edges) */}
      <g>
        <path
          d="M105 322
             C 130 300, 175 314, 205 304
             C 240 292, 270 312, 305 300
             C 345 290, 380 312, 415 300
             C 450 290, 480 308, 498 322
             C 506 332, 498 344, 480 340
             C 440 352, 165 352, 125 340
             C 108 336, 98 330, 105 322 Z"
          fill="url(#lettuce)"
        />
        {/* lettuce highlight ruffles */}
        <g fill="#a9e066" opacity="0.6">
          <ellipse cx="160" cy="310" rx="22" ry="8" />
          <ellipse cx="240" cy="302" rx="24" ry="8" />
          <ellipse cx="330" cy="304" rx="24" ry="8" />
          <ellipse cx="420" cy="308" rx="22" ry="8" />
        </g>
      </g>

      {/* LAYER 4: Tomato + onion ring layer */}
      <g>
        {/* tomato slices */}
        <ellipse cx="200" cy="296" rx="48" ry="14" fill="url(#tomatoGrad)" />
        <ellipse cx="200" cy="294" rx="40" ry="10" fill="#ff8a72" opacity="0.55" />
        <g fill="#ffd9c9" opacity="0.85">
          <circle cx="185" cy="294" r="3" />
          <circle cx="200" cy="291" r="3.2" />
          <circle cx="215" cy="295" r="3" />
          <circle cx="195" cy="298" r="2.6" />
        </g>

        <ellipse cx="320" cy="294" rx="50" ry="14" fill="url(#tomatoGrad)" />
        <ellipse cx="320" cy="292" rx="42" ry="10" fill="#ff8a72" opacity="0.55" />
        <g fill="#ffd9c9" opacity="0.85">
          <circle cx="305" cy="292" r="3" />
          <circle cx="320" cy="289" r="3.2" />
          <circle cx="335" cy="293" r="3" />
        </g>

        {/* onion rings */}
        <g stroke="#f4e7f7" strokeWidth="3" fill="none" opacity="0.9">
          <ellipse cx="430" cy="290" rx="46" ry="13" stroke="#e7d3ee" />
          <ellipse cx="430" cy="290" rx="46" ry="13" fill="#dab7e8" opacity="0.35" />
          <ellipse cx="430" cy="290" rx="30" ry="8" />
          <ellipse cx="430" cy="290" rx="14" ry="4" />
        </g>
        <g stroke="#f4e7f7" strokeWidth="3" fill="none" opacity="0.8">
          <ellipse cx="130" cy="288" rx="40" ry="11" stroke="#e7d3ee" />
          <ellipse cx="130" cy="288" rx="40" ry="11" fill="#dab7e8" opacity="0.3" />
          <ellipse cx="130" cy="288" rx="24" ry="6" />
        </g>
      </g>

      {/* LAYER 5: Fresh vegetables crown (mixed greens, herbs, sesame) sitting just under top bun */}
      <g>
        <path
          d="M95 286
             C 130 262, 190 280, 230 268
             C 270 256, 320 278, 360 264
             C 400 252, 450 272, 490 262
             C 512 274, 508 290, 488 292
             C 430 306, 150 306, 112 294
             C 98 290, 88 290, 95 286 Z"
          fill="#5e9a2c"
        />
        {/* herb flecks */}
        <g fill="#7bc23f">
          <ellipse cx="160" cy="272" rx="10" ry="5" transform="rotate(-15 160 272)" />
          <ellipse cx="230" cy="266" rx="10" ry="5" transform="rotate(10 230 266)" />
          <ellipse cx="320" cy="266" rx="10" ry="5" transform="rotate(-8 320 266)" />
          <ellipse cx="410" cy="270" rx="10" ry="5" transform="rotate(12 410 270)" />
          <ellipse cx="470" cy="276" rx="9" ry="5" transform="rotate(-5 470 276)" />
        </g>
        {/* tiny red pepper fleck accents */}
        <g fill="#ff6b52">
          <circle cx="190" cy="276" r="3" />
          <circle cx="280" cy="270" r="3" />
          <circle cx="370" cy="272" r="3" />
          <circle cx="445" cy="280" r="3" />
        </g>
      </g>

      {/* top bun */}
      <g>
        <path
          d="M100 270
             C 100 170, 500 170, 500 270
             L 500 282
             C 500 296, 100 296, 100 282 Z"
          fill="url(#bunTop)"
        />
        {/* bun highlight */}
        <path
          d="M140 230 C 200 178, 400 178, 460 230"
          stroke="#ffe0a3"
          strokeWidth="10"
          fill="none"
          opacity="0.45"
          strokeLinecap="round"
        />
        {/* sesame seeds */}
        <g fill="#fff7e0">
          <ellipse cx="180" cy="210" rx="6" ry="3.5" transform="rotate(-20 180 210)" />
          <ellipse cx="230" cy="192" rx="6" ry="3.5" transform="rotate(10 230 192)" />
          <ellipse cx="280" cy="184" rx="6" ry="3.5" transform="rotate(-5 280 184)" />
          <ellipse cx="330" cy="188" rx="6" ry="3.5" transform="rotate(15 330 188)" />
          <ellipse cx="380" cy="200" rx="6" ry="3.5" transform="rotate(-12 380 200)" />
          <ellipse cx="420" cy="220" rx="6" ry="3.5" transform="rotate(8 420 220)" />
          <ellipse cx="255" cy="210" rx="6" ry="3.5" transform="rotate(-8 255 210)" />
          <ellipse cx="350" cy="215" rx="6" ry="3.5" transform="rotate(5 350 215)" />
        </g>
      </g>

      {/* skewer pick */}
      <g transform="rotate(18 300 230)">
        <rect x="294" y="120" width="8" height="160" rx="4" fill="#caa46b" />
        <path d="M298 110 L312 132 L284 132 Z" fill="#e0432b" />
      </g>
    </svg>
  )
}
