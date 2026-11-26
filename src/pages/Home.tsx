import { Link } from 'react-router-dom'
import Photo from '../components/Photo'
import { BuildSection, ContextSection, Features, Newsletter, ProductCard } from '../components/Sections'
import { formatINR, getProduct, products, setupPrice, setups } from '../data/products'
import { BRAND, BRAND_EMAIL } from '../brand'

export default function Home() {
  return (
    <>
      <section className="hero">
        <Photo src="/images/diffuser.webp" alt="" eager focus="50% 60%" />
        <div className="hero-mark">
          <h1 className="hero-word">{BRAND}</h1>
          <p className="hero-tag">Add a little forest to your space</p>
        </div>
      </section>

      <section className="section">
        <div className="container launch">
          <div>
            <h2 className="h2">The new harvest is here.</h2>
            <p className="sub left">
              Heirloom sandalwood, oils and hand-carved pieces from traditional artisan families. Legally sourced, finished
              by hand, made to be kept for a lifetime. Carved pieces are made to order and ship in 5–7 days.
            </p>
          </div>
          <Link to="/shop" className="btn">Shop the collection</Link>
        </div>
      </section>

      <ContextSection />

      <section className="bleed">
        <Photo src="/images/logs.webp" alt="Stacked sandalwood logs showing their growth rings" focus="50% 50%" />
      </section>

      <section className="section">
        <div className="container">
          <p className="mono">Setups</p>
          <div className="setup-list">
            {setups.map((s) => {
              const { price } = setupPrice(s)
              return (
                <Link key={s.slug} to={`/rituals/${s.slug}`} className="setup-row">
                  <h3>{s.name} setup</h3>
                  <p className="muted">{s.description}</p>
                  <div>
                    <p className="mono">Contains</p>
                    <p className="small">{s.items.map((i) => getProduct(i)!.name).join(', ')}</p>
                  </div>
                  <b className="setup-price">{formatINR(price)}</b>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <BuildSection />

      <section className="bleed">
        <Photo src="/images/chips.webp" alt="Split sandalwood heartwood showing the grain" focus="50% 50%" />
      </section>

      <section className="section">
        <div className="container">
          <div className="row-between head-row">
            <h2 className="h2">Pieces</h2>
            <Link to="/shop" className="pill-link">See all</Link>
          </div>
          <div className="tile-grid">
            {products.slice(0, 6).map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      <Features />

      <Newsletter />

      <section className="section center closing">
        <div className="container">
          <h2 className="h1">Add a little forest to your home</h2>
          <p className="sub">Questions about sourcing or bulk orders? {BRAND_EMAIL}</p>
        </div>
      </section>
    </>
  )
}
