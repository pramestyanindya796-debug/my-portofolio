import { useReveal } from '../hooks/useReveal.js'
import './Focus.css'

const items = [
  { no: '01', title: 'Clean layout', text: 'A clean and organized website design with intuitive navigation, making it easy for visitors to find the information they need.' },
  { no: '02', title: 'Responsive', text: 'A flexible website design that adapts to phones, tablets, and desktops, ensuring a smooth and consistent user experience across all devices..' },
  { no: '03', title: 'Simple code', text: 'Clean, readable, and well-organized code that makes future updates and website maintenance easier.' },
  { no: '04', title: 'Easy to use', text: 'Simple navigation, clear labels, and straightforward paths help visitors find what they need without confusion.' },
]

function Focus() {
  const [ref, show] = useReveal()

  return (
    <section ref={ref} className={`focus container reveal${show ? ' is-in' : ''}`}>
      <hr className="rule" />
      <p className="mono focus__label">Focus</p>

      <ul className="focus__grid">
        {items.map((it) => (
          <li key={it.no} className="focus__item">
            <span className="mono">{it.no}</span>
            <h3 className="focus__title">{it.title}</h3>
            <p className="focus__text">{it.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Focus