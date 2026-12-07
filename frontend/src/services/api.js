// 1. Import Axios
import axios from 'axios'

// 2. Create a reusable Axios instance
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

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

// 4. Export the API instance
export default API
