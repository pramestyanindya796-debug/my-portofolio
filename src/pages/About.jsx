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
          'I am an Information Systems, Networking, and Applications student at SMKN 2 Klaten, currently completing an internship at CV Futake Indonesia.',
          'I have an interest in web development and information technology. Through academic projects and professional internship experience, I continue to develop my technical skills, explore new technologies, and gain practical knowledge.',
          'I am passionate about learning, building useful digital solutions, and improving my abilities to prepare for a future career in the technology industry.',
        ]}
      />

      <section className="about container">
        <div className="about__block">
          <p className="mono">Tools</p>
          <ul className="about__tools">
                        {tools.map((t) => (
              <li key={t.name}>
                {t.logo ? (
                  <img className="about__logo" src={t.logo} alt="" />
                ) : (
                  <span className="mono about__mark">{t.mark}</span>
                )}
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