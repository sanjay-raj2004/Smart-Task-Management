import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { Pie, Bar } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js'

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend)

export default function Dashboard(){
  const [summary, setSummary] = useState(null)

  useEffect(()=>{ api.tasks.analytics().then(setSummary).catch(console.error) },[])

  if (!summary) return <div>Loading...</div>

  const pieData = {
    labels: summary.byPriority.map(p=>p._id),
    datasets: [{ data: summary.byPriority.map(p=>p.count), backgroundColor: ['#10b981','#f59e0b','#ef4444'] }]
  }

  return (
    <div style={{maxWidth:900,margin:'1rem auto'}}>
      <h2>Analytics</h2>
      <div style={{display:'flex',gap:20}}>
        <div style={{flex:1}}>
          <h4>Priority Distribution</h4>
          <Pie data={pieData} />
        </div>
        <div style={{flex:1}}>
          <h4>Productivity</h4>
          <div>Completed: {summary.completed}</div>
          <div>Pending: {summary.pending}</div>
        </div>
      </div>
    </div>
  )
}
