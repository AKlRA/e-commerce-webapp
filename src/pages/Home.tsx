import { Link } from 'react-router-dom'
import Photo from '../components/Photo'
import { BuildSection, ContextSection, Features, Newsletter, ProductCard } from '../components/Sections'
import { StarIcon } from '../components/Icons'
import { getProduct, products } from '../data/products'

const CATEGORIES = [
  { name: 'Raw Wood', image: '/images/billet.webp', note: 'Billets and chips' },
  { name: 'Oils & Attars', image: '/images/diffuser.webp', note: 'Oils and diffusers' },
  { name: 'Incense', image: '/images/agarbatti.webp', note: 'Sticks and cones' },
  { name: 'Rituals', image: '/images/mala.webp', note: 'Malas and puja' },
]

export default function Home() {
  const featured = ['mysore-sandalwood-billet', 'sandalwood-essential-oil', 'sandalwood-japa-mala', 'carved-incense-box'].map((s) => getProduct(s)!)
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="label">Santalum album · Heartwood</p>
          <h1 className="display">Fragrance carved from the heart of the forest</h1>
          <p className="lede">
            Heirloom sandalwood, oils and hand-carved pieces from traditional artisan families. Legally sourced, finished
            by hand, made to be kept for a lifetime.
          </p>
          <div className="hero-ctas">
            <Link to="/shop" className="btn">Shop the collection</Link>
            <Link to="/gift-box" className="btn btn-outline">Build a gift box</Link>
          </div>
          <p className="hero-proof">
            <StarIcon width={14} aria-hidden /> 4.8 average from 2,100+ reviews
          </p>
        </div>
        <div className="hero-media">
          <Photo src="/images/oil.webp" alt="Amber bottle of sandalwood oil on a turned wooden stand" eager focus="50% 40%" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cat-grid">
            {CATEGORIES.map((c) => (
              <Link key={c.name} to={`/shop?category=${encodeURIComponent(c.name)}`} className="cat-tile">
                <div className="cat-media"><Photo src={c.image} alt="" /></div>
                <span className="cat-name">{c.name}</span>
                <span className="muted small">{c.note}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="h2">Most loved</h2>
            <Link to="/shop" className="text-link">Shop all {products.length} pieces</Link>
          </div>
          <div className="grid four">
            {featured.map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      <ContextSection />

      <section className="story">
        <div className="story-media"><Photo src="/images/logs.webp" alt="" /></div>
        <div className="container story-inner">
          <h2 className="h2">Thirty years in the growing. Nine days in the carving.</h2>
          <ol className="story-steps">
            <li><b>Harvest</b><span>Mature heartwood bought only at government auction, with lot numbers on file.</span></li>
            <li><b>Season</b><span>Billets rest for a full monsoon so the oils settle and the wood stops moving.</span></li>
            <li><b>Craft</b><span>Carved, turned, rolled or distilled by hand in small artisan workshops.</span></li>
            <li><b>Finish</b><span>Rubbed with beeswax and packed in cotton. No plastic, no lacquer.</span></li>
          </ol>
        </div>
      </section>

      <BuildSection />

      <Features />

      <section className="section">
        <div className="container quotes">
          {[
            ['The billet perfumes my entire cupboard. My grandmother had one exactly like it.', 'Mysore Sandalwood Billet'],
            ['The cleanest agarbatti I’ve burned. No headache, just a soft temple smell.', 'Hand-rolled Agarbatti'],
            ['Gifted the carved box at a wedding. Three people asked where it was from.', 'Carved Incense Box'],
          ].map(([q, a]) => (
            <figure key={a}>
              <div className="stars" role="img" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((i) => <StarIcon key={i} width={13} aria-hidden />)}</div>
              <blockquote>“{q}”</blockquote>
              <figcaption className="muted small">Verified buyer · {a}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Newsletter />
    </>
  )
}
