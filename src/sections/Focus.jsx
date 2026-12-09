import './Focus.css'

const items = [
  { no: '01', title: 'Clean layout', text: 'Clear structure so visitors find what they need.' },
  { no: '02', title: 'Responsive', text: 'Works on phones, tablets and desktops.' },
  { no: '03', title: 'Simple code', text: 'Readable, and easy to change later.' },
  { no: '04', title: 'Easy to use', text: 'Short paths, plain labels, no guessing.' },
]

function Focus() {
  return (
    <section className="focus container">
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