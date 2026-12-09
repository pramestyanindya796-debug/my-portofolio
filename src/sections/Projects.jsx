import { Link } from 'react-router-dom'
import { projects } from '../data/projects.js'
import './Projects.css'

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

function Projects() {
  const featured = projects.filter((p) => p.featured)

  return (
    <section id="karya" className="projects container">
      <div className="projects__head">
        <p className="projects__eyebrow caps">Pilihan</p>
        <h2 className="projects__title serif">Karya</h2>
      </div>

      <div className="projects__grid">
        {featured.map((project) => (
          <Link
            key={project.slug}
            to={`/karya/${project.slug}`}
            className={project.dark ? 'project-card project-card--dark' : 'project-card'}
            aria-label={`Lihat detail ${project.title}`}
          >
            <div className="project-card__text">
              <h3 className="project-card__title serif">{project.title}</h3>
              <p className="project-card__category caps">{project.category}</p>
            </div>

            <span className="project-card__arrow" aria-hidden="true">
              &#8599;
            </span>

            {project.slug === 'iot-dashboard' && <DashboardMock />}

            {project.image && (
              <img className="project-card__photo" src={project.image} alt="" />
            )}
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Projects
