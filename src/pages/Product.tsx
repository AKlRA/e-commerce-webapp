import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductArt from '../components/ProductArt'
import { Stepper } from '../components/Layout'
import { BuildSection, ContextSection, ProductCard, Rating } from '../components/Sections'
import { HeartIcon, TruckIcon } from '../components/Icons'
import { useStore } from '../context/StoreContext'
import { formatINR, getProduct, products } from '../data/products'
import NotFound from './NotFound'

export default function Product() {
  const { slug = '' } = useParams()
  const p = getProduct(slug)
  // key resets local state when navigating between products
  return p ? <ProductView key={p.slug} slug={p.slug} /> : <NotFound />
}

function ProductView({ slug }: { slug: string }) {
  const p = getProduct(slug)!
  const { addToCart, setDrawerOpen, isWished, toggleWish } = useStore()
  const [opt, setOpt] = useState(0)
  const [qty, setQty] = useState(1)
  const [view, setView] = useState(0)
  const [tab, setTab] = useState<'details' | 'care' | 'shipping'>('details')
  const option = p.options[opt]
  const price = p.price + (option.delta ?? 0)
  const related = products.filter((x) => x.slug !== p.slug && x.category === p.category).concat(products.filter((x) => x.category !== p.category)).slice(0, 3)

  return (
    <>
      <section className="section pdp">
        <div className="container pdp-grid">
          <div className="gallery">
            <div className="gallery-main">
              <ProductArt kind={p.art} tint={option.tint} view={view} />
              {p.badge && <span className="badge">{p.badge}</span>}
            </div>
            <div className="thumbs">
              {[0, 1, 2].map((v) => (
                <button key={v} className={`thumb ${view === v ? 'on' : ''}`} onClick={() => setView(v)} aria-label={`View ${v + 1}`}>
                  <ProductArt kind={p.art} tint={option.tint} view={v} />
                </button>
              ))}
              {p.options
                .filter((o) => o.tint && o !== option)
                .map((o) => (
                  <button key={o.label} className="thumb" onClick={() => setOpt(p.options.indexOf(o))} aria-label={o.label}>
                    <ProductArt kind={p.art} tint={o.tint} />
                  </button>
                ))}
            </div>
          </div>

          <div className="pdp-info">
            <nav className="crumbs small muted">
              <Link to="/shop">Shop</Link> / <Link to={`/shop?category=${encodeURIComponent(p.category)}`}>{p.category}</Link>
            </nav>
            <h1 className="h1">{p.name}</h1>
            <div className="pdp-price">
              <b>{formatINR(price)}</b>
              {p.compareAt && <s className="muted">{formatINR(p.compareAt + (option.delta ?? 0))}</s>}
              <Rating p={p} />
            </div>
            <hr />
            <p className="muted">{p.description}</p>
            <dl className="specs">
              {p.specs.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <hr />
            <p className="label">{p.optionName}</p>
            <div className="chips" role="radiogroup" aria-label={p.optionName}>
              {p.options.map((o, i) => (
                <button key={o.label} role="radio" aria-checked={i === opt} className={`chip ${i === opt ? 'on' : ''}`} onClick={() => setOpt(i)}>
                  {o.tint && <span className="chip-dot" style={{ background: o.tint }} />}
                  {o.label}
                </button>
              ))}
            </div>
            <div className="buy-row">
              <Stepper value={qty} onChange={(v) => setQty(Math.max(1, v))} max={p.stock} />
              <span className={`stock ${p.stock < 10 ? 'low' : ''}`}>{p.stock < 10 ? `Only ${p.stock} left` : 'In stock'}</span>
            </div>
            <div className="buy-actions">
              <button
                className="btn btn-block"
                onClick={() => {
                  addToCart(p.slug, option.label, qty)
                  setDrawerOpen(true)
                }}
              >
                Add to basket · {formatINR(price * qty)}
              </button>
              <button className={`icon-pill big ${isWished(p.slug) ? 'on' : ''}`} onClick={() => toggleWish(p.slug)} aria-label="Save to wishlist">
                <HeartIcon filled={isWished(p.slug)} />
              </button>
            </div>
            <p className="ship-note small"><TruckIcon /> Free shipping over ₹2,500 · Dispatched from Mysuru in 1–2 days</p>

            <div className="tabs">
              <div className="tab-list" role="tablist">
                {(['details', 'care', 'shipping'] as const).map((t) => (
                  <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>
                    {t[0].toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>
              <div className="tab-panel small muted" role="tabpanel">
                {tab === 'details' && <p>{p.tagline}. Every piece is unique; grain and colour vary naturally, and the fragrance deepens over the first few months.</p>}
                {tab === 'care' && <p>Keep away from direct sun and damp. Wipe wooden pieces with a dry cotton cloth and, once a year, a drop of sandalwood or coconut oil.</p>}
                {tab === 'shipping' && <p>Standard (4–6 days) is free over ₹2,500, otherwise ₹120. Express (1–2 days) ₹250. Free pickup from our Mysuru workshop. 14-day returns on unused items.</p>}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="h2">Pairs well with</h2>
          <div className="grid">{related.map((r) => <ProductCard key={r.slug} p={r} />)}</div>
        </div>
      </section>

      <ContextSection />
      <BuildSection />
    </>
  )
}
