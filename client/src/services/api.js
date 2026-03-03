import axios from 'axios'

const API_URL = (import.meta.env.VITE_API_URL) || 'http://localhost:5000/api'

const instance = axios.create({ baseURL: API_URL, headers: { 'Content-Type': 'application/json' } })

const api = {
  setToken: (token) => {
    if (token) instance.defaults.headers.common['Authorization'] = `Bearer ${token}`
    else delete instance.defaults.headers.common['Authorization']
  },
  auth: {
    register: (payload) => instance.post('/auth/register', payload).then(r=>r.data),
    login: (payload) => instance.post('/auth/login', payload).then(r=>r.data)
  },
  tasks: {
    list: (params) => instance.get('/tasks', { params }).then(r=>r.data),
    create: (payload) => instance.post('/tasks', payload).then(r=>r.data),
    update: (id, payload) => instance.put(`/tasks/${id}`, payload).then(r=>r.data),
    remove: (id) => instance.delete(`/tasks/${id}`).then(r=>r.data),
    analytics: () => instance.get('/tasks/analytics/summary').then(r=>r.data)
  }
}

export default api
