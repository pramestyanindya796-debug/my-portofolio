import { Link } from 'react-router-dom'
import { projects } from '../data/projects.js'
import SectionHead from '../components/SectionHead.jsx'
import './Work.css'
import Arrow from '../components/Arrow.jsx'

function Work() {
  return (
    <>
      <SectionHead
        no="02"
        label="Work"
        title="Work"
        lines={['Two projects built while learning web development.']}
      />

      <section className="work container">
        {projects.map((project, i) => (
          <article key={project.slug} className="work__item">
            <Link to={`/work/${project.slug}`} className="work__link">
              <div className="work__media">
                {project.image ? (
                  <img src={project.image} alt="" />
                ) : (
                  <span className="mono work__fallback">{project.title}</span>
                )}
              </div>

              <div className="work__body">
                <p className="mono">
                  {String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                </p>
                <h2 className="work__title">{project.title}</h2>
                <p className="work__summary">{project.summary}</p>

                <ul className="work__tech">
                  {project.tech.map((t) => (
                    <li key={t} className="mono">{t}</li>
                  ))}
                </ul>

                <span className="work__more mono">View project <Arrow /></span>
              </div>
            </Link>
          </article>
        ))}
      </section>
    </>
  )
}

export default Work