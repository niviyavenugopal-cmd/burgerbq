import { useState } from 'react'

const NAV_LINKS = ['Home', 'Menu', 'About', 'Locations', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="glass-card mx-3 mt-3 rounded-2xl md:mx-6 md:mt-4 px-5 py-3 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 group">
          <span className="text-2xl">🔥</span>
          <span className="font-display text-xl md:text-2xl tracking-wide text-flame-500 group-hover:text-cheese transition-colors">
            SMOKE&nbsp;&amp;&nbsp;CHAR
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8 font-heading text-sm uppercase tracking-wider text-neutral-200">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="relative pb-1 transition-colors hover:text-flame-500 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-flame-500 after:transition-all hover:after:w-full"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#order"
          className="hidden md:inline-flex items-center font-heading text-sm uppercase tracking-wider bg-gradient-to-r from-flame-600 to-flame-700 text-white px-5 py-2.5 rounded-xl shadow-glow hover:shadow-glowLg hover:scale-105 transition-all duration-300"
        >
          Order Now
        </a>

        <button
          aria-label="Toggle navigation menu"
          className="md:hidden text-2xl text-flame-500"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? '✕' : '☰'}
        </button>
      </nav>

      {open && (
        <div className="glass-card mx-3 mt-2 rounded-2xl px-5 py-4 md:hidden fade-up">
          <ul className="flex flex-col gap-4 font-heading text-sm uppercase tracking-wider text-neutral-200">
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>
                  {link}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#order"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center w-full bg-gradient-to-r from-flame-600 to-flame-700 text-white px-5 py-2.5 rounded-xl shadow-glow"
              >
                Order Now
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
