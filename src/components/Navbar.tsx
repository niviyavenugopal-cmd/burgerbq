import { useState } from 'react'
import './Navbar.css'

const NAV_LINKS = ['Menu','About','Locations','Catering']

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="nav-inner">
        {/* Logo */}
        <a href="/" className="nav-logo">
          <span className="logo-icon">🔥</span>
          <span className="logo-text">BLAZE<em>BURGER</em></span>
        </a>

        {/* Desktop links */}
        <nav className="nav-links" role="navigation">
          {NAV_LINKS.map(l => (
            <a key={l} href="#" className="nav-link">{l}</a>
          ))}
        </nav>

        {/* CTA */}
        <a href="#order" className="nav-cta">Order Now</a>

        {/* Hamburger */}
        <button
          className={`nav-toggle ${open ? 'open' : ''}`}
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`nav-drawer ${open ? 'open' : ''}`}>
        {NAV_LINKS.map(l => (
          <a key={l} href="#" className="drawer-link" onClick={() => setOpen(false)}>{l}</a>
        ))}
        <a href="#order" className="nav-cta drawer-cta" onClick={() => setOpen(false)}>Order Now</a>
      </div>
    </header>
  )
}
