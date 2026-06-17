const SOCIALS = ['Instagram', 'Facebook', 'Twitter']

export default function Footer() {
  return (
    <footer id="locations" className="relative z-10 px-4 pb-8 pt-12">
      <div id="contact" className="max-w-7xl mx-auto glass-card rounded-3xl px-6 md:px-10 py-10 fade-up">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <a href="#home" className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🔥</span>
              <span className="font-display text-xl text-flame-500">SMOKE &amp; CHAR</span>
            </a>
            <p className="text-sm text-neutral-400 max-w-xs">
              Flame-grilled burgers, stacked fresh, served with a side of
              cinematic kitchen vibes. Open daily from 11am to midnight.
            </p>
          </div>

          <div>
            <h3 className="font-heading uppercase tracking-wider text-sm text-flame-400 mb-3">Visit Us</h3>
            <p className="text-sm text-neutral-400">221B Grill Street</p>
            <p className="text-sm text-neutral-400">Downtown Food District</p>
            <p className="text-sm text-neutral-400 mt-2">+1 (555) 234-9981</p>
            <p className="text-sm text-neutral-400">hello@smokeandchar.com</p>
          </div>

          <div>
            <h3 className="font-heading uppercase tracking-wider text-sm text-flame-400 mb-3">Follow Us</h3>
            <div className="flex flex-col gap-2">
              {SOCIALS.map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-sm text-neutral-400 hover:text-flame-500 transition-colors w-fit"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="h-px bg-white/10 my-8" />

        <p className="text-center text-xs text-neutral-500">
          © {new Date().getFullYear()} Smoke &amp; Char. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
