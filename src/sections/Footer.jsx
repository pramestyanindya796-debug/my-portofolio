import './Footer.css'

const email = 'anindyapramesty3@gmail.com'

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3z" />
  </svg>
)

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
  </svg>
)

const socials = [
  { label: 'GitHub', icon: <GithubIcon />, url: 'https://github.com/pramestyanindya796-debug' },
  { label: 'Instagram', icon: <InstagramIcon />, url: 'https://www.instagram.com/anindytrys/' },
]

function Footer() {
  const year = new Date().getFullYear()
  const activeSocials = socials.filter((s) => s.url !== '')

  return (
    <footer>
      <div className="footer container">
        <div className="footer__brand">
          <span className="footer__logo serif">AP</span>
          <p className="caps">
            Membangun website yang
            <br />
            rapi dan mudah digunakan.
          </p>
        </div>

        <address className="footer__contact">
          <a href={`mailto:${email}`}>{email}</a>
          <span>Klaten, Indonesia</span>
        </address>

        <div className="footer__socials">
          {activeSocials.map((s) => (
            <a key={s.label} href={s.url} aria-label={s.label} target="_blank" rel="noreferrer">
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="footer__bar">
        <p className="container caps">© {year} Anindya Tryas Ayu Pramesty</p>
      </div>
    </footer>
  )
}

export default Footer