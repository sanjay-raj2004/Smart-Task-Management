import React, { useState } from 'react'
import api from '../services/api'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function AuthForm(){
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const { login } = useAuth()

  const submit = async (e)=>{
    e.preventDefault(); setError(null)
    try{
      const res = mode === 'login' ? await api.auth.login(form) : await api.auth.register(form)
      login(res)
      navigate('/tasks')
    }catch(err){ setError(err.response?.data?.message || 'Server error') }
  }

  return (
    <div style={{maxWidth:480,margin:'1rem auto'}}>
      <h2>{mode==='login'?'Login':'Register'}</h2>
      <form onSubmit={submit}>
        {mode==='register' && (
          <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        )}
        <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
        <button type="submit">{mode==='login'?'Login':'Register'}</button>
      </form>
      {error && <div style={{color:'red'}}>{error}</div>}
      <button onClick={()=>setMode(mode==='login'?'register':'login')}>{mode==='login'?'Create account':'Have an account? Login'}</button>
    </div>
  )
}
