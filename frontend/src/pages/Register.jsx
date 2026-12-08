// 1. Import React hooks
import { useContext, useState } from 'react'

// 2. Import React Router navigation
import { Link, useNavigate } from 'react-router-dom'

// 3. Import authentication context
import { AuthContext } from '../context/AuthContext'

// 3.1 Import TaskAura logo
import taskAuraLogo from '../images/TaskAura-logo2.png'

// 4. Create the Register page component
function Register() {

    // 4.1 Access the register function from AuthContext
    const { register } = useContext(AuthContext)

    // 4.2 Initialize navigation
    const navigate = useNavigate()

    // 4.3 Manage form input values
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    })

    // 4.4 Manage loading state
    const [loading, setLoading] = useState(false)

    // 4.5 Manage error messages
    const [error, setError] = useState('')

    // 4.6 Handle registration form submission
    const handleSubmit = async (e) => {
        e.preventDefault()

        // 4.6.1 Clear previous errors
        setError('')

        // 4.6.2 Start loading state
        setLoading(true)

        try {
            // 4.6.3 Send registration details to the backend
            await register(formData)

            // 4.6.4 Redirect to Login with a success message
            navigate('/login', {
                state: {
                    message: 'Registration successful! Please log in with your new account.'
                }
            })

        } catch (err) {
            // 4.6.5 Display backend error message
            setError(
                err.response?.data?.message || 'Registration failed. Please try again.'
            )
        } finally {
            // 4.6.6 Stop loading state
            setLoading(false)
        }
    }

    return (
        <div className="login-page">

            {/* 4.7 TaskAura branding */}
            <div className="login-brand">
                <img
                    src={taskAuraLogo}
                    alt="TaskAura logo"
                    className="login-logo"
                />

                <div className="login-brand-text">
                    <h1>
                        Task<span className="aura-text">Aura</span>
                    </h1>
                    <p>Where Intention Meets Action</p>
                </div>
            </div>

            {/* 4.8 Registration card */}
            <div className="login-card">
                <h2>Create Your Account</h2>

                <form onSubmit={handleSubmit} className="login-form">

                    {/* 4.8.1 Username input */}
                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            value={formData.username}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    username: e.target.value
                                })
                            }
                            required
                        />
                    </div>

                    {/* 4.8.2 Email input */}
                    <div className="form-group">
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

                    {/* 4.8.3 Password input */}
                    <div className="form-group">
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
                            minLength={8}
                            required
                        />
                    </div>

                    {/* 4.8.4 Display registration errors */}
                    {error && <p role="alert">{error}</p>}

                    {/* 4.8.5 Submit button */}
                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? 'Registering...' : 'Register'}
                    </button>
                </form>

                {/* 4.9 Login link */}
                <p className="register-prompt">
                    Already have an account? <Link to="/login">Login here</Link>
                </p>
            </div>
        </div>
    )
}

// 5. Export the Register component
export default Register