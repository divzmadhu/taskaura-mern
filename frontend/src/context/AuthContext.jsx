// 1. Import React Context and state hooks
import { createContext, useEffect, useState } from 'react'

// 2. Import the configured Axios API service
import API, { setUnauthorizedHandler } from '../services/api'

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

    // 4.3 Track whether the user's session has expired
    const [sessionExpired, setSessionExpired] = useState(false)

    // 4.4 Register a handler for expired authentication
    useEffect(() => {
        setUnauthorizedHandler(() => {

            // 4.4.1 Clear stored authentication information
            localStorage.removeItem('token')
            localStorage.removeItem('user')

            // 4.4.2 Update authentication state
            setToken(null)
            setUser(null)

            // 4.4.3 Activate the session-expired message
            setSessionExpired(true)
        })

        return () => setUnauthorizedHandler(null)
    }, [])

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
        setSessionExpired(false)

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
        setSessionExpired(false)
    }

    // 8. Provide authentication information to child components
    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                isAuthenticated: Boolean(token),
                sessionExpired,
                register,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}