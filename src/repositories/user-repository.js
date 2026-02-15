import { userDao } from '../daos/user-dao'
import BaseRepository from './base-repository'

class UserRepository extends BaseRepository {
  constructor(dao) {
    super(dao)
  }

  getUserById = async (id) => {
    try {
      return await this.dao.getUserById(id)
    } catch (error) {
      throw new Error(error)
    }
  }

  getUserByEmail = async (email) => {
    try {
      return await this.dao.getUserByEmail(email)
    } catch (error) {
      throw new Error(error)
    }
  }

  addOrderToUser = async (userId, orderId) => {
    try {
      return await this.dao.model.update(
        userId,
        { $push: { pedidos: orderId } },
        { new: true }
      )
    } catch (error) {
      throw new Error(error)
    }
  }
}

export const userRepository = new UserRepository(userDao)
