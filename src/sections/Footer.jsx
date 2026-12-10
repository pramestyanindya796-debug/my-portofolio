import './Footer.css'
import Arrow from '../components/Arrow.jsx'

const email = 'anindyapramesty3@gmail.com'

const links = [
  { label: 'GitHub', url: 'https://github.com/anindyapramesty' },
  { label: 'Instagram', url: 'https://www.instagram.com/anindytrys/' },
]

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__top container">
        <div>
          <p className="footer__logo">ANINDYA.</p>
          <p className="footer__tagline">
            Building clean websites
            <br />
            that are easy to use.
          </p>
        </div>

        <address className="footer__contact">
          <p className="mono">Contact</p>
          <a href={`mailto:${email}`}>{email}</a>
          <span>Klaten, Central Java</span>
        </address>

        <div className="footer__links">
          <p className="mono">Elsewhere</p>
          {links.map((l) => (
            <a key={l.label} href={l.url} target="_blank" rel="noreferrer">
              {l.label} 
            </a>
          ))}
        </div>
      </div>

      <div className="footer__bar">
        <p className="container mono">© {year} Anindya Tryas Ayu Pramesty</p>
      </div>
    </footer>
  )
}

export default Footer