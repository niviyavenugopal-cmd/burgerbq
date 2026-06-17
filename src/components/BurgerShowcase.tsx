import './BurgerShowcase.css'

export default function BurgerShowcase() {
  return (
    <div className="burger-showcase">
      {/* Steam particles */}
      <div className="steam-wrap" aria-hidden="true">
        {[0,1,2,3,4].map(i => (
          <div key={i} className={`steam-particle sp-${i}`} />
        ))}
      </div>

      {/* Main burger SVG */}
      <div className="burger-float">
        <svg
          viewBox="0 0 320 380"
          xmlns="http://www.w3.org/2000/svg"
          className="burger-svg"
          aria-label="Premium layered burger"
          role="img"
        >
          <defs>
            {/* Bun top gradient */}
            <radialGradient id="bunTopGrad" cx="50%" cy="40%" r="55%">
              <stop offset="0%"  stopColor="#C8641A"/>
              <stop offset="60%" stopColor="#A04E10"/>
              <stop offset="100%" stopColor="#7A3608"/>
            </radialGradient>
            {/* Sesame seed */}
            <radialGradient id="seedGrad" cx="40%" cy="35%" r="60%">
              <stop offset="0%"  stopColor="#F0D08A"/>
              <stop offset="100%" stopColor="#C4A010"/>
            </radialGradient>
            {/* Bun bottom gradient */}
            <radialGradient id="bunBotGrad" cx="50%" cy="30%" r="60%">
              <stop offset="0%"  stopColor="#C06010"/>
              <stop offset="100%" stopColor="#7A3608"/>
            </radialGradient>
            {/* Patty gradient */}
            <linearGradient id="pattyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%"  stopColor="#5C2A0A"/>
              <stop offset="40%" stopColor="#3E1806"/>
              <stop offset="100%" stopColor="#2A1004"/>
            </linearGradient>
            {/* Cheese gradient */}
            <linearGradient id="cheeseGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%"  stopColor="#FFD700"/>
              <stop offset="100%" stopColor="#FFA500"/>
            </linearGradient>
            {/* Lettuce gradient */}
            <linearGradient id="lettuceGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%"  stopColor="#4CAF50"/>
              <stop offset="100%" stopColor="#2E7D32"/>
            </linearGradient>
            {/* Tomato gradient */}
            <radialGradient id="tomatoGrad" cx="50%" cy="40%" r="55%">
              <stop offset="0%"  stopColor="#F44336"/>
              <stop offset="100%" stopColor="#B71C1C"/>
            </radialGradient>
            {/* Onion gradient */}
            <linearGradient id="onionGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%"  stopColor="#CE93D8"/>
              <stop offset="100%" stopColor="#7B1FA2"/>
            </linearGradient>
            {/* Plate gradient */}
            <radialGradient id="plateGrad" cx="50%" cy="35%" r="60%">
              <stop offset="0%"  stopColor="#8B5E3C"/>
              <stop offset="60%" stopColor="#6B4423"/>
              <stop offset="100%" stopColor="#4A2E14"/>
            </radialGradient>
            {/* Plate shadow */}
            <radialGradient id="plateShadowGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%"  stopColor="rgba(0,0,0,0.6)"/>
              <stop offset="100%" stopColor="rgba(0,0,0,0)"/>
            </radialGradient>
            {/* Grill marks filter */}
            <filter id="grillShadow">
              <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="#1a0800" floodOpacity="0.7"/>
            </filter>
            <filter id="softShadow">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="rgba(0,0,0,0.5)"/>
            </filter>
          </defs>

          {/* ── Wooden plate ── */}
          <ellipse cx="160" cy="355" rx="130" ry="18" fill="url(#plateShadowGrad)" opacity="0.7"/>
          <ellipse cx="160" cy="348" rx="138" ry="20" fill="url(#plateGrad)" filter="url(#softShadow)"/>
          {/* Wood grain lines */}
          {[0,1,2,3,4].map(i => (
            <line key={i}
              x1={22+i*25} y1="340" x2={32+i*25} y2="356"
              stroke="rgba(0,0,0,0.12)" strokeWidth="1.5" strokeLinecap="round"
            />
          ))}
          <ellipse cx="160" cy="348" rx="138" ry="20" fill="none" stroke="#9B6B40" strokeWidth="2" opacity="0.5"/>
          {/* Plate highlight */}
          <ellipse cx="140" cy="342" rx="60" ry="7" fill="rgba(255,200,120,0.12)"/>

          {/* ── BUN BOTTOM ── */}
          <ellipse cx="160" cy="328" rx="118" ry="14" fill="#6A3A10" opacity="0.5"/>
          <path d="M 42 328 Q 42 312 160 312 Q 278 312 278 328 Z" fill="url(#bunBotGrad)" filter="url(#softShadow)"/>
          <path d="M 42 328 Q 160 322 278 328" fill="none" stroke="rgba(255,200,100,0.2)" strokeWidth="1"/>

          {/* ── LAYER 5: Onion & Tomato ── */}
          {/* Tomato slices */}
          <ellipse cx="120" cy="307" rx="40" ry="7" fill="url(#tomatoGrad)" opacity="0.92"/>
          <ellipse cx="195" cy="305" rx="38" ry="6.5" fill="url(#tomatoGrad)" opacity="0.88"/>
          {/* Tomato seeds */}
          <ellipse cx="110" cy="307" rx="4" ry="2.5" fill="rgba(255,235,180,0.6)"/>
          <ellipse cx="128" cy="305" rx="3.5" ry="2" fill="rgba(255,235,180,0.6)"/>
          <ellipse cx="188" cy="305" rx="4" ry="2.5" fill="rgba(255,235,180,0.6)"/>
          <ellipse cx="204" cy="307" rx="3" ry="2" fill="rgba(255,235,180,0.6)"/>
          {/* Onion rings */}
          <ellipse cx="155" cy="302" rx="32" ry="5.5" fill="none" stroke="#CE93D8" strokeWidth="4" opacity="0.85"/>
          <ellipse cx="155" cy="302" rx="20" ry="3.5" fill="none" stroke="#CE93D8" strokeWidth="3" opacity="0.7"/>
          <ellipse cx="155" cy="302" rx="10" ry="2" fill="none" stroke="#CE93D8" strokeWidth="2" opacity="0.6"/>

          {/* ── LAYER 4: Lettuce ── */}
          <path
            d="M 38 298 
               Q 55 285 80 291 Q 95 282 115 289 Q 130 278 155 285 Q 175 276 198 284
               Q 218 279 240 287 Q 262 280 278 292
               L 278 298 Q 160 308 38 298 Z"
            fill="url(#lettuceGrad)"
            filter="url(#softShadow)"
          />
          {/* Lettuce veins */}
          <path d="M 155 285 L 155 298" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2"/>
          <path d="M 115 289 L 118 298" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
          <path d="M 198 284 L 196 297" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
          {/* Lettuce highlight */}
          <path d="M 60 291 Q 100 285 140 288" stroke="rgba(150,255,130,0.3)" strokeWidth="1.5" fill="none"/>

          {/* ── LAYER 3: Melted Cheese ── */}
          <rect x="56" y="262" width="208" height="22" rx="3" fill="url(#cheeseGrad)" filter="url(#softShadow)"/>
          {/* Cheese drips */}
          {[75,105,140,175,210,240].map((x,i) => (
            <path key={i}
              d={`M ${x} 284 Q ${x+2} ${296+i*2} ${x+1} ${302+i*2}`}
              fill="url(#cheeseGrad)" stroke="none"
            />
          ))}
          {/* Cheese drip blobs */}
          {[75,105,140,175,210,240].map((x,i) => (
            <ellipse key={i} cx={x+1} cy={302+i*2} rx="5" ry="4" fill="#FFB800" opacity="0.9"/>
          ))}
          {/* Cheese sheen */}
          <rect x="56" y="262" width="208" height="8" rx="3" fill="rgba(255,255,200,0.2)"/>

          {/* ── LAYER 2: Chicken Patty ── */}
          <ellipse cx="160" cy="270" rx="112" ry="15" fill="#3E1806" opacity="0.6"/>
          <rect x="50" y="238" width="220" height="30" rx="14" fill="url(#pattyGrad)" filter="url(#grillShadow)"/>
          {/* Grill marks */}
          {[70, 100, 130, 160, 190, 220].map((x,i) => (
            <line key={i}
              x1={x} y1="240" x2={x-8} y2="266"
              stroke="rgba(0,0,0,0.5)" strokeWidth="3.5" strokeLinecap="round"
            />
          ))}
          {/* Patty texture dots */}
          {[[80,248],[110,252],[145,246],[175,252],[210,248],[240,250]].map(([x,y],i) => (
            <circle key={i} cx={x} cy={y} r="2" fill="rgba(100,40,10,0.6)"/>
          ))}
          {/* Patty highlight */}
          <ellipse cx="130" cy="244" rx="55" ry="6" fill="rgba(255,160,80,0.12)"/>
          {/* Crispy edge */}
          <rect x="50" y="238" width="220" height="30" rx="14" fill="none" stroke="#5C2A0A" strokeWidth="2"/>

          {/* ── LAYER 1: Fresh Vegetables (under patty) ── */}
          {/* Cucumber/pickle slices */}
          <ellipse cx="100" cy="237" rx="30" ry="6" fill="#558B2F" opacity="0.9"/>
          <ellipse cx="100" cy="237" rx="22" ry="4.5" fill="#33691E" opacity="0.7"/>
          <ellipse cx="210" cy="236" rx="28" ry="5.5" fill="#558B2F" opacity="0.9"/>
          <ellipse cx="210" cy="236" rx="20" ry="4" fill="#33691E" opacity="0.7"/>
          {/* Pickle seeds */}
          {[-10,0,10].map((dx,i) => (
            <ellipse key={i} cx={100+dx} cy={237} rx="2" ry="1.5" fill="rgba(200,230,130,0.6)"/>
          ))}

          {/* ── BUN TOP ── */}
          <ellipse cx="160" cy="240" rx="116" ry="12" fill="rgba(80,30,5,0.5)"/>
          <path
            d="M 44 225 Q 44 150 160 148 Q 276 150 276 225 L 276 232 Q 160 245 44 232 Z"
            fill="url(#bunTopGrad)"
            filter="url(#softShadow)"
          />
          {/* Bun shine */}
          <ellipse cx="140" cy="175" rx="55" ry="25" fill="rgba(255,210,120,0.13)" transform="rotate(-10,140,175)"/>
          {/* Sesame seeds */}
          {[
            [130,175,15],[160,165,12],[188,172,14],
            [145,190,11],[172,183,13],[115,188,10],
            [200,183,11],[155,158,10]
          ].map(([x,y,r],i) => (
            <ellipse key={i} cx={x} cy={y} rx={r/2} ry={r/3.5}
              fill="url(#seedGrad)" transform={`rotate(${-25+i*8},${x},${y})`}
            />
          ))}
          {/* Bun edge darkening */}
          <path
            d="M 44 225 Q 44 150 160 148 Q 276 150 276 225"
            fill="none" stroke="rgba(80,30,5,0.35)" strokeWidth="4"
          />
        </svg>
      </div>

      {/* Decorative scattered vegetables */}
      <VegDecor />
    </div>
  )
}

/* ── Scattered raw veg illustrations ── */
function VegDecor() {
  return (
    <div className="veg-decor" aria-hidden="true">

      {/* Tomato – top left */}
      <svg className="veg-item veg-tomato-tl" viewBox="0 0 80 80">
        <circle cx="40" cy="44" r="32" fill="#E53935"/>
        <path d="M40 12 Q44 8 40 5 Q36 8 40 12Z" fill="#4CAF50"/>
        <path d="M40 12 Q52 6 55 10 Q50 16 40 14Z" fill="#388E3C"/>
        <path d="M40 12 Q28 6 25 10 Q30 16 40 14Z" fill="#388E3C"/>
        <ellipse cx="32" cy="36" rx="6" ry="8" fill="rgba(255,80,80,0.3)"/>
        <line x1="40" y1="14" x2="40" y2="60" stroke="rgba(180,20,20,0.3)" strokeWidth="1.5"/>
        <line x1="15" y1="40" x2="65" y2="48" stroke="rgba(180,20,20,0.2)" strokeWidth="1.5"/>
      </svg>

      {/* Onion – bottom left */}
      <svg className="veg-item veg-onion-bl" viewBox="0 0 80 80">
        <ellipse cx="40" cy="46" rx="28" ry="22" fill="#CE93D8"/>
        <ellipse cx="40" cy="46" rx="18" ry="14" fill="#BA68C8" opacity="0.8"/>
        <ellipse cx="40" cy="46" rx="9" ry="7" fill="#AB47BC" opacity="0.7"/>
        <path d="M40 24 Q44 12 40 8 Q36 12 40 24Z" fill="#CE93D8"/>
        <ellipse cx="34" cy="40" rx="4" ry="6" fill="rgba(255,255,255,0.2)"/>
      </svg>

      {/* Lettuce – top right */}
      <svg className="veg-item veg-lettuce-tr" viewBox="0 0 90 70">
        <path d="M10 50 Q20 20 45 18 Q70 20 80 50 Q65 60 45 62 Q25 60 10 50Z" fill="#66BB6A"/>
        <path d="M10 50 Q15 30 30 25 Q20 40 18 55Z" fill="#4CAF50"/>
        <path d="M80 50 Q75 30 60 25 Q70 40 72 55Z" fill="#4CAF50"/>
        <path d="M45 18 L45 60" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5"/>
        <path d="M45 35 Q30 30 15 48" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
        <path d="M45 35 Q60 30 75 48" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
        <path d="M10 50 Q30 65 45 62 Q60 65 80 50" fill="rgba(100,200,90,0.2)"/>
      </svg>

      {/* Cheese slice – bottom right */}
      <svg className="veg-item veg-cheese-br" viewBox="0 0 80 70">
        <polygon points="5,65 75,65 75,20 5,20" fill="#FFD600"/>
        <polygon points="5,20 75,20 75,28 5,28" fill="#FFC107" opacity="0.7"/>
        {/* Holes */}
        <ellipse cx="25" cy="45" rx="7" ry="6" fill="#FFA000" opacity="0.5"/>
        <ellipse cx="52" cy="48" rx="6" ry="5" fill="#FFA000" opacity="0.5"/>
        <ellipse cx="38" cy="30" rx="5" ry="4" fill="#FFA000" opacity="0.5"/>
        <polygon points="5,65 75,65 75,63 5,63" fill="#FF8F00" opacity="0.4"/>
      </svg>

      {/* Pickle – far left */}
      <svg className="veg-item veg-pickle-l" viewBox="0 0 70 30">
        <ellipse cx="35" cy="15" rx="32" ry="12" fill="#558B2F"/>
        <ellipse cx="35" cy="15" rx="28" ry="9" fill="#689F38"/>
        {[-14,-4,6,16].map((dx,i) => (
          <ellipse key={i} cx={35+dx} cy={15} rx="3" ry="2.5" fill="rgba(200,240,140,0.5)"/>
        ))}
        <path d="M7 15 Q35 10 63 15" stroke="rgba(100,150,40,0.4)" strokeWidth="1.5" fill="none"/>
      </svg>
    </div>
  )
}
