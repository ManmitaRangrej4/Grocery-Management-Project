import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function PrivateRoute({ children }) {
  const { token, loading } = useAuth()
  if (loading) return <div className="flex justify-center items-center h-screen text-primary text-xl">Loading...</div>
  return token ? children : <Navigate to="/login" />
}

export function VendorRoute({ children }) {
  const { token, role, loading } = useAuth()
  if (loading) return <div className="flex justify-center items-center h-screen text-primary text-xl">Loading...</div>
  if (!token) return <Navigate to="/login" />
  if (role !== 'vendor') return <Navigate to="/" />
  return children
}

export function CustomerRoute({ children }) {
  const { token, role, loading } = useAuth()
  if (loading) return <div className="flex justify-center items-center h-screen text-primary text-xl">Loading...</div>
  if (!token) return <Navigate to="/login" />
  if (role !== 'customer') return <Navigate to="/" />
  return children
}
