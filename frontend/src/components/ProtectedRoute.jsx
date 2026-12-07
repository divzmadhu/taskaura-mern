// 1. Import React Context hook
import { useContext } from 'react'

// 2. Import React Router Navigate
import { Navigate } from 'react-router-dom'

// 3. Import authentication context
import { AuthContext } from '../context/AuthContext'

// 4. Create the ProtectedRoute component
function ProtectedRoute({ children }) {

    // 4.1 Access authentication status
    const { isAuthenticated } = useContext(AuthContext)

    // 4.2 Redirect unauthenticated users to Login
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    // 4.3 Render the protected page
    return children
}

// 5. Export the ProtectedRoute component
export default ProtectedRoute