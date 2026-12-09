import { Link } from 'react-router-dom'
import { projects } from '../data/projects.js'
import PageHeader from '../components/PageHeader.jsx'
import './Karya.css'

function Karya() {
  return (
    <>
      <PageHeader
        eyebrow="Portofolio"
        title="Karya"
        lead="Website yang saya buat sendiri selama belajar web development."
      />

      <section className="karya-list container">
        {projects.map((project) => (
          <article key={project.slug} className="karya-item">
            <Link to={`/karya/${project.slug}`} className="karya-item__link">
              <div className="karya-item__media">
                {project.image ? (
                  <img src={project.image} alt="" />
                ) : (
                  <span className="karya-item__initial serif" aria-hidden="true">
                    {project.title.charAt(0)}
                  </span>
                )}
              </div>

              <div className="karya-item__body">
                <p className="karya-item__meta caps">
                  {project.category}
                  {project.year && <span> · {project.year}</span>}
                </p>
                <h2 className="karya-item__title serif">{project.title}</h2>
                <p className="karya-item__summary">{project.summary}</p>

                {project.tech?.length > 0 && (
                  <ul className="karya-item__tech">
                    {project.tech.map((t) => (
                      <li key={t} className="caps">{t}</li>
                    ))}
                  </ul>
                )}

                <span className="karya-item__more caps">
                  Lihat detail
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M3 12h18M15 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
            </Link>
          </article>
        ))}
      </section>
    </>
  )
}

export default Karya
