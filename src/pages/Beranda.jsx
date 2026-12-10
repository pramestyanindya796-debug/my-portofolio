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

      <div className="band">
        <Focus />
        <Numbers />
      </div>

      <SectionHead
        no="01"
        label="About"
        title="About"
        lines={[
          'An Information Systems, Networking, and Applications student at SMKN 2 Klaten, currently completing an internship at CV Futake Indonesia.',
          'Passionate about web development and information technology, and continuously improving technical skills through hands-on projects and real-world experience.',
        ]}
        to="/about"
      />

      <div className="band">
        <SectionHead
          no="02"
          label="Work"
          title="Work"
          lines={[
            'Explore two web development projects built using HTML, CSS, JavaScript, and React.',
            'Featuring an interactive IoT dashboard and a village tourism website designed with clean layouts, responsive interfaces, and user-friendly navigation.',
          ]}
          to="/work"
        />

        <WorkThumbs />
      </div>

      <Marquee reverse items={['Open to learn', 'Say hello', 'Klaten, Central Java']} />

      <SectionHead
        no="03"
        label="Contact"
        title="Contact"
        lines={['Get in touch for web development opportunities, project collaborations, or professional inquiries. Feel free to reach out with questions, ideas, or simply to say hello. Id be happy to connect and discuss new opportunities.']}
        to="/contact"
      />
    </>
  )
}

export default Beranda