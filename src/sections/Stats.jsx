import './Stats.css'

const stats = [
  {
    value: '5',
    label: 'Website dibuat',
    icon: <path d="M12 2l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" />,
  },
  {
    value: '5',
    label: 'Bahasa & tools web',
    icon: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />,
  },
  {
    value: '2023',
    label: 'Mulai belajar web',
    icon: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="1" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </>
    ),
  },
  {
    value: 'Klaten',
    label: 'Jawa Tengah',
    icon: (
      <>
        <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  },
]

function Stats() {
  return (
    <section className="container" aria-label="Sekilas">
      <ul className="stats">
        {stats.map((item) => (
          <li key={item.label} className="stats__item">
            <svg
              className="stats__icon"
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              aria-hidden="true"
            >
              {item.icon}
            </svg>
            <div>
              <p className="stats__value serif">{item.value}</p>
              <p className="stats__label caps">{item.label}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Stats