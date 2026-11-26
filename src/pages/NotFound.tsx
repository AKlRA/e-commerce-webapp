import { Link } from 'react-router-dom'
import { LeafMark } from '../components/Icons'

export default function NotFound() {
  return (
    <section className="section center">
      <div className="container empty">
        <LeafMark />
        <h1 className="h2">This path leads back into the forest.</h1>
        <p className="muted">The page you’re looking for doesn’t exist.</p>
        <Link to="/" className="btn">Return home</Link>
      </div>
    </section>
  )
}
