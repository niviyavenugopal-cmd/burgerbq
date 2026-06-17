import OrderPanel from './OrderPanel'
import { TomatoIcon, OnionIcon, LettuceIcon, CheeseIcon, PickleIcon } from './IngredientIcons'

const INGREDIENTS = [
  { Icon: TomatoIcon, name: 'Vine-Ripe Tomato' },
  { Icon: OnionIcon, name: 'Red Onion' },
  { Icon: LettuceIcon, name: 'Crisp Lettuce' },
  { Icon: CheeseIcon, name: 'Cheddar Cheese' },
  { Icon: PickleIcon, name: 'Tangy Pickles' },
]

export default function OrderSection() {
  return (
    <section id="menu" className="relative z-10 px-4 py-20">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.2fr] gap-12 items-start">
        <OrderPanel />

        <div className="fade-up" style={{ animationDelay: '0.5s' }}>
          <h2 className="font-display text-3xl md:text-4xl text-white mb-2">
            SOURCED <span className="text-flame-500">FRESH</span> DAILY
          </h2>
          <p className="text-neutral-400 mb-8 max-w-lg">
            Every burger starts with hand-picked produce from local farms — crisp,
            colorful, and ready to stack.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {INGREDIENTS.map(({ Icon, name }) => (
              <div
                key={name}
                className="glass-card rounded-2xl p-5 flex flex-col items-center text-center gap-3 hover:scale-105 hover:shadow-glow transition-all duration-300"
              >
                <Icon className="w-14 h-14 md:w-16 md:h-16 drop-shadow-[0_6px_10px_rgba(0,0,0,0.4)]" />
                <span className="text-xs md:text-sm font-heading uppercase tracking-wide text-neutral-300">
                  {name}
                </span>
              </div>
            ))}
          </div>

          {/* Highlight stats / about teaser */}
          <div id="about" className="grid grid-cols-3 gap-4 mt-10">
            <Stat value="100%" label="Fresh Ingredients" />
            <Stat value="15min" label="Avg. Prep Time" />
            <Stat value="4.9★" label="Customer Rating" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="glass-card rounded-2xl py-6 text-center hover:shadow-glow transition-all duration-300">
      <p className="font-display text-2xl md:text-3xl text-flame-500">{value}</p>
      <p className="text-xs text-neutral-400 mt-1 uppercase tracking-wide font-heading">{label}</p>
    </div>
  )
}
