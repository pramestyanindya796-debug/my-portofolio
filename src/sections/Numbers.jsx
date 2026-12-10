import { useEffect, useState } from 'react'
import { projects } from '../data/projects.js'
import { tools } from '../data/skills.js'
import { useReveal } from '../hooks/useReveal.js'
import './Numbers.css'

const items = [
  { end: projects.length, pad: 2, label: 'Projects built' },
  { end: tools.length, pad: 2, label: 'Tools I use' },
  { end: 2023, pad: 0, label: 'Started coding' },
]

// Angka naik dari nol sampai tujuannya, sekali saja.
function Counter({ end, pad, run }) {
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!run) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(end)
      return
    }

    const lama = 1200
    const mulai = performance.now()
    let id

    const jalan = (now) => {
      const t = Math.min((now - mulai) / lama, 1)
      const halus = 1 - Math.pow(1 - t, 3)
      setN(Math.round(end * halus))
      if (t < 1) id = requestAnimationFrame(jalan)
    }

    id = requestAnimationFrame(jalan)
    return () => cancelAnimationFrame(id)
  }, [run, end])

  return <>{pad ? String(n).padStart(pad, '0') : n}</>
}

function Numbers() {
  const [ref, show] = useReveal()

  return (
    <section ref={ref} className={`numbers container reveal${show ? ' is-in' : ''}`}>
      <ul className="numbers__grid">
        {items.map((it) => (
          <li key={it.label}>
            <p className="numbers__value display">
              <Counter end={it.end} pad={it.pad} run={show} />
            </p>
            <p className="mono">{it.label}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Numbers
