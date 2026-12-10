import './Arrow.css'

// Panah SVG, ikut warna dan ukuran huruf di sekitarnya.
function Arrow({ dir = 'right' }) {
  return (
    <svg
      className={dir === 'left' ? 'arrow arrow--kiri' : 'arrow'}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4 12h15" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  )
}

export default Arrow
