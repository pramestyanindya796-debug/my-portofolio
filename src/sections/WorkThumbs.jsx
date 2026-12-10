import { Link } from 'react-router-dom'
import { projects } from '../data/projects.js'
import { useReveal } from '../hooks/useReveal.js'
import './WorkThumbs.css'
import Arrow from '../components/Arrow.jsx'

function WorkThumbs() {
  const [ref, show] = useReveal()

  return (
    <div ref={ref} className={`thumbs container reveal${show ? ' is-in' : ''}`}>
      {projects.map((p, i) => (
        <Link key={p.slug} to={`/work/${p.slug}`} className="thumbs__item">
          <div className="thumbs__media">
            {p.image ? (
              <img src={p.image} alt={p.title} />
            ) : (
              <span className="thumbs__fallback mono">{p.title}</span>
            )}
          </div>

          <div className="thumbs__body">
            <p className="thumbs__label mono">{p.category}</p>

            <div className="thumbs__head">
              <h3 className="thumbs__title">{p.title}</h3>
              <span className="thumbs__no mono">{String(i + 1).padStart(2, '0')}</span>
            </div>

            <div className="thumbs__foot">
              <p className="thumbs__summary">{p.summary}</p>
              <span className="thumbs__arrow">
                <Arrow />
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default WorkThumbs