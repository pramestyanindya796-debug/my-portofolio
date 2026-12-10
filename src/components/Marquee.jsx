import { useEffect, useRef, useState } from 'react'
import './Marquee.css'

// Kecepatan tetap untuk semua pita, dalam piksel per detik.
const KECEPATAN = 40

// Berapa kali daftarnya diulang dalam satu grup. Dua grup dirender,
// jadi separuh track harus lebih lebar dari layar paling lebar.
const SALINAN = 6

function Marquee({ items, reverse = false }) {
  const ref = useRef(null)
  const [lama, setLama] = useState(null)

  const grup = Array.from({ length: SALINAN }, () => items).flat()
  const isi = [...grup, ...grup]

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ukur = () => {
      const jarak = el.scrollWidth / 2
      if (jarak > 0) setLama(`${Math.round(jarak / KECEPATAN)}s`)
    }

    ukur()
    const ro = new ResizeObserver(ukur)
    ro.observe(el)
    return () => ro.disconnect()
  }, [items])

  return (
    <div className="marquee">
      <div
        ref={ref}
        className={reverse ? 'marquee__track is-reverse' : 'marquee__track'}
        style={lama ? { animationDuration: lama } : undefined}
      >
        {isi.map((t, i) => (
          <span key={i} aria-hidden={i >= grup.length ? 'true' : undefined}>
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

export default Marquee
