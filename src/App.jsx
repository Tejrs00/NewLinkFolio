import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

// Pages
import HomePage from './pages/HomePage'
import SignupPage from './pages/SignupPage'
import ProfileSetupPage from './pages/ProfileSetupPage'
import PortfolioPage from './pages/PortfolioPage'
import AlumniLinkPage from './pages/AlumniLinkPage'
import MessagingPage from './pages/MessagingPage'
import NotificationPage from './pages/NotificationPage'

// Components
import Header from './components/common/Header'
import Sidebar from './components/common/Sidebar'

// Context
import { AuthProvider } from './context/AuthContext'
import { ProfileProvider } from './context/ProfileContext'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userProfile, setUserProfile] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check authentication status
    const checkAuth = () => {
      try {
        const user = localStorage.getItem('linkfolioUser')
        const profile = localStorage.getItem('linkfolioProfile')
        
        if (user && profile) {
          setIsAuthenticated(true)
          setUserProfile(JSON.parse(profile))
        }
      } catch (error) {
        console.error('Error checking authentication:', error)
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900">Loading LinkFolio...</h2>
          <p className="text-gray-600">Please wait while we prepare your experience</p>
        </div>
      </div>
    )
  }

  return (
    <AuthProvider>
      <ProfileProvider>
        <Router>
          <div className="min-h-screen bg-white">
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#363636',
                  color: '#fff',
                },
                success: {
                  duration: 3000,
                  iconTheme: {
                    primary: '#10B981',
                    secondary: '#fff',
                  },
                },
                error: {
                  duration: 5000,
                  iconTheme: {
                    primary: '#EF4444',
                    secondary: '#fff',
                  },
                },
              }}
            />
            
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/signup" element={<SignupPage />} />
              
              {/* Protected Routes */}
              <Route path="/profile-setup" element={
                isAuthenticated ? <ProfileSetupPage /> : <Navigate to="/signup" />
              } />
              
              <Route path="/linkfolio" element={
                isAuthenticated ? (
                  <div className="flex">
                    <Sidebar />
                    <div className="flex-1">
                      <Header />
                      <div className="bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 min-h-screen">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                          <Routes>
                            <Route path="/" element={<PortfolioPage />} />
                            <Route path="/alumni" element={<AlumniLinkPage />} />
                            <Route path="/messaging" element={<MessagingPage />} />
                            <Route path="/notifications" element={<NotificationPage />} />
                          </Routes>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : <Navigate to="/signup" />
              } />
              
              {/* Catch all route */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </Router>
      </ProfileProvider>
    </AuthProvider>
  )
}

export default App
