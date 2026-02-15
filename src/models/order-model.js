import { Schema, model } from 'mongoose'

const orderProductSubSchema = new Schema({
  productId: {
    type: Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  individualPrice: {
    type: Number,
    required: true
  },
  quantity: {
    type: Number,
    default: 1
  }
})

const orderSchema = new Schema({
  orderNum: {
    type: Number,
    required: true,
    unique: true
  },
  business: {
    type: Schema.Types.ObjectId,
    ref: 'Business',
    required: true
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  products: [orderProductSubSchema]
})

export const orderModel = model('Order', orderSchema)