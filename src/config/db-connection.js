import mongoose from 'mongoose'
import { config } from '.'

export const connectDB = async () => {
  try {
    await mongoose.connect(config.MONGO_URL)
  } catch (error) {
    throw new Error('Error connecting to the database: ' + error.message)
  }
}
