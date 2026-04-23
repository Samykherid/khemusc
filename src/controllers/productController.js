const BaseController = require('./baseController');
const productService = require('../services/productService');

class ProductController extends BaseController {
  constructor() {
    super(productService);
  }
}

module.exports = new ProductController();
