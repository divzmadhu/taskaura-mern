// 1. Import React Context hook
import { useContext } from 'react'

// 2. Import authentication context
import { AuthContext } from '../context/AuthContext'

// 3. Create the Dashboard page component
function Dashboard() {

    // 3.1 Access the logged-in user
    const { user, logout } = useContext(AuthContext)

    return (
        <div>
            <h1>TaskAura Dashboard</h1>

            {/* 3.2 Display the logged-in user's username */}
            <p>Welcome, {user?.username}!</p>

            {/* 3.3 Log out the current user */}
            <button onClick={logout}>Logout</button>
        </div>
    )
}

// 4. Export the Dashboard component
export default Dashboard
