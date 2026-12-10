import { Link } from 'react-router-dom'
import Arrow from './Arrow.jsx'
import { useReveal } from '../hooks/useReveal.js'
import './SectionHead.css'

function SectionHead({ no, label, title, lines = [], to }) {
  const [ref, show] = useReveal()

  return (
    <section ref={ref} className={`head container reveal${show ? ' is-in' : ''}`}>
      <hr className="rule" />
      <p className="mono head__label">{no} / {label}</p>

      <div className="head__row">
        <h2 className="display head__title">{title}</h2>

        <div className="head__text">
          {lines.map((l) => (
            <p key={l}>{l}</p>
          ))}

          {to && (
            <Link to={to} className="head__arrow" aria-label={`Go to ${label}`}>
              <Arrow />
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}

export default SectionHead