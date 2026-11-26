import { Link } from 'react-router-dom'
import ProductArt from '../components/ProductArt'
import { BuildSection, ContextSection, Features, Newsletter, ProductCard } from '../components/Sections'
import { ArrowIcon, StarIcon } from '../components/Icons'
import { products, setups, getProduct, setupPrice, formatINR } from '../data/products'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Santalum album · Mysuru</p>
            <h1 className="display">
              Fragrance carved from the <em>heart</em> of the forest.
            </h1>
            <p className="lede">
              Heirloom sandalwood, oils and hand-carved pieces from Karnataka’s artisan families — legally sourced and
              made to be kept for a lifetime.
            </p>
            <div className="hero-ctas">
              <Link to="/shop" className="btn">Shop the collection</Link>
              <Link to="/gift-box" className="btn btn-ghost">Build a gift box</Link>
            </div>
            <div className="hero-proof">
              <span className="rating"><StarIcon width={14} /> 4.8 from 2,100+ reviews</span>
              <span className="muted">Free shipping over ₹2,500</span>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-tile big"><ProductArt kind="billet" /></div>
            <div className="hero-tile"><ProductArt kind="oil" /></div>
            <div className="hero-tile"><ProductArt kind="mala" /></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="h2">Our setups are inspired by rituals that last.</h2>
            <Link to="/rituals" className="link-arrow">All rituals <ArrowIcon width={16} /></Link>
          </div>
          <div className="setup-list">
            {setups.map((s) => {
              const { price, full } = setupPrice(s)
              return (
                <Link to={`/rituals/${s.slug}`} key={s.slug} className="setup-row">
                  <div>
                    <h3>{s.name}</h3>
                    <p className="muted">{s.description}</p>
                  </div>
                  <div>
                    <p className="eyebrow">Contains</p>
                    <p className="small">{s.items.map((i) => getProduct(i)!.name).join(', ')}</p>
                  </div>
                  <div className="setup-price">
                    <b>{formatINR(price)}</b>
                    <s className="muted">{formatINR(full)}</s>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="h2">Pieces</h2>
            <Link to="/shop" className="link-arrow">Shop all <ArrowIcon width={16} /></Link>
          </div>
          <div className="grid">
            {products.slice(0, 6).map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>

      <ContextSection />

      <BuildSection />

      <Features />

      <section className="story-band">
        <div className="container story-grid">
          <div>
            <p className="eyebrow light">From tree to treasure</p>
            <h2 className="h2">Thirty years in the growing. Nine days in the carving.</h2>
          </div>
          <ol className="story-steps">
            <li><b>Harvest</b><span>Mature heartwood bought only at government auction, with lot numbers on file.</span></li>
            <li><b>Season</b><span>Billets rest for a full monsoon so the oils settle and the wood stops moving.</span></li>
            <li><b>Craft</b><span>Carved, turned, rolled or distilled by hand in workshops around Mysuru.</span></li>
            <li><b>Finish</b><span>Rubbed with beeswax and packed in cotton — no plastic, no lacquer.</span></li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container testimonials">
          {[
            ['“The billet perfumes my entire cupboard. My grandmother had one exactly like it.”', 'Lakshmi R., Bengaluru'],
            ['“Cleanest agarbatti I’ve ever burned — no headache, just a soft temple smell.”', 'Arjun M., Pune'],
            ['“Gifted the carved box at a wedding. Three people asked where it was from.”', 'Fatima S., Hyderabad'],
          ].map(([q, a]) => (
            <figure key={a}>
              <blockquote>{q}</blockquote>
              <figcaption className="muted small">{a}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Newsletter />

      <section className="section center closing">
        <div className="container">
          <h2 className="display small">Add a little forest to your home.</h2>
          <p className="muted">Questions about sourcing or bulk orders? <a href="mailto:hello@nayanaa.in">hello@nayanaa.in</a></p>
        </div>
      </section>
    </>
  )
}
