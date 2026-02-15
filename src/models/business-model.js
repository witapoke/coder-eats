import { Schema, model } from 'mongoose'

const productSubSchema = new Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, default: 0 }
})

const businessSchema = new Schema({
  name: { type: String, required: true },
  products: [productSubSchema]
})

export const businessModel = model('Business', businessSchema)
