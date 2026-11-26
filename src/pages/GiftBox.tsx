import { useState } from 'react'
import ProductArt from '../components/ProductArt'
import { CheckIcon } from '../components/Icons'
import { useStore } from '../context/StoreContext'
import { formatINR, getProduct, products, SANDAL, TEAK, ROSEWOOD } from '../data/products'

const BOXES = [
  { id: 'small', label: 'Small', slots: 2, price: 250, desc: 'Two pieces · 20 × 14 cm' },
  { id: 'classic', label: 'Classic', slots: 4, price: 450, desc: 'Four pieces · 28 × 20 cm' },
  { id: 'grand', label: 'Grand', slots: 6, price: 750, desc: 'Six pieces · 36 × 26 cm' },
]
const WOODS = [
  { label: 'Teak', tint: TEAK },
  { label: 'Rosewood', tint: ROSEWOOD },
  { label: 'Sandal-stained', tint: SANDAL },
]

export default function GiftBox() {
  const { addToCart, setDrawerOpen, notify } = useStore()
  const [step, setStep] = useState(0)
  const [box, setBox] = useState(BOXES[1])
  const [wood, setWood] = useState(WOODS[0])
  const [picked, setPicked] = useState<string[]>([])
  const [message, setMessage] = useState('')
  const [engrave, setEngrave] = useState('')

  const toggle = (slug: string) =>
    setPicked((p) => (p.includes(slug) ? p.filter((x) => x !== slug) : p.length < box.slots ? [...p, slug] : p))
  const itemsTotal = picked.reduce((s, i) => s + getProduct(i)!.price, 0)
  const engraveFee = engrave.trim() ? 300 : 0
  const total = itemsTotal + box.price + engraveFee

  const finish = () => {
    const note = `Gift box (${box.label}, ${wood.label})`
    picked.forEach((i) => addToCart(i, getProduct(i)!.options[0].label, 1, note))
    // the box itself is represented by the carved box product line with a custom price
    addToCart('carved-jewellery-box', 'Teak', 1, `${box.label} gift box${engrave ? ` · engraved “${engrave}”` : ''}${message ? ' · with gift note' : ''}`, box.price + engraveFee)
    notify('Gift box added to basket')
    setDrawerOpen(true)
    setPicked([])
    setStep(0)
  }

  const steps = ['Box', 'Fill', 'Personalise']

  return (
    <section className="section">
      <div className="container builder">
        <div className="builder-main">
          <p className="eyebrow">Configurator</p>
          <h1 className="display small">Build a gift box</h1>
          <ol className="stepper-nav">
            {steps.map((s, i) => (
              <li key={s} className={i === step ? 'on' : i < step ? 'done' : ''}>
                <button onClick={() => (i === 0 || picked.length > 0 || i < step ? setStep(i) : null)}>
                  <span>{i < step ? <CheckIcon width={12} /> : i + 1}</span> {s}
                </button>
              </li>
            ))}
          </ol>

          {step === 0 && (
            <>
              <p className="label">Size</p>
              <div className="option-cards">
                {BOXES.map((b) => (
                  <button key={b.id} className={`option-card ${b.id === box.id ? 'on' : ''}`} onClick={() => { setBox(b); setPicked((p) => p.slice(0, b.slots)) }}>
                    <b>{b.label}</b>
                    <span className="muted small">{b.desc}</span>
                    <span className="small">{formatINR(b.price)}</span>
                  </button>
                ))}
              </div>
              <p className="label">Wood</p>
              <div className="chips">
                {WOODS.map((w) => (
                  <button key={w.label} className={`chip ${w.label === wood.label ? 'on' : ''}`} onClick={() => setWood(w)}>
                    <span className="chip-dot" style={{ background: w.tint }} /> {w.label}
                  </button>
                ))}
              </div>
              <button className="btn" onClick={() => setStep(1)}>Next: fill your box</button>
            </>
          )}

          {step === 1 && (
            <>
              <p className="label">Choose up to {box.slots} pieces <span className="muted">({picked.length}/{box.slots})</span></p>
              <div className="pick-grid">
                {products.filter((p) => p.slug !== 'carved-jewellery-box').map((p) => {
                  const on = picked.includes(p.slug)
                  const full = !on && picked.length >= box.slots
                  return (
                    <button key={p.slug} className={`pick ${on ? 'on' : ''}`} disabled={full} onClick={() => toggle(p.slug)}>
                      <ProductArt kind={p.art} tint={p.options[0].tint} />
                      <span className="pick-name">{p.name}</span>
                      <span className="small muted">{formatINR(p.price)}</span>
                      {on && <span className="pick-check"><CheckIcon width={14} /></span>}
                    </button>
                  )
                })}
              </div>
              <div className="row gap">
                <button className="btn btn-ghost" onClick={() => setStep(0)}>Back</button>
                <button className="btn" disabled={!picked.length} onClick={() => setStep(2)}>Next: personalise</button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <label className="field">
                <span className="label">Engraving on lid <span className="muted">(+₹300, max 20 chars)</span></span>
                <input className="input" maxLength={20} value={engrave} onChange={(e) => setEngrave(e.target.value)} placeholder="e.g. Amma & Appa" />
              </label>
              <label className="field">
                <span className="label">Gift note</span>
                <textarea className="input" rows={4} maxLength={240} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Handwritten on seed paper…" />
              </label>
              <div className="row gap">
                <button className="btn btn-ghost" onClick={() => setStep(1)}>Back</button>
                <button className="btn" onClick={finish}>Add gift box · {formatINR(total)}</button>
              </div>
            </>
          )}
        </div>

        <aside className="builder-preview">
          <div className="box-preview" style={{ ['--box' as string]: wood.tint }}>
            <div className="box-lid">{engrave || 'SANTALUM'}</div>
            <div className="box-slots" style={{ gridTemplateColumns: `repeat(${box.slots > 2 ? (box.slots === 4 ? 2 : 3) : 2}, 1fr)` }}>
              {Array.from({ length: box.slots }, (_, i) => {
                const p = picked[i] ? getProduct(picked[i]) : null
                return <div key={i} className="box-slot">{p ? <ProductArt kind={p.art} tint={p.options[0].tint} bg={false} /> : <span>+</span>}</div>
              })}
            </div>
          </div>
          <div className="summary">
            <div className="row-between"><span>{box.label} box · {wood.label}</span><span>{formatINR(box.price)}</span></div>
            {picked.map((i) => (
              <div key={i} className="row-between small"><span>{getProduct(i)!.name}</span><span>{formatINR(getProduct(i)!.price)}</span></div>
            ))}
            {engraveFee > 0 && <div className="row-between small"><span>Engraving</span><span>{formatINR(engraveFee)}</span></div>}
            <hr />
            <div className="row-between"><b>Total</b><b>{formatINR(total)}</b></div>
            {message && <p className="small muted gift-msg">“{message}”</p>}
          </div>
        </aside>
      </div>
    </section>
  )
}
