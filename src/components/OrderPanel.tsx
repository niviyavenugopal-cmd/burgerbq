import { useMemo, useState } from 'react'

interface BurgerOption {
  id: string
  name: string
  description: string
  price: number
}

const BURGER_OPTIONS: BurgerOption[] = [
  { id: 'classic', name: 'Classic Char Burger', description: 'Chicken patty, cheddar, lettuce, tomato', price: 8.99 },
  { id: 'double', name: 'Double Smoke Stack', description: 'Double patty, double cheese, smoky BBQ', price: 12.49 },
  { id: 'veggie', name: 'Garden Veggie Deluxe', description: 'Grilled veg patty, fresh greens, onion', price: 7.99 },
  { id: 'spicy', name: 'Inferno Spicy Burger', description: 'Spicy patty, jalapeños, pepper jack', price: 9.49 },
]

const DELIVERY_OPTIONS = [
  { id: 'pickup', label: 'Self Pickup', price: 0 },
  { id: 'standard', label: 'Standard Delivery', price: 2.5 },
  { id: 'express', label: 'Express Delivery', price: 5.0 },
]

export default function OrderPanel() {
  const [selectedBurger, setSelectedBurger] = useState(BURGER_OPTIONS[0].id)
  const [quantity, setQuantity] = useState(1)
  const [delivery, setDelivery] = useState(DELIVERY_OPTIONS[1].id)
  const [added, setAdded] = useState(false)

  const burger = useMemo(
    () => BURGER_OPTIONS.find((b) => b.id === selectedBurger)!,
    [selectedBurger],
  )

  const deliveryFee = useMemo(
    () => DELIVERY_OPTIONS.find((d) => d.id === delivery)?.price ?? 0,
    [delivery],
  )

  const subtotal = burger.price * quantity
  const total = subtotal + deliveryFee

  const handleAddToCart = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <aside
      id="order"
      className="glass-card rounded-3xl p-6 md:p-7 w-full max-w-md mx-auto lg:mx-0 fade-up"
      style={{ animationDelay: '0.4s' }}
    >
      <h2 className="font-display text-2xl md:text-3xl text-white mb-1">
        BUILD YOUR <span className="text-flame-500">ORDER</span>
      </h2>
      <p className="text-sm text-neutral-400 mb-6">Pick your burger, set your quantity, and get it delivered hot.</p>

      {/* Burger options */}
      <div className="flex flex-col gap-3 mb-6">
        {BURGER_OPTIONS.map((option) => (
          <label
            key={option.id}
            className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 cursor-pointer transition-all duration-300 hover:scale-[1.02] ${
              selectedBurger === option.id
                ? 'border-flame-500 bg-flame-600/10 shadow-glow'
                : 'border-white/10 bg-white/5 hover:border-flame-500/40'
            }`}
          >
            <div className="flex items-center gap-3">
              <input
                type="radio"
                name="burger"
                value={option.id}
                checked={selectedBurger === option.id}
                onChange={() => setSelectedBurger(option.id)}
                className="accent-flame-600 w-4 h-4"
              />
              <div>
                <p className="font-heading text-sm md:text-base text-white">{option.name}</p>
                <p className="text-xs text-neutral-400">{option.description}</p>
              </div>
            </div>
            <span className="font-heading text-flame-400 text-sm md:text-base whitespace-nowrap">
              ${option.price.toFixed(2)}
            </span>
          </label>
        ))}
      </div>

      {/* Quantity selector */}
      <div className="flex items-center justify-between mb-6 bg-white/5 rounded-xl px-4 py-3 border border-white/10">
        <span className="font-heading text-sm uppercase tracking-wider text-neutral-300">Quantity</span>
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="w-9 h-9 rounded-full border border-flame-500/50 text-flame-400 text-lg flex items-center justify-center hover:bg-flame-600/20 hover:scale-110 transition-all"
          >
            –
          </button>
          <span className="font-heading text-lg text-white w-6 text-center">{quantity}</span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => Math.min(10, q + 1))}
            className="w-9 h-9 rounded-full border border-flame-500/50 text-flame-400 text-lg flex items-center justify-center hover:bg-flame-600/20 hover:scale-110 transition-all"
          >
            +
          </button>
        </div>
      </div>

      {/* Delivery options */}
      <div className="mb-6">
        <span className="font-heading text-sm uppercase tracking-wider text-neutral-300 block mb-3">
          Delivery Option
        </span>
        <div className="grid grid-cols-3 gap-2">
          {DELIVERY_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setDelivery(option.id)}
              className={`rounded-xl border px-2 py-3 text-center transition-all duration-300 hover:scale-[1.04] ${
                delivery === option.id
                  ? 'border-flame-500 bg-flame-600/10 shadow-glow text-white'
                  : 'border-white/10 bg-white/5 text-neutral-300 hover:border-flame-500/40'
              }`}
            >
              <span className="block text-xs font-heading uppercase tracking-wide">{option.label}</span>
              <span className="block text-xs text-flame-400 mt-1">
                {option.price === 0 ? 'Free' : `+$${option.price.toFixed(2)}`}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Price breakdown */}
      <div className="rounded-xl bg-white/5 border border-white/10 px-4 py-4 mb-6 space-y-2">
        <div className="flex justify-between text-sm text-neutral-300">
          <span>Subtotal ({quantity}x {burger.name})</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm text-neutral-300">
          <span>Delivery</span>
          <span>{deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}</span>
        </div>
        <div className="h-px bg-white/10 my-1" />
        <div className="flex justify-between font-heading text-lg text-white">
          <span>Total</span>
          <span className="text-flame-400">${total.toFixed(2)}</span>
        </div>
      </div>

      {/* Add to cart button */}
      <button
        type="button"
        onClick={handleAddToCart}
        className="w-full font-heading uppercase tracking-wider text-white py-4 rounded-xl bg-gradient-to-r from-flame-600 via-flame-500 to-flame-700 shadow-glow hover:shadow-glowLg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 animate-pulseGlow"
      >
        {added ? '✓ Added to Cart' : 'Add to Cart'}
      </button>
    </aside>
  )
}
