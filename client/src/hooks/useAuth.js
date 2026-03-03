import { useState, useEffect } from 'react'
import api from '../services/api'

export function useAuth(){
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')) } catch { return null }
  })

  useEffect(()=>{
    const token = localStorage.getItem('token')
    if (token) api.setToken(token)
  },[])

  const login = (data) => {
    localStorage.setItem('token', data.token)
    localStorage.setItem('user', JSON.stringify(data.user))
    api.setToken(data.token)
    setUser(data.user)
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    api.setToken(null)
    setUser(null)
  }

  return { user, login, logout }
}
