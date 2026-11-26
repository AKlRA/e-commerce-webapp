import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { FREE_SHIPPING_OVER, formatINR, getProduct, products } from '../data/products'
import ProductArt from './ProductArt'
import { BagIcon, CloseIcon, HeartIcon, InstagramIcon, LeafMark, MenuIcon, MinusIcon, PlusIcon, SearchIcon } from './Icons'

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  const checkout = pathname.startsWith('/checkout')

  return (
    <>
      {checkout ? <CheckoutHeader /> : <Header />}
      <main>
        <Outlet />
      </main>
      {!checkout && <Footer />}
      <CartDrawer />
      <SearchOverlay />
      <Toast />
    </>
  )
}

function Wordmark() {
  return (
    <Link to="/" className="wordmark" aria-label="Santalum home">
      SANTALUM
    </Link>
  )
}

function Header() {
  const { count, setDrawerOpen, setSearchOpen, wishlist } = useStore()
  const [menu, setMenu] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    setMenu(false)
  }, [pathname])

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Wordmark />
        <nav className={`pill-nav ${menu ? 'open' : ''}`} aria-label="Primary">
          <NavLink to="/shop">Shop</NavLink>
          <NavLink to="/rituals">Rituals</NavLink>
          <NavLink to="/gift-box">Gift Box</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
        <div className="header-actions">
          <button className="icon-pill" onClick={() => setSearchOpen(true)} aria-label="Search">
            <SearchIcon />
          </button>
          <Link to="/wishlist" className="icon-pill hide-sm" aria-label="Wishlist">
            <HeartIcon />
            {wishlist.length > 0 && <span className="dot-count">{wishlist.length}</span>}
          </Link>
          <button className="icon-pill dark" onClick={() => setDrawerOpen(true)} aria-label={`Cart, ${count} items`}>
            <BagIcon />
            {count > 0 && <span className="dot-count">{count}</span>}
          </button>
          <button className="icon-pill show-sm" onClick={() => setMenu((m) => !m)} aria-label="Menu" aria-expanded={menu}>
            {menu ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  )
}

function CheckoutHeader() {
  return (
    <header className="site-header plain">
      <div className="container header-inner">
        <Wordmark />
        <Link to="/shop" className="link-muted">Continue shopping</Link>
      </div>
    </header>
  )
}

function Footer() {
  const [notice, setNotice] = useState(() => {
    try {
      return localStorage.getItem('santalum.notice') !== 'closed'
    } catch {
      return true
    }
  })
  const close = () => {
    setNotice(false)
    try {
      localStorage.setItem('santalum.notice', 'closed')
    } catch {
      /* ignore */
    }
  }
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <LeafMark className="footer-mark" />
        <ul className="footer-links">
          <li><Link to="/shop">Shop</Link></li>
          <li><Link to="/rituals">Rituals</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/about#contact">Contact us</Link></li>
          <li><Link to="/about#policies">Privacy & Terms</Link></li>
        </ul>
        <ul className="footer-links">
          <li><a href="mailto:hello@santalum.shop">hello@santalum.shop</a></li>
          <li>Handcrafted in India</li>
          <li>Legally sourced sandalwood</li>
        </ul>
        <a className="footer-ig" href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
          <InstagramIcon width={22} height={22} />
        </a>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Santalum Woodcraft</span>
        <span>Crafted slowly, shipped carefully.</span>
      </div>
      {notice && (
        <aside className="notice-card" role="status">
          <button className="notice-close" onClick={close} aria-label="Dismiss">
            <CloseIcon width={16} height={16} />
          </button>
          <strong>New harvest is here!</strong>
          <p>Our 2026 sandalwood oil has finished curing. Hand-carved pieces are made to order and ship in 5–7 days.</p>
        </aside>
      )}
    </footer>
  )
}

function CartDrawer() {
  const { cart, drawerOpen, setDrawerOpen, setQty, remove, subtotal, count } = useStore()
  const navigate = useNavigate()
  const left = Math.max(0, FREE_SHIPPING_OVER - subtotal)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDrawerOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setDrawerOpen])

  return (
    <div className={`drawer-root ${drawerOpen ? 'open' : ''}`} aria-hidden={!drawerOpen}>
      <div className="scrim" onClick={() => setDrawerOpen(false)} />
      <aside className="drawer" role="dialog" aria-label="Cart">
        <div className="drawer-head">
          <h2>Your basket <span className="muted">({count})</span></h2>
          <button className="icon-pill" onClick={() => setDrawerOpen(false)} aria-label="Close cart">
            <CloseIcon />
          </button>
        </div>
        {cart.length > 0 && (
          <div className="ship-meter">
            <p>{left > 0 ? <>Add <b>{formatINR(left)}</b> more for free shipping</> : <>You’ve unlocked <b>free shipping</b> 🌿</>}</p>
            <div className="meter"><span style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING_OVER) * 100)}%` }} /></div>
          </div>
        )}
        <div className="drawer-body">
          {cart.length === 0 ? (
            <div className="empty">
              <LeafMark />
              <p>Your basket is empty.</p>
              <button className="btn" onClick={() => { setDrawerOpen(false); navigate('/shop') }}>Browse the shop</button>
            </div>
          ) : (
            cart.map((l) => {
              const p = getProduct(l.slug)!
              const tint = p.options.find((o) => o.label === l.option)?.tint
              return (
                <div key={l.key} className="line">
                  <Link to={`/product/${p.slug}`} className="line-thumb" onClick={() => setDrawerOpen(false)}>
                    <ProductArt kind={p.art} tint={tint} />
                  </Link>
                  <div className="line-info">
                    <div className="line-top">
                      <span className="line-name">{p.name}</span>
                      <span>{formatINR(l.unitPrice * l.qty)}</span>
                    </div>
                    <span className="muted small">{l.option}{l.note ? ` · ${l.note}` : ''}</span>
                    <div className="line-bottom">
                      <Stepper value={l.qty} onChange={(v) => setQty(l.key, v)} small />
                      <button className="link-muted small" onClick={() => remove(l.key)}>Remove</button>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>
        {cart.length > 0 && (
          <div className="drawer-foot">
            <div className="row-between"><span>Subtotal</span><b>{formatINR(subtotal)}</b></div>
            <p className="muted small">Taxes included. Shipping & discounts at checkout.</p>
            <button className="btn btn-block" onClick={() => { setDrawerOpen(false); navigate('/checkout') }}>
              Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}

export function Stepper({ value, onChange, small, max = 99 }: { value: number; onChange: (v: number) => void; small?: boolean; max?: number }) {
  return (
    <div className={`stepper ${small ? 'small' : ''}`}>
      <button onClick={() => onChange(value - 1)} aria-label="Decrease"><MinusIcon width={14} /></button>
      <span aria-live="polite">{value}</span>
      <button onClick={() => onChange(Math.min(max, value + 1))} aria-label="Increase"><PlusIcon width={14} /></button>
    </div>
  )
}

function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore()
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const results = q.trim()
    ? products.filter((p) => (p.name + p.tagline + p.category).toLowerCase().includes(q.toLowerCase()))
    : products.slice(0, 4)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false)
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setSearchOpen])

  if (!searchOpen) return null
  const go = (slug: string) => {
    setSearchOpen(false)
    setQ('')
    navigate(`/product/${slug}`)
  }
  return (
    <div className="search-root">
      <div className="scrim" onClick={() => setSearchOpen(false)} />
      <div className="search-panel" role="dialog" aria-label="Search">
        <div className="search-input">
          <SearchIcon />
          <input
            autoFocus
            placeholder="Search sandalwood, incense, malas…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && results[0] && go(results[0].slug)}
          />
          <button className="icon-pill" onClick={() => setSearchOpen(false)} aria-label="Close search"><CloseIcon /></button>
        </div>
        <p className="eyebrow">{q ? `${results.length} results` : 'Popular'}</p>
        <div className="search-results">
          {results.map((p) => (
            <button key={p.slug} className="search-hit" onClick={() => go(p.slug)}>
              <span className="search-thumb"><ProductArt kind={p.art} tint={p.options[0].tint} /></span>
              <span>
                <b>{p.name}</b>
                <span className="muted small">{p.category} · {formatINR(p.price)}</span>
              </span>
            </button>
          ))}
          {results.length === 0 && <p className="muted">Nothing found. Try “oil” or “mala”.</p>}
        </div>
      </div>
    </div>
  )
}

function Toast() {
  const { toast } = useStore()
  return <div className={`toast ${toast ? 'show' : ''}`} role="status">{toast}</div>
}
