import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Photo from '../components/Photo'
import { Stepper } from '../components/Layout'
import { BuildSection, ContextSection, Rating } from '../components/Sections'
import { HeartIcon } from '../components/Icons'
import { useStore } from '../context/StoreContext'
import { formatINR, getProduct } from '../data/products'
import NotFound from './NotFound'

/** Framings of the same photo until real multi-angle photography exists. */
const VIEWS = [
  { label: 'Full view', zoom: 1, focus: '50% 50%' },
  { label: 'Detail', zoom: 1.7, focus: '50% 45%' },
  { label: 'Close-up', zoom: 2.4, focus: '40% 60%' },
  { label: 'Grain', zoom: 2, focus: '70% 30%' },
]

export default function Product() {
  const { slug = '' } = useParams()
  const p = getProduct(slug)
  return p ? <ProductView key={p.slug} slug={p.slug} /> : <NotFound />
}

function ProductView({ slug }: { slug: string }) {
  const p = getProduct(slug)!
  const { addToCart, setDrawerOpen, isWished, toggleWish } = useStore()
  const [opt, setOpt] = useState(0)
  const [qty, setQty] = useState(1)
  const [view, setView] = useState(0)
  const option = p.options[opt]
  const price = p.price + (option.delta ?? 0)
  const wished = isWished(p.slug)

  return (
    <>
      <section className="section pdp">
        <div className="container pdp-grid">
          <div className="gallery">
            <div className="gallery-main">
              <Photo src={p.image} alt={`${p.name}, ${VIEWS[view].label.toLowerCase()}`} eager zoom={VIEWS[view].zoom} focus={VIEWS[view].focus} />
            </div>
            <div className="thumbs" role="tablist" aria-label="Product images">
              {VIEWS.map((v, i) => (
                <button key={v.label} role="tab" aria-selected={view === i} aria-label={v.label} className={`thumb ${view === i ? 'on' : ''}`} onClick={() => setView(i)}>
                  <Photo src={p.image} alt="" zoom={v.zoom} focus={v.focus} />
                </button>
              ))}
            </div>
          </div>

          <div className="pdp-info">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link to="/shop">Shop</Link> / <Link to={`/shop?view=pieces&category=${encodeURIComponent(p.category)}`}>{p.category}</Link>
            </nav>
            <h1 className="pdp-title">{p.name}</h1>
            <p className="pdp-price">
              {formatINR(price)}
              {p.compareAt && <s>{formatINR(p.compareAt + (option.delta ?? 0))}</s>}
            </p>
            <Rating p={p} />
            <hr />
            <dl className="specs">
              {p.specs.map(([k, v]) => (
                <div key={k}><dt>{k}:</dt> <dd>{v}</dd></div>
              ))}
            </dl>
            <hr />
            <fieldset className="option-group">
              <legend className="opt-label">{p.optionName}</legend>
              <div className="chips">
                {p.options.map((o, i) => (
                  <button key={o.label} aria-pressed={i === opt} className={`chip ${i === opt ? 'on' : ''}`} onClick={() => setOpt(i)}>
                    {o.label}
                  </button>
                ))}
              </div>
            </fieldset>
            <Stepper value={qty} onChange={(v) => setQty(Math.max(1, v))} max={p.stock} label={p.name} />
            <div className="buy-row">
              <button
                className="btn wide"
                onClick={() => {
                  addToCart(p.slug, option.label, qty)
                  setDrawerOpen(true)
                }}
              >
                Add to cart · {formatINR(price * qty)}
              </button>
              <button className={`pill-icon big ${wished ? 'on' : ''}`} onClick={() => toggleWish(p.slug)} aria-label={wished ? 'Remove from wishlist' : 'Save to wishlist'} aria-pressed={wished}>
                <HeartIcon filled={wished} width={16} />
              </button>
            </div>
            <p className={`stock ${p.stock < 10 ? 'low' : ''}`}>{p.stock < 10 ? `Only ${p.stock} left` : 'In stock'} · Free shipping over ₹2,500</p>

            <div className="accordion">
              <details open>
                <summary>About this piece</summary>
                <p>{p.description}</p>
              </details>
              <details>
                <summary>Care</summary>
                <p>Keep away from direct sun and damp. Wipe wooden pieces with a dry cotton cloth and, once a year, a drop of sandalwood or coconut oil. Grain and colour vary naturally, and the fragrance deepens over the first few months.</p>
              </details>
              <details>
                <summary>Shipping & returns</summary>
                <p>Standard delivery (4–6 days) is free over ₹2,500, otherwise ₹120. Express (1–2 days) is ₹250. Pickup from the workshop is free. Unused items can be returned within 14 days.</p>
              </details>
            </div>
          </div>
        </div>
      </section>

      <ContextSection title="See it in context" />
      <BuildSection />
    </>
  )
}
