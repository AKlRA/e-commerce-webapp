import { Link, useParams } from 'react-router-dom'
import Photo from '../components/Photo'
import { ContextSection } from '../components/Sections'
import { useStore } from '../context/StoreContext'
import { formatINR, getProduct, getSetup, setupPrice, setups } from '../data/products'
import NotFound from './NotFound'

export function Rituals() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1 className="display small">Rituals</h1>
          <p className="muted measure">Curated setups of pieces made to be used together, bundled at up to 12% off.</p>
        </div>
      </section>
      <section className="section tight">
        <div className="container ritual-list">
          {setups.map((s) => {
            const { price, full } = setupPrice(s)
            return (
              <article key={s.slug} className="ritual-row">
                <Link to={`/rituals/${s.slug}`} className="ritual-media" tabIndex={-1} aria-hidden="true">
                  <Photo src={s.image} alt="" />
                </Link>
                <div className="ritual-body">
                  <p className="label">{s.kind}</p>
                  <h2 className="h2"><Link to={`/rituals/${s.slug}`}>{s.name}</Link></h2>
                  <p className="muted">{s.description}</p>
                  <ul className="contains-list">
                    {s.items.map((i) => <li key={i}>{getProduct(i)!.name}</li>)}
                  </ul>
                  <p className="pdp-price">
                    <span className="price">{formatINR(price)}</span> <s className="muted">{formatINR(full)}</s>
                  </p>
                  <Link to={`/rituals/${s.slug}`} className="btn btn-outline">View setup</Link>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </>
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
      <section className="pdp">
        <div className="container pdp-grid">
          <div className="gallery">
            <div className="gallery-main"><Photo src={s.image} alt={`${s.name} setup`} eager /></div>
          </div>
          <div className="pdp-info">
            <nav className="crumbs small" aria-label="Breadcrumb"><Link to="/rituals">Rituals</Link> <span aria-hidden="true">/</span> {s.name}</nav>
            <h1 className="h1">{s.name}</h1>
            <p className="muted">{s.description}</p>
            <div className="pdp-price">
              <span className="price">{formatINR(price)}</span>
              <s className="muted">{formatINR(full)}</s>
              <span className="tag">Save {Math.round(s.discount * 100)}%</span>
            </div>
            <p className="label">Contains</p>
            <ul className="contains">
              {s.items.map((i) => {
                const p = getProduct(i)!
                return (
                  <li key={i}>
                    <Link to={`/product/${i}`} className="contains-thumb" tabIndex={-1} aria-hidden="true"><Photo src={p.image} alt="" /></Link>
                    <div>
                      <Link to={`/product/${i}`} className="contains-name">{p.name}</Link>
                      <span className="muted small">{p.options[0].label}</span>
                    </div>
                    <span className="small">{formatINR(p.price)}</span>
                  </li>
                )
              })}
            </ul>
            <button className="btn btn-block" onClick={addAll}>Add setup to basket · {formatINR(price)}</button>
            <p className="small muted">Packed together in one cotton-wrapped box.</p>
          </div>
        </div>
      </section>
      <ContextSection title="Other rituals" exclude={s.slug} />
    </>
  )
}
