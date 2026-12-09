// 1. Import React Router components
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

// 2. Import page components
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import ProjectDetails from './pages/ProjectDetails'

// 2.1 Import ProtectedRoute component
import ProtectedRoute from './components/ProtectedRoute'

// 2.2 Import Projects page component
import Projects from './pages/Projects'

// 2.3 Import session-expired overlay component
import SessionExpiredOverlay from './components/SessionExpiredOverlay'

// 2.5 Import All Projects page component
import AllProjects from './pages/AllProjects'

// 2.4 Import application styles
import './App.css'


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

          {/* 3.4 Protected My Projects page */}
          <Route
            path="/projects"
            element={
              <ProtectedRoute>
                <Projects />
              </ProtectedRoute>
            }
          />

          {/* 3.5 Protected Project Details page */}
          <Route
            path="/projects/:projectId"
            element={
              <ProtectedRoute>
                <ProjectDetails />
              </ProtectedRoute>
            }
          />

          {/* 3.5.1 Protected All Projects page */}
          <Route
            path="/all-projects"
            element={
              <ProtectedRoute>
                <AllProjects />
              </ProtectedRoute>
            }
          />
          {/* 3.6 Redirect the home page to Login */}
          <Route path="/" element={<Navigate to="/login" replace />} />

        </Routes>
        {/* 4. Display the session-expired overlay */}
        <SessionExpiredOverlay />
      </BrowserRouter>

    </>
  )
}


