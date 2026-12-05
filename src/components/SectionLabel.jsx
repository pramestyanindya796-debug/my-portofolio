import './SectionLabel.css'

function SectionLabel({ children, line = false }) {
  return (
    <h2 className="section-label caps">
      {children}
      {line ? (
        <span className="section-label__line" aria-hidden="true"></span>
      ) : (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" />
        </svg>
      )}
    </h2>
  )
}

export default SectionLabel