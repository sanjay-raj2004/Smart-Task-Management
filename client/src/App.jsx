import React from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import AuthForm from './components/AuthForm'
import TaskList from './components/TaskList'
import TaskForm from './components/TaskForm'
import Dashboard from './components/Dashboard'
import { useAuth } from './hooks/useAuth'

export default function App(){
  const { user, logout } = useAuth()
  return (
    <div className="app">
      <header>
        <h1>Smart Task Manager</h1>
        <nav>
          {user ? (
            <>
              <Link to="/tasks">Tasks</Link>
              <Link to="/dashboard">Dashboard</Link>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <Link to="/auth">Login / Register</Link>
          )}
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={user ? <Navigate to="/tasks"/> : <Navigate to="/auth"/>} />
          <Route path="/auth" element={<AuthForm/>} />
          <Route path="/tasks" element={<TaskList/>} />
          <Route path="/tasks/new" element={<TaskForm/>} />
          <Route path="/dashboard" element={<Dashboard/>} />
        </Routes>
      </main>
    </div>
  )
}
