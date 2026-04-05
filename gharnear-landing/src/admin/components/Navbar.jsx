import { useState } from "react"
import { useAuth } from "../../context/useAuth"

function Navbar() {
  const { user, logout } = useAuth()
  const [showDropdown, setShowDropdown] = useState(false)

  const handleLogout = () => {
    logout()
    window.location.href = "/admin-login"
  }

  const currentUser = user || { name: "Admin User", email: "admin@gharnear.com" }

  return (
    <nav className="admin-navbar">
      <div className="navbar-left">
        <h3>Welcome, {currentUser.name}</h3>
      </div>

      <div className="navbar-right">
        <div className="notification-bell">
          <span className="bell-icon">🔔</span>
          <span className="badge">3</span>
        </div>

        <div className="user-profile">
          <button 
            className="profile-btn"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <span className="avatar">{currentUser.name.charAt(0)}</span>
            <span className="dropdown-arrow">▼</span>
          </button>

          {showDropdown && (
            <div className="dropdown-menu">
              <a href="/admin/profile">Profile</a>
              <a href="/admin/settings">Settings</a>
              <button onClick={handleLogout} className="logout-btn">Logout</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
