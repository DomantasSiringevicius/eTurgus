import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="empty-state">
      <h1>Puslapis nerastas</h1>
      <p>Tokio puslapio nėra arba jis buvo perkeltas.</p>
      <Link to="/" className="button button--primary">
        Grįžti į pradžią
      </Link>
    </section>
  )
}

export default NotFoundPage
