import Hero from '../sections/Hero.jsx'
import Marquee from '../components/Marquee.jsx'
import Focus from '../sections/Focus.jsx'
import Numbers from '../sections/Numbers.jsx'
import SectionHead from '../components/SectionHead.jsx'
import WorkThumbs from '../sections/WorkThumbs.jsx'

function Beranda() {
  return (
    <>
      <Hero />

      <Marquee items={['HTML', 'CSS', 'JavaScript', 'React', 'MySQL', 'PHP']} />

      <Focus />
      <Numbers />

      <SectionHead
        no="01"
        label="About"
        title="About"
        lines={[
          'Student at SMKN 2 Klaten, majoring in information systems, networking and applications.',
          'Currently interning at CV Futake Indonesia.',
        ]}
        to="/about"
      />

      <SectionHead
        no="02"
        label="Work"
        title="Work"
        lines={[
          'Two projects built with HTML, CSS, JavaScript and React.',
          'An IoT dashboard and a village tourism profile site.',
        ]}
        to="/work"
      />

      <WorkThumbs />

      <Marquee reverse items={['Open to learn', 'Say hello', 'Klaten, Central Java']} />

      <SectionHead
        no="03"
        label="Contact"
        title="Contact"
        lines={['Feel free to reach out, or just a friendly hello.']}
        to="/contact"
      />
    </>
  )
}

export default Beranda