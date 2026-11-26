import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container empty">
        <p className="label">404</p>
        <h1 className="h2">This path leads back into the forest</h1>
        <p className="muted">The page you’re looking for doesn’t exist.</p>
        <Link to="/" className="btn">Return home</Link>
      </div>
    </section>
  )
}
