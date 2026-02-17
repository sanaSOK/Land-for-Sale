// Property Model
// Currently uses in-memory data. Replace with Mongoose schema when connecting to MongoDB.

import properties from '../data/properties.js'

// In-memory store (mutable copy)
let propertyStore = [...properties]
let nextId = Math.max(...propertyStore.map(p => p.id)) + 1

class Property {
  // Get all properties with optional filters
  static findAll({ type, status, featured, minPrice, maxPrice, search } = {}) {
    let results = [...propertyStore]

    if (type) {
      results = results.filter(p => p.type.toLowerCase() === type.toLowerCase())
    }
    if (status) {
      results = results.filter(p => p.status.toLowerCase() === status.toLowerCase())
    }
    if (featured !== undefined) {
      results = results.filter(p => p.featured === (featured === 'true' || featured === true))
    }
    if (minPrice) {
      results = results.filter(p => p.price >= Number(minPrice))
    }
    if (maxPrice) {
      results = results.filter(p => p.price <= Number(maxPrice))
    }
    if (search) {
      const term = search.toLowerCase()
      results = results.filter(p =>
        p.title.toLowerCase().includes(term) ||
        p.location.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term)
      )
    }

    return results
  }

  // Get a single property by ID
  static findById(id) {
    return propertyStore.find(p => p.id === Number(id)) || null
  }

  // Get featured properties
  static findFeatured() {
    return propertyStore.filter(p => p.featured)
  }

  // Get all unique property types
  static getTypes() {
    return [...new Set(propertyStore.map(p => p.type))]
  }

  // Create a new property
  static create(data) {
    const newProperty = {
      id: nextId++,
      ...data,
      yearListed: data.yearListed || new Date().getFullYear(),
    }
    propertyStore.push(newProperty)
    return newProperty
  }

  // Update a property
  static update(id, data) {
    const index = propertyStore.findIndex(p => p.id === Number(id))
    if (index === -1) return null
    propertyStore[index] = { ...propertyStore[index], ...data, id: Number(id) }
    return propertyStore[index]
  }

  // Delete a property
  static delete(id) {
    const index = propertyStore.findIndex(p => p.id === Number(id))
    if (index === -1) return false
    propertyStore.splice(index, 1)
    return true
  }
}

export default Property
