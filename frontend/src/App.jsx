// 1. Import React Router components
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

// 2. Import page components
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import ProjectDetails from './pages/ProjectDetails'
import './App.css'

// 2.1 Import ProtectedRoute component
import ProtectedRoute from './components/ProtectedRoute'

// 3. Configure application routes

export default function App() {
  return (
    <>
      <BrowserRouter>
        {/* <div>
          <h1>TaskAura</h1>
          <p>Where Intention Meets Action</p>
        </div> */}



        <Routes>

          {/* 3.1 Login page */}
          <Route path="/login" element={<Login />} />

          {/* 3.2 Registration page */}
          <Route path="/register" element={<Register />} />

          {/* 3.3 Protected Dashboard page */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          {/* 3.4 Protected Project Details page */}
          <Route
            path="/projects/:projectId"
            element={
              <ProtectedRoute>
                <ProjectDetails />
              </ProtectedRoute>
            }
          />
          {/* 3.5 Redirect the home page to Login */}
          <Route path="/" element={<Navigate to="/login" replace />} />

        </Routes>
      </BrowserRouter>

    </>
  )
}


