import BaseRepository from './base-repository'
import { businessDao } from '../daos/business-dao'

class BusinessRepository extends BaseRepository {
  constructor(dao) {
    super(dao)
  }
}

export const businessRepository = new BusinessRepository(businessDao)
