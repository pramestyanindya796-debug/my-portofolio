import { useState } from 'react'
import './Navbar.css'

const links = [
  { href: '#karya', label: 'Karya' },
  { href: '#tentang', label: 'Tentang' },
  { href: '#keahlian', label: 'Keahlian' },
  { href: '#proses', label: 'Proses' },
  { href: '#kontak', label: 'Kontak' },
]

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar container">
      <a href="#top" className="navbar__logo serif">
        AP
      </a>

      <nav
        id="menu-utama"
        className={open ? 'navbar__menu caps is-open' : 'navbar__menu caps'}
        aria-label="Menu utama"
      >
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </nav>

      <div className="navbar__deco" aria-hidden="true">
        <span className="navbar__line"></span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" />
        </svg>
      </div>

      <button
        type="button"
        className="navbar__toggle"
        aria-label={open ? 'Tutup menu' : 'Buka menu'}
        aria-expanded={open}
        aria-controls="menu-utama"
        onClick={() => setOpen(!open)}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
    </header>
  )
}

export default Navbar