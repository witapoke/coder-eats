import { Schema, model } from 'mongoose'

const userSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  role: {
    type: String,
    enum: ['admin', 'user'],
    default: 'user',
    required: true
  },
  pedidos: [
    {
      type: Schema.Types.ObjectId,
      ref: 'Order'
    }
  ]
})

export const UserModel = model('User', userSchema)
