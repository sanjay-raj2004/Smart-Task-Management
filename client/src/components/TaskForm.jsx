import React, { useState } from 'react'
import api from '../services/api'
import { useNavigate } from 'react-router-dom'

export default function TaskForm(){
  const [form, setForm] = useState({ title:'', description:'', dueDate:'', priority:'' })
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const submit = async (e)=>{
    e.preventDefault(); setError(null)
    try{
      await api.tasks.create(form)
      navigate('/tasks')
    }catch(err){ setError(err.response?.data?.message || 'Server error') }
  }

  return (
    <div style={{maxWidth:640,margin:'1rem auto'}}>
      <h2>New Task</h2>
      <form onSubmit={submit}>
        <input placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required />
        <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
        <input type="date" value={form.dueDate} onChange={e=>setForm({...form,dueDate:e.target.value})} />
        <select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}>
          <option value="">Auto</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <button type="submit">Create</button>
      </form>
      {error && <div style={{color:'red'}}>{error}</div>}
    </div>
  )
}
