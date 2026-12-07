// 1. Import React Context and state hooks
import { createContext, useState } from 'react'

// 2. Import the configured Axios API service
import API from '../services/api'

// 3. Create the authentication context
export const AuthContext = createContext()

// 4. Create the authentication provider
export const AuthProvider = ({ children }) => {

    // 4.1 Initialize the user from localStorage
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('user')
        return savedUser ? JSON.parse(savedUser) : null
    })

    // 4.2 Initialize the token from localStorage
    const [token, setToken] = useState(
        () => localStorage.getItem('token')
    )

    // 5. Register a new user
    const register = async (userData) => {
        const response = await API.post('/auth/register', userData)

        return response.data
    }

    // 6. Log in an existing user
    const login = async (loginData) => {
        const response = await API.post('/auth/login', loginData)

        const { token, user } = response.data

        // 6.1 Save authentication information
        localStorage.setItem('token', token)
        localStorage.setItem('user', JSON.stringify(user))

        // 6.2 Update authentication state
        setToken(token)
        setUser(user)

        return response.data
    }

    // 7. Log out the current user
    const logout = () => {

        // 7.1 Remove authentication information
        localStorage.removeItem('token')
        localStorage.removeItem('user')

        // 7.2 Reset authentication state
        setToken(null)
        setUser(null)
    }

    // 8. Provide authentication information to child components
    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                isAuthenticated: Boolean(token),
                register,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}