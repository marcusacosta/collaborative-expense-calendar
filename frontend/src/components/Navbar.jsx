import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = ({ onLogout, user }) => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-brand">
          <Link to="/dashboard" className="brand-link">
            💰 Expense Calendar
          </Link>
        </div>
        
        <div className="nav-menu">
          <Link to="/dashboard" className="nav-link">
            Dashboard
          </Link>
          <Link to="/expenses" className="nav-link">
            Expenses
          </Link>
          <Link to="/collaborators" className="nav-link">
            Collaborators
          </Link>
        </div>
        
        <div className="nav-user">
          <span className="user-name">
            {user ? user.fullName || user.username : 'User'}
          </span>
          <button onClick={onLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
