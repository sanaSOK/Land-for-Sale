import Property from '../models/Property.js'

// @desc    Get all properties (with filters & search)
// @route   GET /api/properties
export const getProperties = (req, res) => {
  try {
    const filters = req.query
    const properties = Property.findAll(filters)

    res.json({
      success: true,
      count: properties.length,
      data: properties,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// @desc    Get featured properties
// @route   GET /api/properties/featured
export const getFeaturedProperties = (req, res) => {
  try {
    const properties = Property.findFeatured()

    res.json({
      success: true,
      count: properties.length,
      data: properties,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// @desc    Get all property types
// @route   GET /api/properties/types
export const getPropertyTypes = (req, res) => {
  try {
    const types = Property.getTypes()

    res.json({
      success: true,
      data: types,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// @desc    Get single property by ID
// @route   GET /api/properties/:id
export const getPropertyById = (req, res) => {
  try {
    const property = Property.findById(req.params.id)

    if (!property) {
      return res.status(404).json({ success: false, message: 'Property not found' })
    }

    res.json({
      success: true,
      data: property,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// @desc    Create a new property
// @route   POST /api/properties
export const createProperty = (req, res) => {
  try {
    const property = Property.create(req.body)

    res.status(201).json({
      success: true,
      data: property,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// @desc    Update a property
// @route   PUT /api/properties/:id
export const updateProperty = (req, res) => {
  try {
    const property = Property.update(req.params.id, req.body)

    if (!property) {
      return res.status(404).json({ success: false, message: 'Property not found' })
    }

    res.json({
      success: true,
      data: property,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// @desc    Delete a property
// @route   DELETE /api/properties/:id
export const deleteProperty = (req, res) => {
  try {
    const property = Property.delete(req.params.id)

    if (!property) {
      return res.status(404).json({ success: false, message: 'Property not found' })
    }

    res.json({
      success: true,
      message: 'Property deleted',
      data: property,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
