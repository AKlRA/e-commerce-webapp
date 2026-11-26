import { BrowserRouter, MemoryRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { StoreProvider } from './context/StoreContext'
import Checkout from './pages/Checkout'
import GiftBox from './pages/GiftBox'
import Home from './pages/Home'
import { About, OrderConfirmed, Wishlist } from './pages/Misc'
import NotFound from './pages/NotFound'
import Product from './pages/Product'
import { RitualDetail, Rituals } from './pages/Rituals'
import Shop from './pages/Shop'

// The hosted preview (npm run build:artifact) can't use real URLs, so it keeps routes in memory.
const Router = import.meta.env.VITE_MEMORY_ROUTER ? MemoryRouter : BrowserRouter

export default function App() {
  return (
    <StoreProvider>
      <Router>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="shop" element={<Shop />} />
            <Route path="product/:slug" element={<Product />} />
            <Route path="rituals" element={<Rituals />} />
            <Route path="rituals/:slug" element={<RitualDetail />} />
            <Route path="gift-box" element={<GiftBox />} />
            <Route path="about" element={<About />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="order-confirmed" element={<OrderConfirmed />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>
    </StoreProvider>
  )
}
