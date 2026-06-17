import { useState } from 'react'
import './OrderPanel.css'

interface BurgerOption {
  id: string
  name: string
  desc: string
  price: number
  tag?: string
}

const BURGERS: BurgerOption[] = [
  { id: 'inferno',  name: 'Inferno Stack',   desc: 'Double crispy chicken, sriracha mayo, pickled jalapeños', price: 14.99, tag: '🔥 BESTSELLER' },
  { id: 'classic',  name: 'Classic Blaze',   desc: 'Angus beef, aged cheddar, caramelised onions',           price: 12.99 },
  { id: 'truffle',  name: 'Truffle Royale',  desc: 'Wagyu patty, truffle aioli, crispy shallots',            price: 18.99, tag: '⭐ PREMIUM' },
  { id: 'veggie',   name: 'Garden Flame',    desc: 'Charred portobello, smoked gouda, roasted peppers',       price: 11.99 },
]

const DELIVERY = [
  { id: 'pickup',   label: '🏃 Pickup',  sub: 'Ready in 15 min', extra: 0 },
  { id: 'delivery', label: '🛵 Deliver', sub: '30–45 min',        extra: 2.99 },
]

export default function OrderPanel() {
  const [selected, setSelected]   = useState('inferno')
  const [qty, setQty]             = useState(1)
  const [delivery, setDelivery]   = useState('pickup')
  const [added, setAdded]         = useState(false)

  const burger  = BURGERS.find(b => b.id === selected)!
  const dlv     = DELIVERY.find(d => d.id === delivery)!
  const subtotal = burger.price * qty
  const total    = subtotal + dlv.extra

  function handleAdd() {
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <aside className="order-panel" id="order">
      <div className="op-header">
        <p className="op-eyebrow">Build Your Order</p>
        <h2 className="op-title">Craft Your<br/><span>Perfect Burger</span></h2>
      </div>

      {/* Burger selector */}
      <div className="op-section">
        <p className="op-label">Choose Your Burger</p>
        <div className="burger-list">
          {BURGERS.map(b => (
            <button
              key={b.id}
              className={`burger-option ${selected === b.id ? 'active' : ''}`}
              onClick={() => { setSelected(b.id); setQty(1) }}
            >
              <div className="bo-top">
                <span className="bo-name">{b.name}</span>
                <span className="bo-price">${b.price.toFixed(2)}</span>
              </div>
              <p className="bo-desc">{b.desc}</p>
              {b.tag && <span className="bo-tag">{b.tag}</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div className="op-section op-row">
        <div>
          <p className="op-label">Quantity</p>
          <div className="qty-control">
            <button
              className="qty-btn"
              onClick={() => setQty(q => Math.max(1, q-1))}
              aria-label="Decrease quantity"
            >−</button>
            <span className="qty-val">{qty}</span>
            <button
              className="qty-btn"
              onClick={() => setQty(q => Math.min(10, q+1))}
              aria-label="Increase quantity"
            >+</button>
          </div>
        </div>

        {/* Delivery toggle */}
        <div>
          <p className="op-label">Fulfillment</p>
          <div className="dlv-toggle">
            {DELIVERY.map(d => (
              <button
                key={d.id}
                className={`dlv-btn ${delivery === d.id ? 'active' : ''}`}
                onClick={() => setDelivery(d.id)}
              >
                <span>{d.label}</span>
                <span className="dlv-sub">{d.sub}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Price breakdown */}
      <div className="op-section price-section">
        <div className="price-row">
          <span>Subtotal ({qty}×)</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        {dlv.extra > 0 && (
          <div className="price-row">
            <span>Delivery fee</span>
            <span>${dlv.extra.toFixed(2)}</span>
          </div>
        )}
        <div className="price-row price-total">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      {/* Add to cart */}
      <button
        className={`add-btn ${added ? 'added' : ''}`}
        onClick={handleAdd}
      >
        {added
          ? <><span className="btn-icon">✓</span> Added to Cart!</>
          : <><span className="btn-icon">🛒</span> Add to Cart · ${total.toFixed(2)}</>
        }
      </button>

      {/* Trust badges */}
      <div className="trust-badges">
        <span>🌿 Fresh Daily</span>
        <span>⚡ Fast Prep</span>
        <span>⭐ 4.9 Rated</span>
      </div>
    </aside>
  )
}
