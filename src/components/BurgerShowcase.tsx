import BurgerSVG from './BurgerSVG'
import { TomatoIcon, OnionIcon, LettuceIcon, CheeseIcon, PickleIcon } from './IngredientIcons'

const LAYERS = [
  { label: 'Fresh Vegetable Crown', color: 'bg-lime-500' },
  { label: 'Tomato & Onion Rings', color: 'bg-red-500' },
  { label: 'Crisp Lettuce', color: 'bg-green-500' },
  { label: 'Melted Cheddar Cheese', color: 'bg-cheese' },
  { label: 'Flame-Grilled Chicken Patty', color: 'bg-amber-700' },
]

export default function BurgerShowcase() {
  return (
    <section id="home" className="relative z-10 px-4 pt-32 pb-16 md:pt-44">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.1fr] gap-10 items-center">
        {/* Headline */}
        <div className="text-center lg:text-left fade-up" style={{ animationDelay: '0.1s' }}>
          <span className="inline-block font-heading uppercase tracking-[0.3em] text-flame-500 text-xs md:text-sm mb-4">
            Flame-Grilled &middot; Stacked Fresh &middot; Served Hot
          </span>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl leading-[1.05] text-white">
            THE ULTIMATE
            <span className="block text-flame-500 drop-shadow-[0_0_18px_rgba(255,107,26,0.6)]">
              BURGER EXPERIENCE
            </span>
          </h1>
          <p className="mt-6 text-neutral-300 text-base md:text-lg max-w-xl mx-auto lg:mx-0">
            Five layers of pure indulgence — juicy flame-grilled chicken, oozing
            melted cheese, crisp lettuce, vine-ripe tomato &amp; onion, and a
            crown of fresh vegetables, all stacked on a toasted sesame bun.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
            <a
              href="#order"
              className="font-heading uppercase tracking-wider bg-gradient-to-r from-flame-600 to-flame-700 text-white px-7 py-3.5 rounded-xl shadow-glow hover:shadow-glowLg hover:scale-105 transition-all duration-300"
            >
              Order Now
            </a>
            <a
              href="#menu"
              className="font-heading uppercase tracking-wider border border-flame-500/50 text-flame-400 px-7 py-3.5 rounded-xl hover:bg-flame-600/10 hover:scale-105 transition-all duration-300"
            >
              View Menu
            </a>
          </div>

          {/* layer legend */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-1 gap-2 max-w-sm mx-auto lg:mx-0">
            {LAYERS.map((layer) => (
              <div key={layer.label} className="flex items-center gap-3 text-sm text-neutral-300">
                <span className={`w-3 h-3 rounded-full ${layer.color} shadow-glow`} />
                {layer.label}
              </div>
            ))}
          </div>
        </div>

        {/* Burger visual */}
        <div className="relative flex items-center justify-center min-h-[420px] md:min-h-[560px] fade-up" style={{ animationDelay: '0.3s' }}>
          {/* glow disc behind burger */}
          <div className="absolute w-[80%] h-[80%] rounded-full bg-flame-600/20 blur-3xl" />

          <div className="relative w-full max-w-[560px] burger-stage animate-float">
            <BurgerSVG className="w-full h-auto" />
          </div>

          {/* decorative floating ingredients */}
          <FloatingIcon Icon={TomatoIcon} className="top-[8%] left-[2%] w-16 md:w-20" delay="0s" />
          <FloatingIcon Icon={OnionIcon} className="top-[4%] right-[4%] w-14 md:w-16" delay="0.6s" />
          <FloatingIcon Icon={LettuceIcon} className="bottom-[18%] left-[0%] w-16 md:w-20" delay="1.1s" />
          <FloatingIcon Icon={CheeseIcon} className="bottom-[10%] right-[0%] w-16 md:w-20" delay="1.6s" />
          <FloatingIcon Icon={PickleIcon} className="top-[42%] right-[-2%] w-14 md:w-16" delay="2.1s" />
        </div>
      </div>
    </section>
  )
}

interface FloatingIconProps {
  Icon: React.ComponentType<{ className?: string }>
  className: string
  delay: string
}

function FloatingIcon({ Icon, className, delay }: FloatingIconProps) {
  return (
    <div
      className={`absolute hidden sm:block animate-float drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)] ${className}`}
      style={{ animationDelay: delay }}
    >
      <Icon className="w-full h-full" />
    </div>
  )
}
