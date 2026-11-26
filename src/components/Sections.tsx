import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import type { Product, Setup } from '../data/products'
import { formatINR, products, setupPrice, setups } from '../data/products'
import Photo from './Photo'
import { ArrowIcon, BagIcon, HeartIcon, PlusIcon, StarIcon } from './Icons'
import { WELCOME_CODE } from '../brand'

/** Shop tile: rounded image, name and price underneath. */
export function ProductCard({ p }: { p: Product }) {
  const { addToCart, isWished, toggleWish, notify } = useStore()
  const wished = isWished(p.slug)
  return (
    <article className="tile">
      <div className="tile-media">
        <Link to={`/product/${p.slug}`} tabIndex={-1} aria-hidden="true">
          <Photo src={p.image} alt="" />
        </Link>
        {p.badge && <span className="tile-badge">{p.badge}</span>}
        <button
          className={`tile-wish ${wished ? 'on' : ''}`}
          onClick={() => toggleWish(p.slug)}
          aria-label={wished ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
          aria-pressed={wished}
        >
          <HeartIcon filled={wished} width={15} />
        </button>
        <button
          className="tile-add"
          onClick={() => {
            addToCart(p.slug, p.options[0].label)
            notify(`${p.name} added to basket`)
          }}
          aria-label={`Add ${p.name} (${p.options[0].label}) to basket`}
        >
          <PlusIcon width={16} />
        </button>
      </div>
      <h3 className="tile-name"><Link to={`/product/${p.slug}`}>{p.name}</Link></h3>
      <p className="tile-price">
        {formatINR(p.price)}
        {p.compareAt && <s>{formatINR(p.compareAt)}</s>}
      </p>
    </article>
  )
}

export function Rating({ p }: { p: Product }) {
  return (
    <span className="rating">
      <StarIcon width={13} aria-hidden /> {p.rating}
      <span className="muted">({p.reviews} reviews)</span>
    </span>
  )
}

/** The white chip that sits on setup photos: icon, name, kind, round arrow button. */
export function SetupChip({ s }: { s: Setup }) {
  return (
    <span className="setup-chip">
      <span className="setup-chip-text">
        <BagIcon width={13} aria-hidden />
        <b>{s.name}</b>
        <span>{s.kind} · {formatINR(setupPrice(s).price)}</span>
      </span>
      <span className="square-btn" aria-hidden="true"><ArrowIcon width={16} /></span>
    </span>
  )
}

export function SetupCard({ s }: { s: Setup }) {
  return (
    <Link to={`/rituals/${s.slug}`} className="setup-card" aria-label={`${s.name} setup`}>
      <Photo src={s.image} alt="" />
      <SetupChip s={s} />
    </Link>
  )
}

/** "Curated setups": centred carousel with faded neighbours, as on the reference site. */
export function ContextSection({ title = 'Curated setups', exclude }: { title?: string; exclude?: string }) {
  const list = setups.filter((s) => s.slug !== exclude)
  const [i, setI] = useState(Math.floor(list.length / 2))
  const go = (d: number) => setI((x) => (x + d + list.length) % list.length)
  return (
    <section className="section center">
      <div className="container">
        <h2 className="h2">{title}</h2>
        <p className="sub">
          Our setups are inspired by rituals that last: a morning puja, a slow bath, an heirloom gift. Take one as it is,
          or make it your own.
        </p>
      </div>
      <div className="carousel" style={{ ['--i' as string]: i, ['--n' as string]: list.length }}>
        <div className="carousel-track">
          {list.map((s, k) => (
            <div key={s.slug} className={`carousel-slide ${k === i ? 'on' : ''}`} aria-hidden={k !== i} inert={k !== i}>
              <SetupCard s={s} />
              {k === i && list.length > 1 && (
                <>
                  <button className="car-arrow left" onClick={() => go(-1)} aria-label="Previous setup"><ArrowIcon width={14} style={{ transform: 'rotate(180deg)' }} /></button>
                  <button className="car-arrow right" onClick={() => go(1)} aria-label="Next setup"><ArrowIcon width={14} /></button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="dots" role="tablist" aria-label="Setups">
        {list.map((s, k) => (
          <button key={s.slug} role="tab" aria-selected={k === i} aria-label={s.name} className={k === i ? 'on' : ''} onClick={() => setI(k)} />
        ))}
      </div>
    </section>
  )
}

export function BuildSection() {
  return (
    <section className="build-band">
      <div className="center">
        <h2 className="h2">Build your own</h2>
        <p className="sub">Assemble a gift box piece by piece, or add one element to a ritual you already love.</p>
      </div>
      <div className="build-track">
        {products.map((p) => (
          <Link key={p.slug} to={`/product/${p.slug}`} className="build-item">
            <Photo src={p.image} alt="" />
            <span className="hl-pill">{p.name.replace('Sandalwood ', '').replace('Chandan ', '')}</span>
          </Link>
        ))}
      </div>
      <div className="center">
        <Link to="/gift-box" className="pill-link">Start a gift box</Link>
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
        <p className="mono">Feature list</p>
        {items.map(([n, t, d]) => (
          <div key={n} className="feature">
            <span className="mono">{n}</span>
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
    <section className="section center">
      <div className="container newsletter">
        <h2 className="h2">Stay in the know and get 10% off.</h2>
        <p className="sub">Harvest notes, artisan stories and first access to limited carvings. One email a month.</p>
        {done ? (
          <p className="hl-note" role="status">You’re subscribed. Use <b>{WELCOME_CODE}</b> at checkout.</p>
        ) : (
          <form onSubmit={submit} className="pill-form" noValidate>
            <label htmlFor="nl-email" className="sr-only">Email address</label>
            <input id="nl-email" type="email" autoComplete="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!err} aria-describedby={err ? 'nl-err' : undefined} />
            <button className="btn">Subscribe</button>
          </form>
        )}
        {err && <p id="nl-err" className="field-error">{err}</p>}
      </div>
    </section>
  )
}
