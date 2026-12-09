import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import MenuDrawer from './components/MenuDrawer'
import CartDrawer from './components/CartDrawer'
import SearchOverlay from './components/SearchOverlay'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductPage from './pages/ProductPage'
import Archive from './pages/Archive'
import Checkout from './pages/Checkout'
import Info from './pages/Info'

export default function App() {
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    setMenu(false)
    setSearch(false)
  }, [pathname])

  return (
    <>
      <Header onMenu={() => setMenu(true)} onSearch={() => setSearch(true)} overHero={pathname === '/'} />
      <MenuDrawer open={menu} onClose={() => setMenu(false)} />
      <SearchOverlay open={search} onClose={() => setSearch(false)} />
      <CartDrawer />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tienda" element={<Shop />} />
          <Route path="/tienda/:cat" element={<Shop />} />
          <Route path="/producto/:slug" element={<ProductPage />} />
          <Route path="/archivo" element={<Archive />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/info/:page" element={<Info />} />
          <Route path="*" element={<Info />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
