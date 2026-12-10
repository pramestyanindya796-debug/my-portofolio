import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects.js'
import NotFound from './NotFound.jsx'
import './WorkDetail.css'
import Arrow from '../components/Arrow.jsx'

// Blok studi kasus. Kalau isinya kosong, blok ini tidak ditampilkan.
function Blok({ judul, isi }) {
  if (!isi) return null
  return (
    <section className="detail__blok">
      <p className="mono">{judul}</p>
      <p className="detail__teks">{isi}</p>
    </section>
  )
}

function WorkDetail() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)

  if (index === -1) return <NotFound />

  const project = projects[index]
  const berikutnya = projects[(index + 1) % projects.length]

  return (
    <article className="detail container">
      <hr className="rule" />

      <Link to="/work" className="mono detail__kembali">
        <Arrow dir="left" /> All work
      </Link>

      <p className="mono detail__meta">
        {project.category}
        {project.year && <span> / {project.year}</span>}
      </p>

      <h1 className="display detail__judul">{project.title}</h1>
      <p className="detail__ringkas">{project.summary}</p>

      <div className="detail__aksi">
        <a href={project.liveUrl} className="detail__btn mono" target="_blank" rel="noreferrer">
          Open website <Arrow />
        </a>
        {project.repoUrl && (
          <a href={project.repoUrl} className="detail__btn detail__btn--garis mono" target="_blank" rel="noreferrer">
            View code <Arrow />
          </a>
        )}
      </div>

      {project.image && (
        <figure className="detail__gambar">
          <img src={project.image} alt={project.title} />
        </figure>
      )}

      <div className="detail__isi">
        <div className="detail__utama">
          <Blok judul="Overview" isi={project.description} />
          <Blok judul="Background" isi={project.problem} />
          <Blok judul="My role" isi={project.role} />
          <Blok judul="Technical decisions" isi={project.decision} />
          <Blok judul="Result" isi={project.result} />
        </div>

        <aside className="detail__samping">
          <p className="mono">Tech</p>
          <ul className="detail__tech">
            {project.tech.map((t) => (
              <li key={t} className="mono">{t}</li>
            ))}
          </ul>
        </aside>
      </div>

      {berikutnya.slug !== project.slug && (
        <Link to={`/work/${berikutnya.slug}`} className="detail__berikutnya">
          <span className="mono">Next project</span>
          <span className="display detail__berikutnya-judul">{berikutnya.title}</span>
          <Arrow />
        </Link>
      )}
    </article>
  )
}

export default WorkDetail