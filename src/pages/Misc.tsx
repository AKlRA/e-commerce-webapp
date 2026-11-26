import { Link } from 'react-router-dom'
import ProductArt from '../components/ProductArt'
import { CheckIcon, LeafMark } from '../components/Icons'
import { Features, Newsletter, ProductCard } from '../components/Sections'
import { useStore } from '../context/StoreContext'
import { formatINR, getProduct, products } from '../data/products'

export function OrderConfirmed() {
  const { lastOrder } = useStore()
  if (!lastOrder) {
    return (
      <section className="section center">
        <div className="container empty">
          <h1 className="h2">No recent order</h1>
          <Link to="/shop" className="btn">Browse the shop</Link>
        </div>
      </section>
    )
  }
  return (
    <section className="section">
      <div className="container confirm">
        <span className="confirm-badge"><CheckIcon width={28} height={28} /></span>
        <p className="eyebrow">Order {lastOrder.id}</p>
        <h1 className="display small">Thank you, {lastOrder.name.split(' ')[0]}.</h1>
        <p className="lede">
          A confirmation is on its way to <b>{lastOrder.email}</b>. We’ll wrap your pieces in cotton and send tracking
          once they leave Mysuru.
        </p>
        <div className="summary confirm-summary">
          {lastOrder.lines.map((l) => {
            const p = getProduct(l.slug)!
            return (
              <div key={l.key} className="sum-line">
                <span className="sum-thumb"><ProductArt kind={p.art} tint={p.options.find((o) => o.label === l.option)?.tint} /><i>{l.qty}</i></span>
                <span className="sum-name">{p.name}<span className="muted small">{l.option}{l.note ? ` · ${l.note}` : ''}</span></span>
                <span>{formatINR(l.unitPrice * l.qty)}</span>
              </div>
            )
          })}
          <hr />
          <div className="row-between"><span>Delivery</span><span>{lastOrder.method}</span></div>
          <div className="row-between"><b>Total paid</b><b>{formatINR(lastOrder.total)}</b></div>
        </div>
        <Link to="/shop" className="btn">Continue shopping</Link>
      </div>
    </section>
  )
}

export function Wishlist() {
  const { wishlist } = useStore()
  const items = wishlist.map(getProduct).filter(Boolean) as typeof products
  return (
    <section className="section">
      <div className="container">
        <h1 className="display small">Wishlist</h1>
        {items.length === 0 ? (
          <div className="empty">
            <LeafMark />
            <p>Nothing saved yet. Tap the heart on any piece to keep it here.</p>
            <Link to="/shop" className="btn">Browse the shop</Link>
          </div>
        ) : (
          <div className="grid">{items.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
        )}
      </div>
    </section>
  )
}

export function About() {
  return (
    <>
      <section className="section">
        <div className="container about-hero">
          <p className="eyebrow">About Nayanaa</p>
          <h1 className="display">We keep an old fragrance honest.</h1>
          <div className="about-cols">
            <p className="lede">
              Nayanaa began in a small Mysuru workshop where three families had carved sandalwood for generations. As
              genuine Santalum album became rare — and fakes became common — we set out to build a store that only sells
              wood with a paper trail.
            </p>
            <p className="muted">
              Every billet, bead and drop of oil we sell is bought at Karnataka Forest Department auctions. We work
              directly with carvers, incense rollers and distillers, pay above the cooperative rate, and print each
              maker’s name on the box. Our packaging is cotton, jute and recycled card — nothing that outlives the wood.
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container about-tiles">
          {products.slice(0, 4).map((p) => (
            <div key={p.slug} className="hero-tile"><ProductArt kind={p.art} tint={p.options[0].tint} /></div>
          ))}
        </div>
      </section>
      <Features />
      <section className="section" id="contact">
        <div className="container two-col">
          <div>
            <h2 className="h2">Contact</h2>
            <p className="muted">Workshop & pickup: 12, Sayyaji Rao Road, Devaraja Mohalla, Mysuru 570001</p>
            <p><a href="mailto:hello@nayanaa.in">hello@nayanaa.in</a> · +91 98450 00000</p>
            <p className="muted small">Mon–Sat, 10am–7pm IST. Bulk, temple and corporate gifting orders welcome.</p>
          </div>
          <div id="policies">
            <h2 className="h2">Policies</h2>
            <p className="muted small"><b>Returns.</b> 14 days on unused items in original packaging. Engraved and made-to-order pieces are final sale.</p>
            <p className="muted small"><b>Privacy.</b> We only use your details to fulfil orders and, if you opt in, to send our newsletter. We never sell data.</p>
            <p className="muted small"><b>Sourcing.</b> Sandalwood is a protected species in India. We trade only in legally auctioned wood and can share lot documentation on request.</p>
          </div>
        </div>
      </section>
      <Newsletter />
    </>
  )
}
