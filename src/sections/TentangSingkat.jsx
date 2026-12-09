import { Link } from 'react-router-dom'
import { tools } from '../data/skills.js'
import SectionLabel from '../components/SectionLabel.jsx'
import './About.css'
import './TentangSingkat.css'
import { FaHtml5, FaCss3Alt, FaJs, FaPhp, FaDatabase, FaNetworkWired } from 'react-icons/fa'

const toolIcons = {
  html: <FaHtml5 />,
  css: <FaCss3Alt />,
  javascript: <FaJs />,
  php: <FaPhp />,
  mysql: <FaDatabase />,
  networking: <FaNetworkWired />,
}

function TentangSingkat() {
  return (
    <section className="tentang-singkat container">
      <div className="tentang-singkat__tools">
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

      <div className="tentang-singkat__teks">
        <SectionLabel>Tentang Saya</SectionLabel>
        <p>
          Saya Anindya Tryas Ayu Pramesty, siswi SMKN 2 Klaten jurusan Sistem Informatika,
          Jaringan, dan Aplikasi. Ketertarikan saya ada di web development, dari merancang
          tampilan sampai mengelola database.
        </p>
        <Link to="/tentang" className="btn btn--outline">
          Selengkapnya
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M3 12h18M15 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
    </section>
  )
}

export default TentangSingkat
