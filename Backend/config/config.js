import dotenv from 'dotenv'
dotenv.config()

const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',

  // Database config — ready for MongoDB integration
  // db: {
  //   uri: process.env.MONGO_URI || 'mongodb://localhost:27017/land-for-sale',
  // },
}

export default config
