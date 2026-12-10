import './Hero.css'
import photo from '../assets/hero.webp'

const tech = ['HTML', 'CSS', 'JavaScript', 'React']

function Hero() {
  return (
    <section className="hero container">
      <div className="hero__top">
        <p className="hero__badge mono">
          <span className="hero__dot" aria-hidden="true"></span>
          Currently interning
        </p>
        <p className="mono">01 /</p>
      </div>

      <p className="mono hero__from">From Klaten, Central Java</p>

        <h1 className="display hero__title">
        <span className="hero__mask"><span>Web</span></span>
        <span className="hero__mask"><span>Developer</span></span>
      </h1>

      <ul className="hero__tags">
        {tech.map((t) => (
          <li key={t} className="mono">{t}</li>
        ))}
      </ul>

      <p className="hero__line">Building clean websites that are easy to use.</p>

      <figure className="hero__photo">
        <img src={photo} alt="Anindya Tryas Ayu Pramesty" />
      </figure>
    </section>
  )
}

export default Hero