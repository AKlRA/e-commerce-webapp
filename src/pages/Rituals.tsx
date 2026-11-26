import { Link, useParams } from 'react-router-dom'
import ProductArt from '../components/ProductArt'
import { ContextSection, SetupScene } from '../components/Sections'
import { CheckIcon } from '../components/Icons'
import { useStore } from '../context/StoreContext'
import { formatINR, getProduct, getSetup, setupPrice, setups } from '../data/products'
import NotFound from './NotFound'

export function Rituals() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">Curated setups</p>
        <h1 className="display small">Rituals</h1>
        <p className="lede narrow-left">Pieces chosen to be used together, bundled at up to 12% off.</p>
        <div className="ritual-list">
          {setups.map((s) => {
            const { price, full } = setupPrice(s)
            return (
              <Link key={s.slug} to={`/rituals/${s.slug}`} className="ritual-card">
                <SetupScene s={s} />
                <div className="ritual-body">
                  <span className="eyebrow">{s.kind}</span>
                  <h2 className="h2">{s.name}</h2>
                  <p className="muted">{s.description}</p>
                  <p className="small">{s.items.length} pieces · <b>{formatINR(price)}</b> <s className="muted">{formatINR(full)}</s></p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function RitualDetail() {
  const { slug = '' } = useParams()
  const s = getSetup(slug)
  const { addToCart, setDrawerOpen } = useStore()
  if (!s) return <NotFound />
  const { price, full } = setupPrice(s)

  const addAll = () => {
    s.items.forEach((i) => {
      const p = getProduct(i)!
      addToCart(i, p.options[0].label, 1, `${s.name} setup`, Math.round(p.price * (1 - s.discount)))
    })
    setDrawerOpen(true)
  }

  return (
    <>
      <section className="section pdp">
        <div className="container pdp-grid">
          <div className="gallery-main scene-wrap"><SetupScene s={s} /></div>
          <div className="pdp-info">
            <nav className="crumbs small muted"><Link to="/rituals">Rituals</Link> / {s.name}</nav>
            <h1 className="h1">{s.name} setup</h1>
            <div className="pdp-price">
              <b>{formatINR(price)}</b>
              <s className="muted">{formatINR(full)}</s>
              <span className="badge static">Save {Math.round(s.discount * 100)}%</span>
            </div>
            <hr />
            <p className="muted">{s.description}</p>
            <p className="label">Contains</p>
            <ul className="contains">
              {s.items.map((i) => {
                const p = getProduct(i)!
                return (
                  <li key={i}>
                    <Link to={`/product/${i}`} className="contains-thumb"><ProductArt kind={p.art} tint={p.options[0].tint} /></Link>
                    <div>
                      <Link to={`/product/${i}`}><b>{p.name}</b></Link>
                      <span className="muted small">{p.options[0].label}</span>
                    </div>
                    <span className="small">{formatINR(p.price)}</span>
                  </li>
                )
              })}
            </ul>
            <button className="btn btn-block" onClick={addAll}>Add setup to basket · {formatINR(price)}</button>
            <p className="small muted"><CheckIcon width={14} /> Packed together in a single cotton-wrapped box.</p>
          </div>
        </div>
      </section>
      <ContextSection title="Other rituals" exclude={s.slug} />
    </>
  )
}
