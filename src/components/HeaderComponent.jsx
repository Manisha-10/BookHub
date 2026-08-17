import {Link, useNavigate} from 'react-router-dom'
import './HeaderComponent.css'

function HeaderComponent() {
  const navigate = useNavigate()

  const logoutUser = () => {
    document.cookie = 'jwt_token=; Max-Age=0'
    navigate('/login')
  }

  return (
    <header className="header">
      <Link to="/" className="logo-link">
        <h1 className="logo">Book Hub</h1>
      </Link>

      <nav className="nav-links">
        <Link to="/" className="nav-link">
          Home
        </Link>

        <Link to="/shelf" className="nav-link">
          Bookshelves
        </Link>

        <button
          type="button"
          className="logout-button"
          onClick={logoutUser}
        >
          Logout
        </button>
      </nav>
    </header>
  )
}

export default HeaderComponent