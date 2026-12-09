import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects.js'
import NotFound from './NotFound.jsx'
import './KaryaDetail.css'

// Blok studi kasus. Kalau isinya kosong, blok ini tidak ditampilkan.
function Blok({ judul, isi }) {
  if (!isi) return null
  return (
    <section className="studi__blok">
      <p className="studi__label caps">{judul}</p>
      <p className="studi__teks">{isi}</p>
    </section>
  )
}

function KaryaDetail() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)

  if (index === -1) return <NotFound />

  const project = projects[index]
  const berikutnya = projects[(index + 1) % projects.length]

  return (
    <article className="studi">
      <div className="container">
        <Link to="/karya" className="studi__kembali caps">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M21 12H3M9 6l-6 6 6 6" />
          </svg>
          Semua karya
        </Link>

        <p className="studi__meta caps">
          {project.category}
          {project.year && <span> · {project.year}</span>}
        </p>
        <h1 className="studi__judul serif">{project.title}</h1>
        <p className="studi__ringkas">{project.summary}</p>

        <div className="studi__aksi">
          <a href={project.liveUrl} className="btn btn--solid" target="_blank" rel="noreferrer">
            Buka Website
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </a>
          {project.repoUrl && (
            <a href={project.repoUrl} className="btn btn--outline" target="_blank" rel="noreferrer">
              Lihat Kode
            </a>
          )}
        </div>
      </div>

      {project.image && (
        <div className="container">
          <figure className="studi__gambar">
            <img src={project.image} alt={`Tampilan ${project.title}`} />
          </figure>
        </div>
      )}

      <div className="container studi__isi">
        <div className="studi__utama">
          <Blok judul="Tentang Project" isi={project.description} />
          <Blok judul="Latar Belakang" isi={project.problem} />
          <Blok judul="Peran Saya" isi={project.role} />
          <Blok judul="Keputusan Teknis" isi={project.decision} />
          <Blok judul="Hasil" isi={project.result} />
        </div>

        <aside className="studi__samping">
          {project.tech?.length > 0 && (
            <>
              <p className="studi__samping-label caps">Teknologi</p>
              <ul className="studi__tech">
                {project.tech.map((t) => (
                  <li key={t} className="caps">{t}</li>
                ))}
              </ul>
            </>
          )}
        </aside>
      </div>

      {berikutnya.slug !== project.slug && (
        <div className="container">
          <Link to={`/karya/${berikutnya.slug}`} className="studi__berikutnya">
            <span className="caps">Karya berikutnya</span>
            <span className="serif">{berikutnya.title}</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M3 12h18M15 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      )}
    </article>
  )
}

export default KaryaDetail
