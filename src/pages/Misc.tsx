import { Link } from 'react-router-dom'
import Photo from '../components/Photo'
import { CheckIcon } from '../components/Icons'
import { Features, Newsletter, ProductCard } from '../components/Sections'
import { useStore } from '../context/StoreContext'
import { formatINR, getProduct, products } from '../data/products'
import { BRAND, BRAND_EMAIL } from '../brand'

export function OrderConfirmed() {
  const { lastOrder } = useStore()
  if (!lastOrder) {
    return (
      <section className="section">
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
        <span className="confirm-badge" aria-hidden="true"><CheckIcon width={26} height={26} /></span>
        <p className="label">Order {lastOrder.id}</p>
        <h1 className="display small">Thank you, {lastOrder.name.split(' ')[0]}</h1>
        <p className="lede">
          A confirmation is on its way to <b>{lastOrder.email}</b>. We’ll wrap your pieces in cotton and send tracking as
          soon as they leave the workshop.
        </p>
        <div className="summary confirm-summary">
          {lastOrder.lines.map((l) => {
            const p = getProduct(l.slug)!
            return (
              <div key={l.key} className="sum-line">
                <span className="sum-thumb"><Photo src={p.image} alt="" /><i>{l.qty}</i></span>
                <span className="sum-name">{p.name}<span className="muted small">{l.option}{l.note ? ` · ${l.note}` : ''}</span></span>
                <span>{formatINR(l.unitPrice * l.qty)}</span>
              </div>
            )
          })}
          <div className="row-between rule-top"><span>Delivery</span><span>{lastOrder.method}</span></div>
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
    <>
      <section className="page-head">
        <div className="container"><h1 className="display small">Wishlist</h1></div>
      </section>
      <section className="section tight">
        <div className="container">
          {items.length === 0 ? (
            <div className="empty">
              <p>Nothing saved yet. Tap the heart on any piece to keep it here.</p>
              <Link to="/shop" className="btn">Browse the shop</Link>
            </div>
          ) : (
            <div className="grid four">{items.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
          )}
        </div>
      </section>
    </>
  )
}

export function About() {
  return (
    <>
      <section className="section">
        <div className="container about-hero">
        <div className="about-copy">
          <p className="label">About</p>
          <h1 className="display">We keep an old fragrance honest</h1>
          <p className="lede">
            {BRAND} began in a small workshop where families had carved sandalwood for generations. As genuine
            Indian sandalwood became rare and fakes became common, we set out to sell only wood with a paper trail.
          </p>
        </div>
        <div className="about-media"><Photo src="/images/chips.webp" alt="Split heartwood showing the grain" eager /></div>
        </div>
      </section>
      <section className="section">
        <div className="container two-col">
          <p className="lede">
            Every billet, bead and drop of oil we sell is bought at government forest auctions.
          </p>
          <p className="muted">
            We work directly with carvers, incense rollers and distillers, pay above the cooperative rate, and print each
            maker’s name on the box. Our packaging is cotton, jute and recycled card: nothing that outlives the wood.
          </p>
        </div>
      </section>
      <Features />
      <section className="section" id="contact">
        <div className="container two-col">
          <div>
            <h2 className="h2">Contact</h2>
            <p className="muted">Workshop and pickup: your workshop address here</p>
            <p><a className="text-link" href={`mailto:${BRAND_EMAIL}`}>{BRAND_EMAIL}</a> · +91 00000 00000</p>
            <p className="muted small">Monday to Saturday, 10am–7pm IST. Bulk, temple and corporate gifting orders welcome.</p>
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
