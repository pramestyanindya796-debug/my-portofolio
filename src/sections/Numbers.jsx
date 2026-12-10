import { Link } from 'react-router-dom'
import { projects } from '../data/projects.js'
import { tools } from '../data/skills.js'
import './Numbers.css'

const items = [
  { value: String(projects.length).padStart(2, '0'), label: 'Projects built', to: '/work' },
  { value: String(tools.length).padStart(2, '0'), label: 'Tools I use', to: '/about' },
  { value: '2023', label: 'Started coding', to: '/about' },
]

function Numbers() {
  return (
    <section className="numbers container">
      <ul className="numbers__grid">
        {items.map((it) => (
          <li key={it.label}>
            <Link to={it.to} className="numbers__link">
              <p className="numbers__value display">{it.value}</p>
              <p className="mono">{it.label}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Numbers