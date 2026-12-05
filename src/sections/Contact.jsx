import './Contact.css'

const email = 'anindyapramesty3@gmail.com'

function Contact() {
  return (
    <section id="kontak" className="contact">
      <div className="contact__inner container">
        <figure className="contact__quote">
          <span className="contact__mark serif" aria-hidden="true">
            &#8220;
          </span>
          <div>
            <blockquote className="serif">
              Saat ini saya sedang menjalani PKL di CV Futake Indonesia sambil terus mendalami
              web development.
            </blockquote>
            <figcaption className="caps">Anindya, SMKN 2 Klaten</figcaption>
          </div>
        </figure>

        <div className="contact__cta">
          <span className="contact__icon" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
              <rect x="3" y="5" width="18" height="14" />
              <path d="M3 6l9 7 9-7" />
            </svg>
          </span>
          <div>
            <h2 className="serif">Mari Terhubung</h2>
            <p>Ingin berdiskusi atau berkolaborasi? Saya senang mendengarnya.</p>
            <a href={`mailto:${email}`} className="btn btn--light">
              Kirim Email
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M3 12h18M15 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact