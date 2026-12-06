import { Link } from 'react-router-dom'

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <p className="site-footer__brand">eTurgus</p>
          <p>Vietinių ūkininkų ir amatininkų prekyvietė.</p>
        </div>

        <ul className="site-footer__links">
          <li>
            <Link to="/">Parduotuvės</Link>
          </li>
          <li>
            <Link to="/register">Tapk pardavėju</Link>
          </li>
        </ul>

        <p>© {currentYear} eTurgus</p>
      </div>
    </footer>
  )
}

export default Footer
