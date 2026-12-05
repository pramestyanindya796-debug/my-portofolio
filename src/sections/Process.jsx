import { process } from '../data/skills.js'
import './Process.css'

const icons = {
  search: (
    <>
      <circle cx="11" cy="11" r="6" />
      <path d="M20 20l-4.5-4.5" />
    </>
  ),
  layout: (
    <>
      <rect x="4" y="4" width="16" height="16" />
      <path d="M4 10h16M10 10v10" />
    </>
  ),
  pen: <path d="M4 20l4-1 11-11-3-3L5 16z" />,
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />,
  rocket: <path d="M5 19l5-5M14 4c3 0 6 3 6 6l-6 6-6-6z" />,
}

function Process() {
  return (
    <section id="proses" className="process container">
      <h2 className="process__title serif">
        <span aria-hidden="true"></span>
        Cara Saya Bekerja
        <span aria-hidden="true"></span>
      </h2>

      <ol className="process__steps">
        {process.map((step, index) => (
          <li key={step.title}>
            <p className="process__num caps">{String(index + 1).padStart(2, '0')}</p>
            <span className="process__icon">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {icons[step.icon]}
              </svg>
            </span>
            <h3 className="process__step caps">{step.title}</h3>
            <p className="process__text">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Process