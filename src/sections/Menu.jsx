import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import './Menu.css'

const links = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function Menu() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <header className="bar container">
        <Link to="/" className="bar__logo">ANINDYA.</Link>
        <button
          type="button"
          className="bar__toggle"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <span></span><span></span><span></span>
        </button>
      </header>

      {open && (
        <div className="menu">
          <div className="bar container">
            <span className="bar__logo">ANINDYA.</span>
            <button type="button" className="bar__toggle is-close" aria-label="Close menu" onClick={() => setOpen(false)}>
              <span></span><span></span>
            </button>
          </div>

          <nav className="menu__list container">
            {links.map((link, i) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
                className="menu__item"
              >
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                <span className="display">{link.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="menu__foot container mono">
            <span>anindyapramesty3@gmail.com</span>
            <span>Instagram</span>
          </div>
        </div>
      )}
    </>
  )
}

export default Menu