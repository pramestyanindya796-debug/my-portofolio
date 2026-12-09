import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'

function NotFound() {
  return (
    <>
      <PageHeader
        eyebrow="404"
        title="Halaman Tidak Ditemukan"
        lead="Halaman yang kamu cari tidak ada di sini."
      />
      <div className="container" style={{ paddingBottom: '96px' }}>
        <Link to="/" className="btn btn--solid">
          Kembali ke Beranda
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M3 12h18M15 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
    </>
  )
}

export default NotFound
