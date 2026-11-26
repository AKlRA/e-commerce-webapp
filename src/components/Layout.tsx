import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { FREE_SHIPPING_OVER, formatINR, getProduct, products } from '../data/products'
import Photo from './Photo'
import { BagIcon, CloseIcon, HeartIcon, InstagramIcon, LeafMark, MenuIcon, MinusIcon, PlusIcon, SearchIcon } from './Icons'
import { BRAND, BRAND_EMAIL, BRAND_KEY } from '../brand'

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  const checkout = pathname.startsWith('/checkout')

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      {checkout ? <CheckoutHeader /> : <Header />}
      <main id="main">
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
    <Link to="/" className="wordmark" aria-label={`${BRAND} home`}>
      {BRAND}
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
        <div className="header-right">
          <nav className={`pill-nav ${menu ? 'open' : ''}`} aria-label="Primary">
            <NavLink to="/shop">Shop</NavLink>
            <NavLink to="/rituals">Rituals</NavLink>
            <NavLink to="/gift-box">Gift box</NavLink>
            <NavLink to="/about">About</NavLink>
          </nav>
          <button className="pill-icon" onClick={() => setSearchOpen(true)} aria-label="Search">
            <SearchIcon width={15} />
          </button>
          <Link to="/wishlist" className="pill-icon hide-sm" aria-label={`Wishlist, ${wishlist.length} items`}>
            <HeartIcon width={15} />
            {wishlist.length > 0 && <span className="count">{wishlist.length}</span>}
          </Link>
          <button className="pill-icon show-sm" onClick={() => setMenu((m) => !m)} aria-label="Menu" aria-expanded={menu}>
            {menu ? <CloseIcon width={15} /> : <MenuIcon width={15} />}
          </button>
          <button className="bag-btn" onClick={() => setDrawerOpen(true)} aria-label={`Basket, ${count} items`}>
            <BagIcon width={15} />
            {count > 0 && <span className="count">{count}</span>}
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
        <Link to="/shop" className="pill-link">Continue shopping</Link>
      </div>
    </header>
  )
}

function Footer() {
  const [notice, setNotice] = useState(() => {
    try {
      return localStorage.getItem(`${BRAND_KEY}.notice`) !== 'closed'
    } catch {
      return true
    }
  })
  const close = () => {
    setNotice(false)
    try {
      localStorage.setItem(`${BRAND_KEY}.notice`, 'closed')
    } catch {
      /* storage unavailable */
    }
  }
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <LeafMark className="footer-mark" />
        <ul className="footer-links">
          <li><Link to="/shop">Shop</Link></li>
          <li><Link to="/rituals">Rituals</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/about#contact">Contact us</Link></li>
          <li><Link to="/about#policies">Privacy Policy</Link></li>
          <li><Link to="/about#policies">Terms & Conditions</Link></li>
        </ul>
        <ul className="footer-links">
          <li><a href={`mailto:${BRAND_EMAIL}`}>{BRAND_EMAIL}</a></li>
          <li>© 2026 {BRAND}</li>
        </ul>
        <div className="footer-end">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="footer-ig">
            <InstagramIcon width={20} height={20} />
          </a>
          {notice && (
            <aside className="notice-card" aria-label="Announcement">
              <div>
                <strong>New harvest is here!</strong>
                <p>Our sandalwood oil has finished curing. Hand-carved pieces are made to order and ship in 5–7 days.</p>
              </div>
              <button className="notice-close" onClick={close} aria-label="Dismiss announcement">
                <PlusIcon width={22} height={22} />
              </button>
            </aside>
          )}
        </div>
      </div>
    </footer>
  )
}

function CartDrawer() {
  const { cart, drawerOpen, setDrawerOpen, setQty, remove, subtotal, count } = useStore()
  const navigate = useNavigate()
  const left = Math.max(0, FREE_SHIPPING_OVER - subtotal)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setDrawerOpen])

  return (
    <div className={`drawer-root ${drawerOpen ? 'open' : ''}`} aria-hidden={!drawerOpen} inert={!drawerOpen}>
      <div className="scrim" onClick={() => setDrawerOpen(false)} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Basket">
        <div className="drawer-head">
          <h2>Basket <span className="muted">({count})</span></h2>
          <button className="pill-icon" onClick={() => setDrawerOpen(false)} aria-label="Close basket">
            <CloseIcon />
          </button>
        </div>
        {cart.length > 0 && (
          <div className="ship-meter">
            <p>{left > 0 ? <>You’re <b>{formatINR(left)}</b> away from free shipping</> : <>Your order ships free</>}</p>
            <div className="meter" role="progressbar" aria-label="Progress to free shipping" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(Math.min(100, (subtotal / FREE_SHIPPING_OVER) * 100))}>
              <span style={{ transform: `scaleX(${Math.min(1, subtotal / FREE_SHIPPING_OVER)})` }} />
            </div>
          </div>
        )}
        <div className="drawer-body">
          {cart.length === 0 ? (
            <div className="empty">
              <p>Your basket is empty.</p>
              <button className="btn" onClick={() => { setDrawerOpen(false); navigate('/shop') }}>Browse the shop</button>
            </div>
          ) : (
            cart.map((l) => {
              const p = getProduct(l.slug)!
              return (
                <div key={l.key} className="line">
                  <Link to={`/product/${p.slug}`} className="line-thumb" onClick={() => setDrawerOpen(false)}>
                    <Photo src={p.image} alt={p.name} />
                  </Link>
                  <div className="line-info">
                    <div className="line-top">
                      <span className="line-name">{p.name}</span>
                      <span>{formatINR(l.unitPrice * l.qty)}</span>
                    </div>
                    <span className="muted small">{l.option}{l.note ? ` · ${l.note}` : ''}</span>
                    <div className="line-bottom">
                      <Stepper value={l.qty} onChange={(v) => setQty(l.key, v)} small label={p.name} />
                      <button className="text-link small" onClick={() => remove(l.key)}>Remove</button>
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
            <p className="muted small">Taxes included. Shipping and discount codes at checkout.</p>
            <button className="btn btn-block" onClick={() => { setDrawerOpen(false); navigate('/checkout') }}>
              Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}

export function Stepper({ value, onChange, small, max = 99, label = 'item' }: { value: number; onChange: (v: number) => void; small?: boolean; max?: number; label?: string }) {
  return (
    <div className={`stepper ${small ? 'small' : ''}`}>
      <button onClick={() => onChange(value - 1)} aria-label={`Decrease quantity of ${label}`}><MinusIcon width={14} /></button>
      <span aria-live="polite">{value}</span>
      <button onClick={() => onChange(Math.min(max, value + 1))} aria-label={`Increase quantity of ${label}`} disabled={value >= max}><PlusIcon width={14} /></button>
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
      <div className="search-panel" role="dialog" aria-modal="true" aria-label="Search">
        <div className="search-input">
          <SearchIcon />
          <input
            autoFocus
            type="search"
            aria-label="Search products"
            placeholder="Search sandalwood, incense, malas"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && results[0] && go(results[0].slug)}
          />
          <button className="pill-icon" onClick={() => setSearchOpen(false)} aria-label="Close search"><CloseIcon /></button>
        </div>
        <p className="label">{q ? `${results.length} results` : 'Popular'}</p>
        <div className="search-results">
          {results.map((p) => (
            <button key={p.slug} className="search-hit" onClick={() => go(p.slug)}>
              <span className="search-thumb"><Photo src={p.image} alt="" /></span>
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
  return <div className={`toast ${toast ? 'show' : ''}`} role="status" aria-live="polite">{toast}</div>
}
