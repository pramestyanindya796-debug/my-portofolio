import SectionHead from '../components/SectionHead.jsx'
import './Contact.css'

const rows = [
  { label: 'Email', value: 'anindyapramesty3@gmail.com', href: 'mailto:anindyapramesty3@gmail.com' },
  { label: 'Address', value: 'Klaten, Central Java, Indonesia' },
  { label: 'Instagram', value: '@username', href: 'https://instagram.com/username' },
]

function Contact() {
  return (
    <>
      <SectionHead
        no="03"
        label="Contact"
        title="Contact"
        lines={['Feel free to reach out, or just a friendly hello.']}
      />

      <section className="contact container">
        <ul className="contact__list">
          {rows.map((r) => (
            <li key={r.label}>
              <span className="mono">{r.label}</span>
              {r.href ? (
                <a href={r.href} target="_blank" rel="noreferrer">{r.value}</a>
              ) : (
                <span>{r.value}</span>
              )}
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

export default Contact