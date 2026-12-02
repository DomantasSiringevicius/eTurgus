import { useEffect, useState } from 'react'
import { API_URL } from '../config.js'

function ShopsPage() {
  const [shops, setShops] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(`${API_URL}/api/shops`)
      .then((response) => response.json())
      .then((data) => setShops(data.items))
      .catch(() => setError('Nepavyko pasiekti API.'))
  }, [])

  return (
    <section>
      <h1>Parduotuvės</h1>
      {error && <p>{error}</p>}
      <ul>
        {shops.map((shop) => (
          <li key={shop.id}>{shop.name}</li>
        ))}
      </ul>
    </section>
  )
}

export default ShopsPage
