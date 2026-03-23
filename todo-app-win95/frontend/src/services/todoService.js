import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const getTodos = async () => {
  try {
    const response = await api.get('/todos/')
    return response.data
  } catch (error) {
    console.error('Error fetching todos:', error)
    throw error
  }
}

export const createTodo = async (todoData) => {
  try {
    const response = await api.post('/todos/', todoData)
    return response.data
  } catch (error) {
    console.error('Error creating todo:', error)
    throw error
  }
}

export const updateTodo = async (id, todoData) => {
  try {
    const response = await api.put(`/todos/${id}`, todoData)
    return response.data
  } catch (error) {
    console.error('Error updating todo:', error)
    throw error
  }
}

export const deleteTodo = async (id) => {
  try {
    await api.delete(`/todos/${id}`)
    return true
  } catch (error) {
    console.error('Error deleting todo:', error)
    throw error
  }
}

export const toggleTodo = async (id) => {
  try {
    const response = await api.patch(`/todos/${id}/toggle`)
    return response.data
  } catch (error) {
    console.error('Error toggling todo:', error)
    throw error
  }
}