import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token') || null)
  const [role, setRole] = useState(localStorage.getItem('role') || null)
  const [isFirstLogin, setIsFirstLoginFlag] = useState(localStorage.getItem('isFirstLogin') === 'true')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) setUser(JSON.parse(storedUser))
    setLoading(false)
  }, [])

  const getRegisteredUsers = () => {
    try {
      return JSON.parse(localStorage.getItem('registeredUsers') || '{}')
    } catch (err) {
      return {}
    }
  }

  const getRegisteredUser = (email) => {
    if (!email) return null
    const users = getRegisteredUsers()
    return users[email] || null
  }

  const saveRegisteredUser = (userData) => {
    if (!userData?.email) return
    const users = getRegisteredUsers()
    users[userData.email] = userData
    localStorage.setItem('registeredUsers', JSON.stringify(users))
  }

  const setFirstLogin = (value) => {
    setIsFirstLoginFlag(value)
    localStorage.setItem('isFirstLogin', value ? 'true' : 'false')
  }

  const login = (userData, userToken, userRole, firstLogin = false) => {
    setUser(userData)
    setToken(userToken)
    setRole(userRole)
    setFirstLogin(firstLogin)
    localStorage.setItem('token', userToken)
    localStorage.setItem('role', userRole)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    setRole(null)
    setFirstLogin(false)
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    localStorage.removeItem('user')
    localStorage.removeItem('isFirstLogin')
  }

  return (
    <AuthContext.Provider value={{ user, token, role, isFirstLogin, login, logout, setFirstLogin, saveRegisteredUser, getRegisteredUser, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
