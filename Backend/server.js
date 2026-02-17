import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import dotenv from 'dotenv'

import propertyRoutes from './routes/propertyRoutes.js'
import contactRoutes from './routes/contactRoutes.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'

// Load environment variables
dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// --------------- Middleware ---------------
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(morgan('dev'))

// --------------- Routes ---------------
app.get('/api', (req, res) => {
  res.json({
    message: 'Welcome to Land for Sale API',
    version: '1.0.0',
    endpoints: {
      properties: '/api/properties',
      contact: '/api/contact',
    },
  })
})

app.use('/api/properties', propertyRoutes)
app.use('/api/contact', contactRoutes)

// --------------- Error Handling ---------------
app.use(notFound)
app.use(errorHandler)

// --------------- Start Server ---------------
app.listen(PORT, () => {
  console.log(`\n🚀 Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`)
  console.log(`📡 API available at http://localhost:${PORT}/api\n`)
})

export default app
