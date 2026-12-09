import { Link } from 'react-router-dom'
import { projects } from '../data/projects.js'
import './WorkThumbs.css'

function WorkThumbs() {
  return (
    <div className="thumbs container">
      {projects.map((p) => (
        <Link key={p.slug} to={`/work/${p.slug}`} className="thumbs__item">
          {p.image ? (
            <img src={p.image} alt={p.title} />
          ) : (
            <span className="thumbs__fallback mono">{p.title}</span>
          )}
        </Link>
      ))}
    </div>
  )
}

export default WorkThumbs