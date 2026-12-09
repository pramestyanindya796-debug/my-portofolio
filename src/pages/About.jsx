import { tools } from '../data/skills.js'
import SectionHead from '../components/SectionHead.jsx'
import './About.css'

const timeline = [
  { year: '2023', text: 'Started learning HTML and CSS at SMKN 2 Klaten.' },
  { year: '2025', text: 'Built an IoT dashboard and a village tourism profile site.' },
  { year: '2026', text: 'Interning at CV Futake Indonesia.' },
]

function About() {
  return (
    <>
      <SectionHead
        no="01"
        label="About"
        title="About"
        lines={[
          'Student at SMKN 2 Klaten, majoring in information systems, networking and applications.',
          'I like building websites that are simple and clear.',
        ]}
      />

      <section className="about container">
        <div className="about__block">
          <p className="mono">Tools</p>
          <ul className="about__tools">
            {tools.map((t) => (
              <li key={t.name}>
                <span className="mono">{t.mark}</span>
                <span className="about__tool-name">{t.name}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="about__block">
          <p className="mono">Timeline</p>
          <ul className="about__timeline">
            {timeline.map((t) => (
              <li key={t.year}>
                <span className="display about__year">{t.year}</span>
                <p>{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export default About