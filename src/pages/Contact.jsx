import SectionHead from '../components/SectionHead.jsx'
import './Contact.css'

const rows = [
  { label: 'Github', value: 'pramestyanindya796-debug', href: 'https://github.com/pramestyanindya796-debug' },
  { label: 'Instagram', value: '@anindytrys', href: 'https://www.instagram.com/anindytrys/' },
  { label: 'Email', value: 'anindyapramesty3@gmail.com', href: 'mailto:anindyapramesty3@gmail.com' },
]

function Contact() {
  return (
    <>
      <SectionHead
        no="03"
        label="Contact"
        title="Contact"
        lines={['Have a project idea, collaboration opportunity, or just want to say hello? Feel free to reach out. Id love to hear from you!']}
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