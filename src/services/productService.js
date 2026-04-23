const BaseService = require('./baseService');
const { Product } = require('../models');
class ProductService extends BaseService {
  constructor() {
    super(Product);
  }
}
module.exports = new ProductService();
