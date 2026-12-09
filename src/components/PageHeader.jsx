import './PageHeader.css'

// Pembuka halaman: eyebrow kecil, judul besar, satu kalimat di bawahnya.
function PageHeader({ eyebrow, title, lead, children }) {
  return (
    <header className="page-header container">
      {eyebrow && <p className="page-header__eyebrow caps">{eyebrow}</p>}
      <h1 className="page-header__title serif">{title}</h1>
      {lead && <p className="page-header__lead">{lead}</p>}
      {children}
    </header>
  )
}

export default PageHeader
