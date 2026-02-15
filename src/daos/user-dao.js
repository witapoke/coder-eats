import MongoDao from './mongo-dao'
import { UserModel } from '../models/user-model.js'

class UserDao extends MongoDao {
  constructor(model) {
    super(model)
  }

  getUserById = async (id) => {
    try {
      return await this.model.findById(id).populate('pedidos').lean() //esto devueleve el objeto completo de pedidos
    } catch (error) {
      throw new Error(error)
    }
  }

  getUserByEmail = async (email) => {
    try {
      return await this.model.findOne({ email }).lean()
    } catch (error) {
      throw new Error(error)
    }
  }
}

export const userDao = new UserDao(UserModel)
