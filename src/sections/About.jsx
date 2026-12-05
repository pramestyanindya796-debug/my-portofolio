import { tools } from '../data/skills.js'
import SectionLabel from '../components/SectionLabel.jsx'
import './About.css'
import { FaHtml5, FaCss3Alt, FaJs, FaPhp, FaDatabase, FaNetworkWired } from 'react-icons/fa'

const toolIcons = {
  html: <FaHtml5 />,
  css: <FaCss3Alt />,
  javascript: <FaJs />,
  php: <FaPhp />,
  mysql: <FaDatabase />,
  networking: <FaNetworkWired />,
}

function About() {
  return (
    <section id="keahlian" className="about container">
      <div className="about__tools">
        <SectionLabel line>Tools &amp; Teknologi</SectionLabel>
        <ul className="tools-grid">
          {tools.map((tool) => (
            <li key={tool.name}>
              <span className="tools-grid__mark" aria-hidden="true">
                {toolIcons[tool.name.toLowerCase()] ?? tool.mark}
              </span>
              <span className="tools-grid__name caps">{tool.name}</span>
            </li>
          ))}
        </ul>
      </div>

      <div id="tentang" className="about__bio">
        <SectionLabel>Tentang Saya</SectionLabel>
        <p>
          Saya Anindya Tryas Ayu Pramesty, siswi SMKN 2 Klaten jurusan Sistem Informatika,
          Jaringan, dan Aplikasi. Ketertarikan saya ada di web development, dari merancang
          tampilan sampai mengelola database. Saya terbiasa bekerja mandiri maupun dalam tim,
          dan aktif di organisasi ITSC.
        </p>
      </div>

      <div className="about__deco" aria-hidden="true">
        <svg width="44" height="44" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" />
        </svg>
      </div>
    </section>
  )
}

export default About