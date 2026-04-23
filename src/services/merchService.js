const BaseService = require('./baseService');
const { Merch } = require('../models');

class MerchService extends BaseService {
  constructor() {
    super(Merch);
  }
}

module.exports = new MerchService();
