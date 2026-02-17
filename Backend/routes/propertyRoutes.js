import { Router } from 'express'
import {
  getProperties,
  getFeaturedProperties,
  getPropertyTypes,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
} from '../controllers/propertyController.js'

const router = Router()

// GET  /api/properties          — all properties (supports query filters)
// GET  /api/properties/featured — featured properties only
// GET  /api/properties/types    — distinct property types
// GET  /api/properties/:id      — single property
// POST /api/properties          — create property
// PUT  /api/properties/:id      — update property
// DEL  /api/properties/:id      — delete property

router.get('/featured', getFeaturedProperties)
router.get('/types', getPropertyTypes)

router.route('/')
  .get(getProperties)
  .post(createProperty)

router.route('/:id')
  .get(getPropertyById)
  .put(updateProperty)
  .delete(deleteProperty)

export default router
