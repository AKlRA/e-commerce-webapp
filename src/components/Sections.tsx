import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import type { Product, Setup } from '../data/products'
import { formatINR, getProduct, products, setupPrice, setups } from '../data/products'
import ProductArt from './ProductArt'
import { ArrowIcon, BagIcon, HeartIcon, StarIcon } from './Icons'

export function ProductCard({ p }: { p: Product }) {
  const { addToCart, isWished, toggleWish, notify } = useStore()
  const [opt, setOpt] = useState(0)
  const tint = p.options[opt].tint
  return (
    <article className="card">
      <div className="card-media">
        <Link to={`/product/${p.slug}`} aria-label={p.name}>
          <ProductArt kind={p.art} tint={tint} />
        </Link>
        {p.badge && <span className="badge">{p.badge}</span>}
        <button className={`wish ${isWished(p.slug) ? 'on' : ''}`} onClick={() => toggleWish(p.slug)} aria-label="Save to wishlist">
          <HeartIcon filled={isWished(p.slug)} width={16} />
        </button>
        <button
          className="quick-add"
          onClick={() => {
            addToCart(p.slug, p.options[opt].label)
            notify(`${p.name} added to basket`)
          }}
        >
          <BagIcon width={15} /> Quick add
        </button>
      </div>
      <div className="card-body">
        <Link to={`/product/${p.slug}`} className="card-name">{p.name}</Link>
        <div className="card-price">
          {formatINR(p.price + (p.options[opt].delta ?? 0))}
          {p.compareAt && <s>{formatINR(p.compareAt + (p.options[opt].delta ?? 0))}</s>}
        </div>
        {p.options.some((o) => o.tint) && (
          <div className="swatches" role="radiogroup" aria-label={p.optionName}>
            {p.options.map((o, i) =>
              o.tint ? (
                <button
                  key={o.label}
                  role="radio"
                  aria-checked={i === opt}
                  title={o.label}
                  className={`swatch ${i === opt ? 'on' : ''}`}
                  style={{ background: o.tint }}
                  onClick={() => setOpt(i)}
                />
              ) : null,
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export function Rating({ p }: { p: Product }) {
  return (
    <span className="rating">
      <StarIcon width={14} /> {p.rating} <span className="muted">({p.reviews} reviews)</span>
    </span>
  )
}

export function SetupScene({ s }: { s: Setup }) {
  const items = s.items.map((slug) => getProduct(slug)!).slice(0, 4)
  return (
    <div className="scene" style={{ background: `linear-gradient(160deg, ${s.scene[0]}, ${s.scene[1]})` }}>
      <div className="scene-window" />
      <div className="scene-shelf top">
        {items.slice(0, 2).map((p) => (
          <ProductArt key={p.slug} kind={p.art} tint={p.options[0].tint} bg={false} />
        ))}
      </div>
      <div className="scene-shelf">
        {items.slice(2).map((p) => (
          <ProductArt key={p.slug} kind={p.art} tint={p.options[0].tint} bg={false} />
        ))}
      </div>
    </div>
  )
}

export function ContextSection({ title = 'See it in a ritual', exclude }: { title?: string; exclude?: string }) {
  return (
    <section className="section center">
      <div className="container">
        <h2 className="h2">{title}</h2>
        <p className="lede narrow">
          Not one for too much browsing? Our setups draw from temple mornings, slow baths and family heirlooms — curated
          pieces that belong together, at a gentler price.
        </p>
        <div className="context-grid">
          {setups
            .filter((s) => s.slug !== exclude)
            .map((s) => (
              <Link key={s.slug} to={`/rituals/${s.slug}`} className="context-card">
                <SetupScene s={s} />
                <span className="context-chip">
                  <span>
                    <b>{s.name}</b>
                    <span className="muted small">{s.kind} · {formatINR(setupPrice(s).price)}</span>
                  </span>
                  <span className="round-btn"><ArrowIcon width={16} /></span>
                </span>
              </Link>
            ))}
        </div>
        <Link to="/rituals" className="pill-btn">See all</Link>
      </div>
    </section>
  )
}

export function BuildSection() {
  const track = useRef<HTMLDivElement>(null)
  const scroll = (dir: number) => track.current?.scrollBy({ left: dir * 320, behavior: 'smooth' })
  return (
    <section className="build-band">
      <div className="container center">
        <h2 className="h2">Build your own</h2>
        <p className="lede narrow">Assemble a gift box piece by piece, or add a single element to a ritual you already love.</p>
      </div>
      <div className="build-track" ref={track}>
        {products.map((p) => (
          <Link key={p.slug} to={`/product/${p.slug}`} className="build-item">
            <ProductArt kind={p.art} tint={p.options[0].tint} />
            <span className="build-label">{p.name.replace('Sandalwood ', '')}</span>
          </Link>
        ))}
      </div>
      <div className="center build-actions">
        <button className="round-btn ghost" onClick={() => scroll(-1)} aria-label="Scroll left"><ArrowIcon style={{ transform: 'rotate(180deg)' }} /></button>
        <Link to="/gift-box" className="pill-btn">Start a gift box</Link>
        <button className="round-btn ghost" onClick={() => scroll(1)} aria-label="Scroll right"><ArrowIcon /></button>
      </div>
    </section>
  )
}

export function Features() {
  const items = [
    ['001', 'Legally sourced', 'Every gram traced to Karnataka Forest Department auctions. We publish lot numbers on request.'],
    ['002', 'Ages beautifully', 'Sandalwood holds its fragrance for decades. Our pieces are finished in beeswax, never lacquer.'],
    ['003', 'Made by hand', 'Carvers, rollers and distillers from traditional artisan families — paid fairly, credited by name.'],
  ]
  return (
    <section className="section">
      <div className="container features">
        <p className="eyebrow">Why Santalum</p>
        {items.map(([n, t, d]) => (
          <div key={n} className="feature">
            <span className="feature-num">{n}</span>
            <h3>{t}</h3>
            <p className="muted">{d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (/^\S+@\S+\.\S+$/.test(email)) setDone(true)
  }
  return (
    <section className="section">
      <div className="container newsletter">
        <div>
          <h2 className="h2">Stay in the know and get 10% off.</h2>
          <p className="muted">Harvest notes, artisan stories and first access to limited carvings. No spam, ever.</p>
        </div>
        {done ? (
          <p className="code-reveal">
            Welcome to the grove. Use <b>SANTALUM10</b> at checkout.
          </p>
        ) : (
          <form onSubmit={submit} className="inline-form">
            <input type="email" required placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email" />
            <button className="btn">Subscribe</button>
          </form>
        )}
      </div>
    </section>
  )
}
