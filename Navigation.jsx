import { Link } from 'react-router-dom'
import '../App.css'

function Navigation() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-brand">
          <Link to="/">RESUME</Link>
        </div>
        <ul className="nav-links">
          <li>
            <Link to="/" className="nav-link">Home</Link>
          </li>
          <li>
            <Link to="/about" className="nav-link">About Me</Link>
          </li>
          <li>
            <Link to="/contact" className="nav-link">Form</Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navigation
