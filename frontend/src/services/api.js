// 1. Import Axios
import axios from 'axios'

// 2. Create a reusable Axios instance
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

// 2.1 Store the function that handles expired authentication
let unauthorizedHandler = null

// 2.2 Allow AuthContext to register the handler
export const setUnauthorizedHandler = (handler) => {
  unauthorizedHandler = handler
}

// 3. Add a request interceptor to attach the JWT
API.interceptors.request.use((config) => {

  // 3.1 Retrieve the token from localStorage
  const token = localStorage.getItem('token')

  // 3.2 Attach the token to the Authorization header
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

// 5. Add a response interceptor to handle authentication errors
API.interceptors.response.use(
  (response) => response,
  (error) => {

    // 5.1 Check the response status and request URL
    const status = error.response?.status
    const requestUrl = error.config?.url || ''

    // 5.2 Exclude login and registration requests
    const isAuthRequest =
      requestUrl.includes('/auth/login') ||
      requestUrl.includes('/auth/register')

    // 5.3 Detect an expired or invalid authentication token
    if (status === 401 && !isAuthRequest && unauthorizedHandler) {
      unauthorizedHandler()
    }

    // 5.4 Pass the error back to the calling component
    return Promise.reject(error)
  }
)

// 6. Export the API instance
export default API
