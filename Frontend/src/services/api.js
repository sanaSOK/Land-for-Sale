// API Service — connects frontend to backend
const API_BASE = '/api'

/**
 * Generic fetch wrapper with error handling
 */
async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`

  const config = {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  }

  try {
    const response = await fetch(url, config)
    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong')
    }

    return data
  } catch (error) {
    console.error(`API Error [${endpoint}]:`, error.message)
    throw error
  }
}

// ==================== Properties ====================

export async function fetchProperties(filters = {}) {
  const params = new URLSearchParams()
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      params.append(key, value)
    }
  })
  const query = params.toString() ? `?${params.toString()}` : ''
  return request(`/properties${query}`)
}

export async function fetchFeaturedProperties() {
  return request('/properties/featured')
}

export async function fetchPropertyById(id) {
  return request(`/properties/${id}`)
}

export async function fetchPropertyTypes() {
  return request('/properties/types')
}

// ==================== Contact ====================

export async function submitContactForm(formData) {
  return request('/contact', {
    method: 'POST',
    body: JSON.stringify(formData),
  })
}

export default {
  fetchProperties,
  fetchFeaturedProperties,
  fetchPropertyById,
  fetchPropertyTypes,
  submitContactForm,
}
