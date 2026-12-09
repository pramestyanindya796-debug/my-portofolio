import { Routes, Route } from 'react-router-dom'
import Layout from './layouts/Layout.jsx'
import Beranda from './pages/Beranda.jsx'
import Karya from './pages/Karya.jsx'
import KaryaDetail from './pages/KaryaDetail.jsx'
import Tentang from './pages/Tentang.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Beranda />} />
        <Route path="/karya" element={<Karya />} />
        <Route path="/karya/:slug" element={<KaryaDetail />} />
        <Route path="/tentang" element={<Tentang />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
