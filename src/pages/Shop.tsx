import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { BuildSection, ContextSection, ProductCard, SetupScene } from '../components/Sections'
import { categories, formatINR, products, setupPrice, setups } from '../data/products'

type Sort = 'featured' | 'price-asc' | 'price-desc' | 'rating'

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const view = params.get('view') ?? 'all'
  const cat = params.get('category')
  const [sort, setSort] = useState<Sort>('featured')
  const [maxPrice, setMaxPrice] = useState(4000)
  const [q, setQ] = useState('')

  const list = useMemo(() => {
    const r = products.filter(
      (p) =>
        (!cat || p.category === cat) &&
        p.price <= maxPrice &&
        (!q || (p.name + p.tagline).toLowerCase().includes(q.toLowerCase())),
    )
    if (sort === 'price-asc') r.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') r.sort((a, b) => b.price - a.price)
    if (sort === 'rating') r.sort((a, b) => b.rating - a.rating)
    return r
  }, [cat, sort, maxPrice, q])

  const set = (k: string, v: string | null) => {
    const next = new URLSearchParams(params)
    if (v) next.set(k, v)
    else next.delete(k)
    setParams(next, { replace: true })
  }

  return (
    <>
      <section className="section shop">
        <div className="container shop-grid">
          <aside className="shop-side">
            <div className="side-group">
              <button className={view === 'all' && !cat ? 'on' : ''} onClick={() => setParams({})}>All</button>
              <button className={view === 'collections' ? 'on' : ''} onClick={() => setParams({ view: 'collections' })}>Collections</button>
              <button className={view === 'pieces' ? 'on' : ''} onClick={() => setParams({ view: 'pieces' })}>Pieces</button>
            </div>
            {view !== 'collections' && (
              <>
                <div className="side-group">
                  <p className="eyebrow">Category</p>
                  {categories.map((c) => (
                    <button key={c} className={cat === c ? 'on' : ''} onClick={() => set('category', cat === c ? null : c)}>
                      {c}
                    </button>
                  ))}
                </div>
                <div className="side-group">
                  <p className="eyebrow">Max price · {formatINR(maxPrice)}</p>
                  <input type="range" min={300} max={4000} step={50} value={maxPrice} onChange={(e) => setMaxPrice(+e.target.value)} aria-label="Maximum price" />
                </div>
              </>
            )}
          </aside>

          <div>
            {view !== 'pieces' && (
              <>
                {view === 'collections' && <h1 className="h2 shop-title">Collections</h1>}
                <div className="grid collections-grid">
                  {setups.map((s) => (
                    <Link key={s.slug} to={`/rituals/${s.slug}`} className="card">
                      <div className="card-media"><SetupScene s={s} /></div>
                      <div className="card-body">
                        <span className="card-name">{s.name} setup</span>
                        <span className="card-price">{formatINR(setupPrice(s).price)}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}
            {view !== 'collections' && (
              <>
                <div className="shop-toolbar">
                  <h1 className="h2 shop-title">{cat ?? 'Pieces'} <span className="muted small">{list.length} items</span></h1>
                  <div className="toolbar-controls">
                    <input className="input slim" placeholder="Filter…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Filter products" />
                    <select className="input slim" value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort">
                      <option value="featured">Featured</option>
                      <option value="price-asc">Price: low to high</option>
                      <option value="price-desc">Price: high to low</option>
                      <option value="rating">Top rated</option>
                    </select>
                  </div>
                </div>
                <div className="grid">
                  {list.map((p) => (
                    <ProductCard key={p.slug} p={p} />
                  ))}
                </div>
                {list.length === 0 && (
                  <div className="empty">
                    <p>No pieces match these filters.</p>
                    <button className="pill-btn" onClick={() => { setParams({}); setMaxPrice(4000); setQ('') }}>Clear filters</button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>
      <ContextSection />
      <BuildSection />
    </>
  )
}
