import React, { useEffect, useState } from 'react'
import api from '../services/api'
import dayjs from 'dayjs'
import { Link } from 'react-router-dom'

export default function TaskList(){
  const [tasks, setTasks] = useState([])
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [q, setQ] = useState('')

  const fetch = async ()=>{
    try{
      const res = await api.tasks.list({ page, limit: 10, search: q })
      setTasks(res.tasks)
      setTotal(res.total)
    }catch(err){ console.error(err) }
  }

  useEffect(()=>{ fetch() },[page,q])

  const remove = async (id)=>{ if (!confirm('Delete task?')) return; await api.tasks.remove(id); fetch() }

  return (
    <div style={{maxWidth:900,margin:'1rem auto'}}>
      <div style={{display:'flex',justifyContent:'space-between'}}>
        <input placeholder="Search" value={q} onChange={e=>setQ(e.target.value)} />
        <Link to="/tasks/new"><button>New</button></Link>
      </div>
      <div style={{marginTop:12}}>
        {tasks.map(t=>{
          const overdue = t.dueDate && dayjs(t.dueDate).isBefore(dayjs()) && t.status!=='Completed'
          return (
            <div key={t._id} className={`task ${overdue? 'overdue' : ''} ${t.priority?.toLowerCase()}`}>
              <div style={{display:'flex',justifyContent:'space-between'}}>
                <strong>{t.title}</strong>
                <div>{t.status} • {t.priority}</div>
              </div>
              <div>{t.description}</div>
              <div style={{fontSize:12,color:'#6b7280'}}>Due: {t.dueDate ? dayjs(t.dueDate).format('YYYY-MM-DD') : '—'}</div>
              <div style={{marginTop:6}}>
                <button onClick={()=>remove(t._id)}>Delete</button>
              </div>
            </div>
          )
        })}
      </div>
      <div style={{marginTop:12}}>
        <button disabled={page<=1} onClick={()=>setPage(p=>p-1)}>Prev</button>
        <span style={{margin:'0 8px'}}>Page {page}</span>
        <button disabled={tasks.length===0} onClick={()=>setPage(p=>p+1)}>Next</button>
      </div>
    </div>
  )
}
