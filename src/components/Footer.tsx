import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">🔥 BLAZE<em>BURGER</em></span>
          <p>Flame-kissed perfection since 2018.<br/>Open daily 11am – 11pm.</p>
        </div>
        <div className="footer-links">
          {[['Menu','About','Careers'],['Instagram','TikTok','Contact']].map((col,i) => (
            <ul key={i}>
              {col.map(l => <li key={l}><a href="#">{l}</a></li>)}
            </ul>
          ))}
        </div>
      </div>
      <div className="footer-bar">
        <span>© 2025 Blaze Burger. All rights reserved.</span>
        <span>Made with 🔥 and real ingredients.</span>
      </div>
    </footer>
  )
}
