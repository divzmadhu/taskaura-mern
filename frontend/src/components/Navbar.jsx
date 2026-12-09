// 1. Import React Context hook
import { useContext } from 'react'

// 2. Import React Router Link
import { Link, NavLink } from 'react-router-dom'

// 3. Import authentication context
import { AuthContext } from '../context/AuthContext'

// 3.1 Import TaskAura logo
import taskAuraLogo from '../images/TaskAura-logo2.png'

// 4. Create the Navbar component
function Navbar() {

    // 4.1 Access the logged-in user and logout function
    const { user, logout } = useContext(AuthContext)

    return (
        <nav className="navbar">

            {/* 4.2 TaskAura branding */}
            <Link to="/dashboard" className="navbar-brand">
                <img
                    src={taskAuraLogo}
                    alt="TaskAura logo"
                    className="navbar-logo"
                />

                <span>
                    Task<span className="aura-text">Aura</span>
                </span>
            </Link>

            {/* 4.3 Navigation links */}
            <div className="navbar-links">
                <NavLink to="/dashboard" end>
                    Dashboard
                </NavLink>

                <NavLink to="/projects">
                    My Projects
                </NavLink>
            </div>

            {/* 4.4 User information and logout */}
            <div className="navbar-user">
                <span>Welcome, {user?.username}!</span>
                <button onClick={logout} className="logout-button">
                    Logout
                </button>
            </div>

        </nav>
    )
}

// 5. Export Navbar component
export default Navbar