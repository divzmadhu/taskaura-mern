// 1. Import React Context hook
import { useContext } from 'react'

// 2. Import navigation hook
import { useNavigate } from 'react-router-dom'

// 3. Import authentication context
import { AuthContext } from '../context/AuthContext'

// 4. Create the session-expired overlay component
function SessionExpiredOverlay() {

    // 4.1 Get session information and logout function
    const { sessionExpired, logout } = useContext(AuthContext)

    // 4.2 Initialize navigation
    const navigate = useNavigate()

    // 4.3 Hide the overlay when the session is active
    if (!sessionExpired) {
        return null
    }

    // 4.4 Handle the login-again button
    const handleLoginAgain = () => {
        logout()
        navigate('/login')
    }

    return (
        <div className="session-expired-overlay">
            <div className="session-expired-modal">
                <h2>Your session has expired</h2>

                <p>
                    Your session has expired for security reasons.
                    Please log in again to continue using TaskAura.
                </p>

                <button onClick={handleLoginAgain}>
                    Log in again
                </button>
            </div>
        </div>
    )
}

// 5. Export the component
export default SessionExpiredOverlay