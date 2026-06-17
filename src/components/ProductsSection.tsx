import { useState } from 'react'
import './ProductsSection.css'

interface Product {
  id: string
  name: string
  desc: string
  price: number
  tag?: string
  image: string
  calories: string
}

const PRODUCTS: Product[] = [
  {
    id: 'b1',
    name: 'Inferno Stack',
    desc: 'Double crispy chicken, sriracha mayo, pickled jalapeños & ghost-pepper slaw',
    price: 14.99,
    tag: '🔥 BESTSELLER',
    image: '/assets/images/b1.png',
    calories: '820 kcal',
  },
  {
    id: 'b2',
    name: 'Classic Blaze',
    desc: 'Angus beef patty, aged cheddar, caramelised onions & house burger sauce',
    price: 12.99,
    tag: '⭐ FAN FAVOURITE',
    image: '/assets/images/b2.png',
    calories: '740 kcal',
  },
  {
    id: 'b3',
    name: 'Truffle Royale',
    desc: 'Wagyu beef patty, truffle aioli, crispy shallots & aged gruyère',
    price: 18.99,
    tag: '👑 PREMIUM',
    image: '/assets/images/b3.png',
    calories: '910 kcal',
  },
]

export default function ProductsSection() {
  const [added, setAdded] = useState<string | null>(null)

  function handleAdd(id: string) {
    setAdded(id)
    setTimeout(() => setAdded(null), 1800)
  }

  return (
    <section className="products-section" id="menu" aria-label="Our Burgers">
      <div className="products-inner">
        <div className="products-header">
          <p className="products-eyebrow">Hand-crafted · Flame-grilled</p>
          <h2 className="products-title">Our Signature <span>Burgers</span></h2>
          <p className="products-sub">Every burger is built to order with fresh, locally sourced ingredients.</p>
        </div>

        <div className="products-grid">
          {PRODUCTS.map(p => (
            <article key={p.id} className="product-card">
              <div className="card-img-wrap">
                <img
                  src={p.image}
                  alt={p.name}
                  className="card-img"
                  loading="lazy"
                />
                {p.tag && <span className="card-tag">{p.tag}</span>}
              </div>
              <div className="card-body">
                <div className="card-top">
                  <h3 className="card-name">{p.name}</h3>
                  <span className="card-price">${p.price.toFixed(2)}</span>
                </div>
                <p className="card-desc">{p.desc}</p>
                <div className="card-footer">
                  <span className="card-cal">{p.calories}</span>
                  <button
                    className={`card-btn ${added === p.id ? 'card-btn--added' : ''}`}
                    onClick={() => handleAdd(p.id)}
                    aria-label={`Add ${p.name} to cart`}
                  >
                    {added === p.id ? '✓ Added!' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
