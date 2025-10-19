"use client"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"
import "./Navbar.css"

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            <span className="brand-icon">🏰</span>
            The Royal Atlantis
          </Link>

          {isAuthenticated ? (
            <div className="navbar-menu">
              <Link to="/dashboard" className="navbar-link">
                Dashboard
              </Link>
              <Link to="/rooms" className="navbar-link">
                Rooms
              </Link>
              <Link to="/reservations" className="navbar-link">
                Reservations
              </Link>
              <Link to="/services" className="navbar-link">
                Services
              </Link>
              <Link to="/payments" className="navbar-link">
                Payments
              </Link>
              <Link to="/recommendations" className="navbar-link">
                Recommendations
              </Link>
              <Link to="/profile" className="navbar-link">
                Profile
              </Link>

              <div className="navbar-user">
                <span className="user-greeting">Welcome, {user?.username || user?.email}</span>
                <button onClick={handleLogout} className="btn btn-logout">
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <div className="navbar-menu">
              <Link to="/login" className="btn btn-navbar-primary">
                Login
              </Link>
              <Link to="/register" className="btn btn-navbar-secondary">
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
