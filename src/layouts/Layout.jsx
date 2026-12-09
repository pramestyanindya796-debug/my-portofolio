import { Outlet } from 'react-router-dom'
import Footer from '../sections/Footer.jsx'
import ScrollToTop from '../components/ScrollToTop.jsx'
import Menu from '../sections/Menu.jsx'
import SocialRail from '../components/SocialRail.jsx'

// Rangka yang dipakai semua halaman. Isi tiap halaman masuk lewat Outlet.
function Layout() {
  return (
    <>
      <ScrollToTop />
      <Menu/>
      <SocialRail/>
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout
