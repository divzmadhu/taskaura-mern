// 1. Import React hooks
import { useContext, useState } from 'react'

// 2. Import React Router navigation
import { Link, useNavigate, useLocation } from 'react-router-dom'

// 3. Import authentication context
import { AuthContext } from '../context/AuthContext'

// 4. Create the Login page component
function Login() {
    // 4.1 Access the login function from AuthContext
    const { login } = useContext(AuthContext)

    // 4.2 Initialize navigation
    const navigate = useNavigate()

    // 4.3 Access the registration success message
    const location = useLocation()
    const successMessage = location.state?.message

    // 4.4 Manage form input values
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })

    // 4.5 Manage loading state
    const [loading, setLoading] = useState(false)

    // 4.6 Manage error messages
    const [error, setError] = useState('')

    // 4.7 Handle login form submission
    const handleSubmit = async (e) => {
        e.preventDefault()

        // 4.7.1 Clear previous errors
        setError('')

        // 4.7.2 Start loading state
        setLoading(true)

        try {
            // 4.7.3 Send login credentials to the backend
            await login(formData)

            // 4.7.4 Redirect to Dashboard after successful login
            navigate('/dashboard')

        } catch (err) {
            // 4.7.5 Display backend error message
            setError(
                err.response?.data?.message || 'Login failed. Please try again.'
            )
        } finally {
            // 4.7.6 Stop loading state
            setLoading(false)
        }
    }

    return (
        <div>
            <h1>Login to TaskAura</h1>
            {/* 4.10 Display registration success message */}
            {successMessage && (
                <p role="status">{successMessage}</p>
            )}

            {/* 4.8 Login form */}
            <form onSubmit={handleSubmit}>
                {/* 4.8.1 Email input */}
                <div>
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                email: e.target.value
                            })
                        }
                        required
                    />
                </div>
                {/* 4.8.2 Password input */}
                <div>
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                password: e.target.value
                            })
                        }
                        required
                    />
                </div>

                {/* 4.8.3 Display login errors */}
                {error && <p role="alert">{error}</p>}

                {/* 4.8.4 Submit button */}
                <button type="submit" disabled={loading}>
                    {loading ? 'Logging in...' : 'Login'}
                </button>
            </form>

            {/* 4.9 Registration link */}
            <p>
                Don't have an account? <Link to="/register">Register here</Link>
            </p>
        </div>
    )
}

// 5. Export the Login component
export default Login