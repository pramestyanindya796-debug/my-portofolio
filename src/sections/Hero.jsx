import './Hero.css'
import photo from '../assets/foto-profil.webp'

function Hero() {
  return (
    <section id="top" className="hero container">
      <div className="hero__text">
        <p className="hero__hello caps">Halo, saya</p>
        <h1 className="hero__name serif">
          <span>Anindya</span>
          <span>Pramesty</span>
        </h1>
        <p className="hero__role caps">Web Developer</p>
        <p className="hero__bio">
          Siswi SMKN 2 Klaten jurusan Sistem Informatika, Jaringan, dan Aplikasi. Saya suka
          membangun website.
        </p>
        <div className="hero__actions">
          <a href="#karya" className="btn btn--solid">
            Lihat Karya
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M3 12h18M15 6l6 6-6 6" />
            </svg>
          </a>
          <a
            href="https://github.com/pramestyanindya796-debug"
            className="btn btn--outline"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>

      <div className="hero__visual">
        <div className="hero__arch-wrap">
          <span className="hero__arch-outline" aria-hidden="true"></span>
          <img
            className="hero__arch"
            src={photo}
            alt="Foto Anindya Tryas Ayu Pramesty"
            width="360"
            height="470"
          />
          <p className="hero__badge caps">
            PKL di
            <br />
            CV Futake
            <br />
            Indonesia
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero