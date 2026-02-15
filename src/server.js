import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { connectDB } from './config/db-connection'

const PORT = process.env.PORT || 5000

dotenv.config()
const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

connectDB()
  .then(() => {
    console.log('Connected to the database successfully')
  })
  .catch((error) => {
    console.error('Database connection error:', error)
  })

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
