import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section>
      <h1>Puslapis nerastas</h1>
      <Link to="/">Grįžti į pradžią</Link>
    </section>
  )
}

export default NotFoundPage
