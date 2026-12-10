import { Link } from 'react-router-dom'
import SectionHead from '../components/SectionHead.jsx'
import Arrow from '../components/Arrow.jsx'

function NotFound() {
  return (
    <>
      <SectionHead
        no="404"
        label="Not found"
        title="Not found"
        lines={['This page does not exist.']}
      />
      <div className="container" style={{ paddingBottom: '96px' }}>
        <Link to="/" className="mono">
          <Arrow dir="left" /> Back to home
        </Link>
      </div>
    </>
  )
}

export default NotFound