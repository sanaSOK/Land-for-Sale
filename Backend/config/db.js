// Database connection placeholder
// Uncomment and configure when ready to use MongoDB
//
// import mongoose from 'mongoose'
// import config from './config.js'
//
// const connectDB = async () => {
//   try {
//     const conn = await mongoose.connect(config.db.uri)
//     console.log(`MongoDB Connected: ${conn.connection.host}`)
//   } catch (error) {
//     console.error(`Error: ${error.message}`)
//     process.exit(1)
//   }
// }
//
// export default connectDB

console.log('📦 Using in-memory data store (no database connected)')
