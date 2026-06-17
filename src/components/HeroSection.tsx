import OrderPanel from './OrderPanel'
import BurgerShowcase from './BurgerShowcase'
import './HeroSection.css'

export default function HeroSection() {
  return (
    <section className="hero" aria-label="Hero – order your burger">
      <div className="hero-inner">

        {/* Left: Order panel */}
        <OrderPanel />

        {/* Center: Burger showcase */}
        <div className="hero-center">
          <div className="hero-badge">
            <span className="badge-dot" />
            Now Open · Kitchen Live
          </div>
          <h1 className="hero-headline">
            <span className="hl-small">The</span><br/>
            <span className="hl-big">ULTIMATE</span><br/>
            <span className="hl-italic">Burger</span>
          </h1>
          <BurgerShowcase />
          <p className="hero-tagline">
            Flame-kissed. Stack-crafted. Legendary.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-n">12+</span>
              <span className="stat-l">Recipes</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-n">4.9★</span>
              <span className="stat-l">Rating</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-n">2min</span>
              <span className="stat-l">Avg prep</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
