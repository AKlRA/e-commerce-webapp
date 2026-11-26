import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BuildSection, ContextSection, ProductCard, SetupCard } from '../components/Sections'
import { categories, products, setups } from '../data/products'

type Sort = 'featured' | 'price-asc' | 'price-desc' | 'rating'

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const view = params.get('view') ?? 'all'
  const cat = params.get('category')
  const [sort, setSort] = useState<Sort>('featured')

  const list = useMemo(() => {
    const r = products.filter((p) => !cat || p.category === cat)
    if (sort === 'price-asc') r.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') r.sort((a, b) => b.price - a.price)
    if (sort === 'rating') r.sort((a, b) => b.rating - a.rating)
    return r
  }, [cat, sort])

  const showCollections = view !== 'pieces' && !cat
  const showPieces = view !== 'collections'

  return (
    <>
      <section className="section shop">
        <div className="container shop-grid">
          <aside className="side" aria-label="Filters">
            <nav className="side-list">
              <button className={view === 'all' && !cat ? 'on' : ''} aria-pressed={view === 'all' && !cat} onClick={() => setParams({}, { replace: true })}>All</button>
              <button className={view === 'collections' ? 'on' : ''} aria-pressed={view === 'collections'} onClick={() => setParams({ view: 'collections' }, { replace: true })}>Collections</button>
              <button className={view === 'pieces' && !cat ? 'on' : ''} aria-pressed={view === 'pieces' && !cat} onClick={() => setParams({ view: 'pieces' }, { replace: true })}>Pieces</button>
            </nav>
            {showPieces && (
              <nav className="side-list">
                {categories.map((c) => (
                  <button key={c} className={cat === c ? 'on' : ''} aria-pressed={cat === c} onClick={() => setParams(cat === c ? { view: 'pieces' } : { view: 'pieces', category: c }, { replace: true })}>
                    {c}
                  </button>
                ))}
              </nav>
            )}
            {showPieces && (
              <label className="side-sort">
                <span className="mono">Sort</span>
                <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price, low to high</option>
                  <option value="price-desc">Price, high to low</option>
                  <option value="rating">Top rated</option>
                </select>
              </label>
            )}
          </aside>

          <div className="shop-main">
            {showCollections && (
              <div className="collections">
                {setups.map((s) => <SetupCard key={s.slug} s={s} />)}
              </div>
            )}
            {showPieces && (
              <>
                <div className="tile-grid">
                  {list.map((p) => <ProductCard key={p.slug} p={p} />)}
                </div>
                {list.length === 0 && (
                  <div className="empty">
                    <p>No pieces in this category yet.</p>
                    <button className="pill-link" onClick={() => setParams({}, { replace: true })}>Show all</button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>
      <ContextSection title="See it in context" />
      <BuildSection />
    </>
  )
}
