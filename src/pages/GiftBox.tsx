import { useState } from 'react'
import Photo from '../components/Photo'
import { CheckIcon } from '../components/Icons'
import { useStore } from '../context/StoreContext'
import { formatINR, getProduct, products, ROSEWOOD, SANDAL, TEAK } from '../data/products'
import { BRAND } from '../brand'

const BOXES = [
  { id: 'small', label: 'Small', slots: 2, price: 250, desc: '2 pieces · 20 × 14 cm' },
  { id: 'classic', label: 'Classic', slots: 4, price: 450, desc: '4 pieces · 28 × 20 cm' },
  { id: 'grand', label: 'Grand', slots: 6, price: 750, desc: '6 pieces · 36 × 26 cm' },
]
const WOODS = [
  { label: 'Teak', tint: TEAK },
  { label: 'Rosewood', tint: ROSEWOOD },
  { label: 'Natural sandal', tint: SANDAL },
]
const STEPS = ['Box', 'Fill', 'Personalise']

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
    addToCart('carved-incense-box', 'Natural', 1, `${box.label} ${wood.label.toLowerCase()} gift box${engrave ? ` · engraved “${engrave}”` : ''}${message ? ' · with gift note' : ''}`, box.price + engraveFee)
    notify('Gift box added to basket')
    setDrawerOpen(true)
    setPicked([])
    setStep(0)
  }

  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1 className="display small">Build a gift box</h1>
          <p className="muted measure">Choose a hand-finished box, fill it with the pieces you love, and we’ll engrave the lid.</p>
        </div>
      </section>
      <section className="section tight">
        <div className="container builder">
          <div className="builder-main">
            <ol className="steps" aria-label="Steps">
              {STEPS.map((s, i) => (
                <li key={s} className={i === step ? 'on' : i < step ? 'done' : ''} aria-current={i === step ? 'step' : undefined}>
                  <button onClick={() => (i <= step || picked.length > 0 ? setStep(i) : null)} disabled={i > step && picked.length === 0}>
                    <span className="step-num">{i < step ? <CheckIcon width={12} /> : i + 1}</span> {s}
                  </button>
                </li>
              ))}
            </ol>

            {step === 0 && (
              <>
                <fieldset className="option-group">
                  <legend className="label">Size</legend>
                  <div className="option-cards">
                    {BOXES.map((b) => (
                      <button key={b.id} aria-pressed={b.id === box.id} className={`option-card ${b.id === box.id ? 'on' : ''}`} onClick={() => { setBox(b); setPicked((p) => p.slice(0, b.slots)) }}>
                        <b>{b.label}</b>
                        <span className="muted small">{b.desc}</span>
                        <span className="small">{formatINR(b.price)}</span>
                      </button>
                    ))}
                  </div>
                </fieldset>
                <fieldset className="option-group">
                  <legend className="label">Wood: <span className="muted">{wood.label}</span></legend>
                  <div className="chips">
                    {WOODS.map((w) => (
                      <button key={w.label} aria-pressed={w.label === wood.label} className={`chip ${w.label === wood.label ? 'on' : ''}`} onClick={() => setWood(w)}>
                        <span className="chip-dot" style={{ background: w.tint }} aria-hidden="true" /> {w.label}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <button className="btn" onClick={() => setStep(1)}>Next: fill your box</button>
              </>
            )}

            {step === 1 && (
              <>
                <p className="label">Choose up to {box.slots} pieces <span className="muted">({picked.length} of {box.slots})</span></p>
                <div className="pick-grid">
                  {products.filter((p) => p.slug !== 'carved-incense-box').map((p) => {
                    const on = picked.includes(p.slug)
                    const full = !on && picked.length >= box.slots
                    return (
                      <button key={p.slug} className={`pick ${on ? 'on' : ''}`} disabled={full} aria-pressed={on} onClick={() => toggle(p.slug)}>
                        <span className="pick-media"><Photo src={p.image} alt="" /></span>
                        <span className="pick-name">{p.name}</span>
                        <span className="small muted">{formatINR(p.price)}</span>
                        {on && <span className="pick-check" aria-hidden="true"><CheckIcon width={14} /></span>}
                      </button>
                    )
                  })}
                </div>
                <div className="row gap">
                  <button className="btn btn-outline" onClick={() => setStep(0)}>Back</button>
                  <button className="btn" disabled={!picked.length} onClick={() => setStep(2)}>Next: personalise</button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="field">
                  <label htmlFor="engrave" className="field-label">Engraving on the lid <span className="muted">(+₹300)</span></label>
                  <input id="engrave" className="input" maxLength={20} value={engrave} onChange={(e) => setEngrave(e.target.value)} aria-describedby="engrave-help" />
                  <p id="engrave-help" className="field-help">Up to 20 characters. {20 - engrave.length} left.</p>
                </div>
                <div className="field">
                  <label htmlFor="note" className="field-label">Gift note</label>
                  <textarea id="note" className="input" rows={4} maxLength={240} value={message} onChange={(e) => setMessage(e.target.value)} aria-describedby="note-help" />
                  <p id="note-help" className="field-help">Handwritten on seed paper and tucked inside.</p>
                </div>
                <div className="row gap">
                  <button className="btn btn-outline" onClick={() => setStep(1)}>Back</button>
                  <button className="btn" onClick={finish}>Add gift box · {formatINR(total)}</button>
                </div>
              </>
            )}
          </div>

          <aside className="builder-preview" aria-label="Your box">
            <div className="box-preview" style={{ ['--box' as string]: wood.tint }}>
              <div className="box-lid">{engrave || BRAND}</div>
              <div className="box-slots" style={{ gridTemplateColumns: `repeat(${box.slots === 6 ? 3 : 2}, 1fr)` }}>
                {Array.from({ length: box.slots }, (_, i) => {
                  const p = picked[i] ? getProduct(picked[i]) : null
                  return (
                    <div key={i} className="box-slot">
                      {p ? <Photo src={p.image} alt={p.name} /> : <span className="muted small">Empty</span>}
                    </div>
                  )
                })}
              </div>
            </div>
            <div className="summary">
              <div className="row-between"><span>{box.label} box, {wood.label.toLowerCase()}</span><span>{formatINR(box.price)}</span></div>
              {picked.map((i) => (
                <div key={i} className="row-between small"><span>{getProduct(i)!.name}</span><span>{formatINR(getProduct(i)!.price)}</span></div>
              ))}
              {engraveFee > 0 && <div className="row-between small"><span>Engraving</span><span>{formatINR(engraveFee)}</span></div>}
              <div className="row-between total-row"><b>Total</b><b>{formatINR(total)}</b></div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
