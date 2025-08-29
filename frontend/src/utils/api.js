// TODO: Implement API utility functions
// This file will contain functions for making HTTP requests to the backend

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api'

// Generic API request function
export const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      // TODO: Add authentication headers
    },
    ...options
  }

  try {
    const response = await fetch(url, defaultOptions)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    return await response.json()
  } catch (error) {
    console.error('API request failed:', error)
    throw error
  }
}

// Authentication API calls
export const authAPI = {
  login: (credentials) => apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials)
  }),
  
  register: (userData) => apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData)
  }),
  
  logout: () => apiRequest('/auth/logout', {
    method: 'POST'
  }),
  
  getProfile: () => apiRequest('/auth/profile'),
  
  updateProfile: (profileData) => apiRequest('/auth/profile', {
    method: 'PUT',
    body: JSON.stringify(profileData)
  })
}

// Expenses API calls
export const expensesAPI = {
  getAll: (groupId) => apiRequest(`/expenses?group_id=${groupId}`),
  
  getById: (id) => apiRequest(`/expenses/${id}`),
  
  create: (expenseData) => apiRequest('/expenses', {
    method: 'POST',
    body: JSON.stringify(expenseData)
  }),
  
  update: (id, expenseData) => apiRequest(`/expenses/${id}`, {
    method: 'PUT',
    body: JSON.stringify(expenseData)
  }),
  
  delete: (id) => apiRequest(`/expenses/${id}`, {
    method: 'DELETE'
  }),
  
  getCategories: () => apiRequest('/expenses/categories')
}

// Groups API calls
export const groupsAPI = {
  getAll: () => apiRequest('/groups'),
  
  getById: (id) => apiRequest(`/groups/${id}`),
  
  create: (groupData) => apiRequest('/groups', {
    method: 'POST',
    body: JSON.stringify(groupData)
  }),
  
  update: (id, groupData) => apiRequest(`/groups/${id}`, {
    method: 'PUT',
    body: JSON.stringify(groupData)
  }),
  
  delete: (id) => apiRequest(`/groups/${id}`, {
    method: 'DELETE'
  }),
  
  getMembers: (id) => apiRequest(`/groups/${id}/members`),
  
  addMember: (groupId, memberData) => apiRequest(`/groups/${groupId}/members`, {
    method: 'POST',
    body: JSON.stringify(memberData)
  }),
  
  removeMember: (groupId, userId) => apiRequest(`/groups/${groupId}/members/${userId}`, {
    method: 'DELETE'
  })
}

// Settlements API calls
export const settlementsAPI = {
  getByGroup: (groupId) => apiRequest(`/settlements/${groupId}`),
  
  getSummary: (groupId) => apiRequest(`/settlements/${groupId}/summary`),
  
  markAsPaid: (settlementId) => apiRequest(`/settlements/${settlementId}/mark-paid`, {
    method: 'POST'
  }),
  
  optimize: (groupId) => apiRequest(`/settlements/${groupId}/optimize`, {
    method: 'POST'
  })
}
