import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ProductArt from '../components/ProductArt'
import { LockIcon, PinIcon, TruckIcon } from '../components/Icons'
import { useStore } from '../context/StoreContext'
import { formatINR, getProduct } from '../data/products'

const STATES = ['Karnataka', 'Kerala', 'Tamil Nadu', 'Maharashtra', 'Delhi', 'Telangana', 'West Bengal', 'Gujarat', 'Other']
type Method = 'standard' | 'express' | 'pickup'
type Pay = 'upi' | 'card' | 'cod'

export default function Checkout() {
  const store = useStore()
  const { cart, subtotal, discount, discountCode, applyCode, removeCode, shippingFor, placeOrder } = store
  const navigate = useNavigate()
  const [mode, setMode] = useState<'ship' | 'pickup'>('ship')
  const [method, setMethod] = useState<Method>('standard')
  const [pay, setPay] = useState<Pay>('upi')
  const [code, setCode] = useState('')
  const [codeErr, setCodeErr] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [f, setF] = useState({
    email: '', news: true, first: '', last: '', address: '', apt: '', city: '', pin: '', state: 'Karnataka', phone: '',
    upi: '', card: '', exp: '', cvc: '', cardName: '',
  })
  const up = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value })

  const effMethod: Method = mode === 'pickup' ? 'pickup' : method
  const shipping = shippingFor(effMethod)
  const codFee = pay === 'cod' ? 50 : 0
  const total = subtotal - discount + shipping + codFee
  const gst = Math.round(total - total / 1.12)

  if (cart.length === 0) {
    return (
      <section className="section center">
        <div className="container empty">
          <h1 className="h2">Your basket is empty</h1>
          <Link to="/shop" className="btn">Browse the shop</Link>
        </div>
      </section>
    )
  }

  const validate = () => {
    const e: Record<string, string> = {}
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email'
    if (!f.first.trim()) e.first = 'Required'
    if (!f.last.trim()) e.last = 'Required'
    if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, '').slice(-10))) e.phone = 'Enter a 10-digit mobile number'
    if (mode === 'ship') {
      if (!f.address.trim()) e.address = 'Required'
      if (!f.city.trim()) e.city = 'Required'
      if (!/^\d{6}$/.test(f.pin)) e.pin = '6-digit PIN code'
    }
    if (pay === 'upi' && !/^[\w.-]+@[\w]+$/.test(f.upi)) e.upi = 'Enter a UPI ID like name@bank'
    if (pay === 'card') {
      if (f.card.replace(/\s/g, '').length < 15) e.card = 'Enter a valid card number'
      if (!/^\d{2}\s?\/\s?\d{2}$/.test(f.exp)) e.exp = 'MM / YY'
      if (!/^\d{3,4}$/.test(f.cvc)) e.cvc = '3–4 digits'
      if (!f.cardName.trim()) e.cardName = 'Required'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) {
      document.querySelector('.has-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    placeOrder({
      total,
      email: f.email,
      name: `${f.first} ${f.last}`,
      method: effMethod === 'pickup' ? 'Pickup · Mysuru workshop' : effMethod === 'express' ? 'Express · 1–2 days' : 'Standard · 4–6 days',
    })
    navigate('/order-confirmed')
  }

  const Field = ({ k, label, half, type = 'text', ...rest }: { k: keyof typeof f; label: string; half?: boolean; type?: string; inputMode?: 'numeric' | 'email' | 'tel'; maxLength?: number }) => (
    <label className={`float ${half ? 'half' : ''} ${errors[k] ? 'has-error' : ''}`}>
      <input type={type} placeholder=" " value={f[k] as string} onChange={up(k)} {...rest} />
      <span>{label}</span>
      {errors[k] && <em>{errors[k]}</em>}
    </label>
  )

  return (
    <div className="checkout">
      <form className="checkout-main" onSubmit={submit} noValidate>
        <p className="eyebrow center">Express checkout</p>
        <div className="express">
          <button type="button" className="btn btn-block dark" onClick={() => setPay('upi')}>Pay with UPI</button>
        </div>
        <div className="or"><span>OR</span></div>

        <div className="row-between"><h2 className="h3">Contact</h2><Link to="/about#contact" className="small link-muted">Need help?</Link></div>
        {Field({ k: 'email', label: 'Email', type: 'email', inputMode: 'email' })}
        <label className="check"><input type="checkbox" checked={f.news} onChange={(e) => setF({ ...f, news: e.target.checked })} /> Email me with harvest news and offers</label>

        <h2 className="h3">Delivery</h2>
        <div className="seg">
          <button type="button" className={mode === 'ship' ? 'on' : ''} onClick={() => setMode('ship')}><TruckIcon /> Ship</button>
          <button type="button" className={mode === 'pickup' ? 'on' : ''} onClick={() => setMode('pickup')}><PinIcon /> Pickup</button>
        </div>
        <div className="fields">
          {mode === 'ship' && (
            <label className="float select">
              <select value={f.state} onChange={up('state')}>{STATES.map((s) => <option key={s}>{s}</option>)}</select>
              <span>State</span>
            </label>
          )}
          {Field({ k: 'first', label: 'First name', half: true })}
          {Field({ k: 'last', label: 'Last name', half: true })}
          {mode === 'ship' ? (
            <>
              {Field({ k: 'address', label: 'Address' })}
              {Field({ k: 'apt', label: 'Apartment, landmark (optional)' })}
              {Field({ k: 'pin', label: 'PIN code', half: true, inputMode: 'numeric', maxLength: 6 })}
              {Field({ k: 'city', label: 'City', half: true })}
            </>
          ) : (
            <div className="pickup-card">
              <PinIcon />
              <div>
                <b>Nayanaa Workshop, Mysuru</b>
                <p className="small muted">12, Sayyaji Rao Road, Devaraja Mohalla · Mon–Sat, 10am–7pm · Usually ready in 24 hours</p>
              </div>
              <b>Free</b>
            </div>
          )}
          {Field({ k: 'phone', label: 'Mobile number', type: 'tel', inputMode: 'tel' })}
        </div>

        {mode === 'ship' && (
          <>
            <h2 className="h3">Shipping method</h2>
            <div className="radio-stack">
              {([
                ['standard', 'Standard', '4–6 business days'],
                ['express', 'Express', '1–2 business days'],
              ] as const).map(([m, t, d]) => (
                <label key={m} className={method === m ? 'on' : ''}>
                  <input type="radio" name="method" checked={method === m} onChange={() => setMethod(m)} />
                  <span><b>{t}</b><span className="muted small">{d}</span></span>
                  <b>{shippingFor(m) === 0 ? 'Free' : formatINR(shippingFor(m))}</b>
                </label>
              ))}
            </div>
          </>
        )}

        <h2 className="h3">Payment</h2>
        <p className="small muted">All transactions are secure and encrypted.</p>
        <div className="radio-stack pay">
          {([
            ['upi', 'UPI', 'GPay, PhonePe, Paytm'],
            ['card', 'Credit / debit card', 'Visa, Mastercard, RuPay'],
            ['cod', 'Cash on delivery', '+₹50 handling'],
          ] as const).map(([m, t, d]) => (
            <div key={m} className={`pay-opt ${pay === m ? 'on' : ''}`}>
              <label>
                <input type="radio" name="pay" checked={pay === m} onChange={() => setPay(m)} />
                <span><b>{t}</b><span className="muted small">{d}</span></span>
              </label>
              {pay === m && m === 'upi' && <div className="fields inset">{Field({ k: 'upi', label: 'UPI ID (name@bank)' })}</div>}
              {pay === m && m === 'card' && (
                <div className="fields inset">
                  {Field({ k: 'card', label: 'Card number', inputMode: 'numeric', maxLength: 19 })}
                  {Field({ k: 'exp', label: 'Expiry (MM / YY)', half: true, maxLength: 7 })}
                  {Field({ k: 'cvc', label: 'Security code', half: true, inputMode: 'numeric', maxLength: 4 })}
                  {Field({ k: 'cardName', label: 'Name on card' })}
                </div>
              )}
              {pay === m && m === 'cod' && <p className="small muted inset">Pay in cash or UPI when your parcel arrives.</p>}
            </div>
          ))}
        </div>

        <button className="btn btn-block big" type="submit"><LockIcon /> Place order · {formatINR(total)}</button>
        <p className="small muted center">This is a demo store — no payment is taken.</p>
      </form>

      <aside className="checkout-summary">
        <div className="summary-inner">
          {cart.map((l) => {
            const p = getProduct(l.slug)!
            return (
              <div key={l.key} className="sum-line">
                <span className="sum-thumb">
                  <ProductArt kind={p.art} tint={p.options.find((o) => o.label === l.option)?.tint} />
                  <i>{l.qty}</i>
                </span>
                <span className="sum-name">
                  {p.name}
                  <span className="muted small">{l.option}{l.note ? ` · ${l.note}` : ''}</span>
                </span>
                <span>{formatINR(l.unitPrice * l.qty)}</span>
              </div>
            )
          })}
          {discountCode ? (
            <div className="row-between code-applied">
              <span>Code <b>{discountCode}</b> applied</span>
              <button className="link-muted small" onClick={removeCode}>Remove</button>
            </div>
          ) : (
            <form
              className="inline-form"
              onSubmit={(e) => {
                e.preventDefault()
                setCodeErr(applyCode(code) ? '' : 'That code isn’t valid. Try NAYANAA10.')
              }}
            >
              <input className="input" placeholder="Discount code" value={code} onChange={(e) => setCode(e.target.value)} aria-label="Discount code" />
              <button className="btn btn-ghost" disabled={!code.trim()}>Apply</button>
            </form>
          )}
          {codeErr && <p className="error small">{codeErr}</p>}
          <div className="totals">
            <div className="row-between"><span>Subtotal</span><span>{formatINR(subtotal)}</span></div>
            {discount > 0 && <div className="row-between"><span>Discount</span><span>−{formatINR(discount)}</span></div>}
            <div className="row-between"><span>Shipping</span><span>{shipping === 0 ? 'Free' : formatINR(shipping)}</span></div>
            {codFee > 0 && <div className="row-between"><span>COD handling</span><span>{formatINR(codFee)}</span></div>}
            <div className="row-between total"><b>Total</b><span><span className="muted small">INR</span> <b>{formatINR(total)}</b></span></div>
            <p className="small muted">Including {formatINR(gst)} in GST</p>
          </div>
        </div>
      </aside>
    </div>
  )
}
