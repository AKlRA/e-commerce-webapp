import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import type { Product, Setup } from '../data/products'
import { formatINR, products, setupPrice, setups } from '../data/products'
import Photo from './Photo'
import { ArrowIcon, HeartIcon, StarIcon } from './Icons'

export function ProductCard({ p }: { p: Product }) {
  const { addToCart, isWished, toggleWish, notify } = useStore()
  const wished = isWished(p.slug)
  return (
    <article className="card">
      <div className="card-media">
        <Link to={`/product/${p.slug}`} tabIndex={-1} aria-hidden="true">
          <Photo src={p.image} alt="" />
        </Link>
        {p.badge && <span className="badge">{p.badge}</span>}
        <button
          className={`wish ${wished ? 'on' : ''}`}
          onClick={() => toggleWish(p.slug)}
          aria-label={wished ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
          aria-pressed={wished}
        >
          <HeartIcon filled={wished} width={18} />
        </button>
      </div>
      <div className="card-body">
        <div>
          <p className="card-cat">{p.category}</p>
          <h3 className="card-name"><Link to={`/product/${p.slug}`}>{p.name}</Link></h3>
          <p className="card-price">
            {p.options.length > 1 && <span className="muted">From </span>}
            {formatINR(p.price)}
            {p.compareAt && <s>{formatINR(p.compareAt)}</s>}
          </p>
        </div>
        <button
          className="card-add"
          onClick={() => {
            addToCart(p.slug, p.options[0].label)
            notify(`${p.name} added to basket`)
          }}
          aria-label={`Add ${p.name} (${p.options[0].label}) to basket`}
        >
          Add
        </button>
      </div>
    </article>
  )
}

export function Rating({ p }: { p: Product }) {
  return (
    <span className="rating">
      <StarIcon width={14} aria-hidden /> {p.rating}
      <span className="muted">({p.reviews} reviews)</span>
    </span>
  )
}

export function SetupCard({ s }: { s: Setup }) {
  const { price } = setupPrice(s)
  return (
    <Link to={`/rituals/${s.slug}`} className="setup-card">
      <div className="setup-media">
        <Photo src={s.image} alt="" />
      </div>
      <div className="setup-meta">
        <div>
          <h3>{s.name}</h3>
          <p className="muted small">{s.items.length} pieces · {formatINR(price)}</p>
        </div>
        <span className="arrow-btn" aria-hidden="true"><ArrowIcon width={18} /></span>
      </div>
    </Link>
  )
}

export function ContextSection({ title = 'See it in a ritual', exclude }: { title?: string; exclude?: string }) {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <h2 className="h2">{title}</h2>
            <p className="muted measure">
              Pieces chosen to be used together: a morning puja, a slow bath, an heirloom gift. Bundled at a gentler price.
            </p>
          </div>
          <Link to="/rituals" className="text-link">See all rituals</Link>
        </div>
        <div className="setup-grid">
          {setups.filter((s) => s.slug !== exclude).map((s) => <SetupCard key={s.slug} s={s} />)}
        </div>
      </div>
    </section>
  )
}

export function BuildSection() {
  const track = useRef<HTMLDivElement>(null)
  const scroll = (dir: number) => track.current?.scrollBy({ left: dir * 300, behavior: 'smooth' })
  return (
    <section className="section band">
      <div className="container section-head">
        <div>
          <h2 className="h2">Build your own</h2>
          <p className="muted measure">Fill a gift box piece by piece, or add one element to a ritual you already love.</p>
        </div>
        <div className="carousel-ctrl">
          <button className="icon-btn bordered" onClick={() => scroll(-1)} aria-label="Scroll back"><ArrowIcon style={{ transform: 'rotate(180deg)' }} /></button>
          <button className="icon-btn bordered" onClick={() => scroll(1)} aria-label="Scroll forward"><ArrowIcon /></button>
        </div>
      </div>
      <div className="build-track" ref={track}>
        {products.map((p) => (
          <Link key={p.slug} to={`/product/${p.slug}`} className="build-item">
            <div className="build-media"><Photo src={p.image} alt="" /></div>
            <span className="build-name">{p.name}</span>
            <span className="muted small">{formatINR(p.price)}</span>
          </Link>
        ))}
      </div>
      <div className="container">
        <Link to="/gift-box" className="btn btn-outline">Start a gift box</Link>
      </div>
    </section>
  )
}

export function Features() {
  const items = [
    ['001', 'Legally sourced', 'Every gram traced to government forest auctions. Lot numbers are available on request.'],
    ['002', 'Ages beautifully', 'Sandalwood holds its fragrance for decades. Pieces are finished in beeswax, never lacquer.'],
    ['003', 'Made by hand', 'Carvers, rollers and distillers from traditional artisan families, paid fairly and credited by name.'],
  ]
  return (
    <section className="section">
      <div className="container features">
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
  const [err, setErr] = useState('')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (/^\S+@\S+\.\S+$/.test(email)) {
      setDone(true)
      setErr('')
    } else setErr('Enter a valid email address')
  }
  return (
    <section className="section">
      <div className="container newsletter">
        <div>
          <h2 className="h2">Stay in the know and get 10% off</h2>
          <p className="muted">Harvest notes, artisan stories and first access to limited carvings. One email a month.</p>
        </div>
        {done ? (
          <p className="code-reveal" role="status">
            You’re subscribed. Use <b>SANTALUM10</b> at checkout.
          </p>
        ) : (
          <form onSubmit={submit} className="newsletter-form" noValidate>
            <label htmlFor="nl-email" className="label">Email address</label>
            <div className="underline-field">
              <input id="nl-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!err} aria-describedby={err ? 'nl-err' : undefined} />
              <button className="text-btn">Subscribe <ArrowIcon width={16} /></button>
            </div>
            {err && <p id="nl-err" className="field-error">{err}</p>}
          </form>
        )}
      </div>
    </section>
  )
}
