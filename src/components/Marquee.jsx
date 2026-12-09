import './Marquee.css'

function Marquee({ items, reverse = false }) {
  const isi = [...items, ...items]
  return (
    <div className="marquee">
      <div className={reverse ? 'marquee__track is-reverse' : 'marquee__track'}>
        {isi.map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </div>
  )
}

export default Marquee