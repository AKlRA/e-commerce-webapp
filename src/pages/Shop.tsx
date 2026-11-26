import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BuildSection, ProductCard, SetupCard } from '../components/Sections'
import { categories, formatINR, products, setups } from '../data/products'

type Sort = 'featured' | 'price-asc' | 'price-desc' | 'rating'
const MAX = 4000

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const view = params.get('view') ?? 'pieces'
  const cat = params.get('category')
  const [sort, setSort] = useState<Sort>('featured')
  const [maxPrice, setMaxPrice] = useState(MAX)

  const list = useMemo(() => {
    const r = products.filter((p) => (!cat || p.category === cat) && p.price <= maxPrice)
    if (sort === 'price-asc') r.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') r.sort((a, b) => b.price - a.price)
    if (sort === 'rating') r.sort((a, b) => b.rating - a.rating)
    return r
  }, [cat, sort, maxPrice])

  const setCat = (c: string | null) => setParams(c ? { category: c } : {}, { replace: true })
  const filtered = !!cat || maxPrice < MAX

  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1 className="display small">{view === 'collections' ? 'Collections' : cat ?? 'Shop all'}</h1>
          <div className="tabs-inline" role="tablist" aria-label="View">
            <button role="tab" aria-selected={view === 'pieces'} onClick={() => setParams({}, { replace: true })}>Pieces</button>
            <button role="tab" aria-selected={view === 'collections'} onClick={() => setParams({ view: 'collections' }, { replace: true })}>Collections</button>
          </div>
        </div>
      </section>

      {view === 'collections' ? (
        <section className="section tight">
          <div className="container setup-grid">
            {setups.map((s) => <SetupCard key={s.slug} s={s} />)}
          </div>
        </section>
      ) : (
        <section className="section tight">
          <div className="container shop-grid">
            <aside className="filters" aria-label="Filters">
              <fieldset>
                <legend className="label">Category</legend>
                <button className={!cat ? 'on' : ''} onClick={() => setCat(null)} aria-pressed={!cat}>All</button>
                {categories.map((c) => (
                  <button key={c} className={cat === c ? 'on' : ''} onClick={() => setCat(cat === c ? null : c)} aria-pressed={cat === c}>
                    {c}
                  </button>
                ))}
              </fieldset>
              <fieldset>
                <legend className="label">Price</legend>
                <label className="range">
                  <span className="small">Up to {formatINR(maxPrice)}</span>
                  <input type="range" min={300} max={MAX} step={50} value={maxPrice} onChange={(e) => setMaxPrice(+e.target.value)} />
                </label>
              </fieldset>
            </aside>

            <div className="shop-results">
              <div className="toolbar">
                <p className="muted small" aria-live="polite">{list.length} {list.length === 1 ? 'piece' : 'pieces'}</p>
                <label className="sort">
                  <span className="small muted">Sort</span>
                  <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price, low to high</option>
                    <option value="price-desc">Price, high to low</option>
                    <option value="rating">Top rated</option>
                  </select>
                </label>
              </div>
              <div className="grid three">
                {list.map((p) => <ProductCard key={p.slug} p={p} />)}
              </div>
              {list.length === 0 && (
                <div className="empty">
                  <p>No pieces match these filters.</p>
                  <button className="btn btn-outline" onClick={() => { setCat(null); setMaxPrice(MAX) }}>Clear filters</button>
                </div>
              )}
              {filtered && list.length > 0 && (
                <button className="text-link small clear" onClick={() => { setCat(null); setMaxPrice(MAX) }}>Clear filters</button>
              )}
            </div>
          </div>
        </section>
      )}
      <BuildSection />
    </>
  )
}
