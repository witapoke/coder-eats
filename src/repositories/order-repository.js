import BaseRepository from './base-repository'
import { orderDao } from '../daos/order-dao.js'

class OrderRepository extends BaseRepository {
  constructor(dao) {
    super(dao)
  }

  async getOrderById(id) {
    try {
      return await this.dao.getOrderById(id)
    } catch (error) {
      throw new Error(error)
    }
  }

  async getAllOrders(){
    try {
      return await this.dao.getAllOrders()
    } catch (error) {
      throw new Error(error)
    }
  }

}

export const orderRepository = new OrderRepository(orderDao)
