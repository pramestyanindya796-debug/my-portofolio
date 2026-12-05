import { useState, useEffect } from 'react'
import { projects } from '../data/projects.js'
import './Projects.css'

const SLOTS = 3

function DashboardMock() {
  return (
    <div className="project-card__mock" aria-hidden="true">
      <div>
        Suhu<span style={{ width: '70%' }}></span>
      </div>
      <div>
        Lembap<span className="is-bronze" style={{ width: '50%' }}></span>
      </div>
      <div>
        Relay<i></i>
      </div>
      <svg viewBox="0 0 300 44" preserveAspectRatio="none">
        <polyline
          points="0,34 50,28 100,30 150,16 200,22 250,10 300,6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    </div>
  )
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" onClick={onClose}>
      <div className="project-modal__box" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="project-modal__close" onClick={onClose} aria-label="Tutup">
          ×
        </button>

        <p className="project-modal__category caps">{project.category}</p>
        <h3 id="project-modal-title" className="project-modal__title serif">
          {project.title}
        </h3>

        <p className="project-modal__desc">
          {project.description || 'Deskripsi project belum ditambahkan.'}
        </p>

        {project.tech && project.tech.length > 0 && (
          <ul className="project-modal__tags">
            {project.tech.map((t) => (
              <li key={t} className="caps">{t}</li>
            ))}
          </ul>
        )}

        <a
          className="project-modal__cta caps"
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
        >
          Lihat Project <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  )
}

function Projects() {
  const [activeProject, setActiveProject] = useState(null)

  const featured = projects.filter((p) => p.featured).slice(0, SLOTS)
  const emptySlots = SLOTS - featured.length

  return (
    <section id="karya" className="projects container">
      <div className="projects__head">
        <div>
          <p className="projects__eyebrow caps">Pilihan</p>
          <h2 className="projects__title serif">Karya</h2>
        </div>
        <a href="#karya" className="projects__all caps">
          Lihat semua karya →
        </a>
      </div>

      <div className="projects__grid">
        {featured.map((project, index) => (
          <article
            key={project.slug}
            className={index === 0 ? 'project-card project-card--dark' : 'project-card'}
            role="button"
            tabIndex={0}
            aria-label={`Lihat detail ${project.title}`}
            onClick={() => setActiveProject(project)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setActiveProject(project)
              }
            }}
          >
            <div className="project-card__text">
              <h3 className="project-card__title serif">{project.title}</h3>
              <p className="project-card__category caps">{project.category}</p>
            </div>

            <a
              className="project-card__arrow"
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Buka ${project.title}`}
              onClick={(e) => e.stopPropagation()}
            >
              ↗
            </a>

            {project.slug === 'iot-dashboard' && <DashboardMock />}
          </article>
        ))}

        {Array.from({ length: emptySlots }, (_, i) => (
          <div key={i} className="project-card">
            <div className="project-card__text">
              <p className="project-card__title serif">Proyek Berikutnya</p>
              <p className="project-card__category caps">Segera ditambahkan</p>
            </div>
            <span className="project-card__arrow">+</span>
          </div>
        ))}
      </div>

      {activeProject && (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </section>
  )
}

export default Projects