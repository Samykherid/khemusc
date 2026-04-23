const BaseController = require('./baseController');
const merchService = require('../services/merchService');

class MerchController extends BaseController {
  constructor() {
    super(merchService);
  }
}

module.exports = new MerchController();
