import { projects } from '../data/projects.js'
import { tools } from '../data/skills.js'
import './Numbers.css'

const items = [
  { value: String(projects.length).padStart(2, '0'), label: 'Projects built' },
  { value: String(tools.length).padStart(2, '0'), label: 'Tools I use' },
  { value: '2023', label: 'Started coding' },
]

function Numbers() {
  return (
    <section className="numbers container">
      <ul className="numbers__grid">
        {items.map((it) => (
          <li key={it.label}>
            <p className="numbers__value display">{it.value}</p>
            <p className="mono">{it.label}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Numbers