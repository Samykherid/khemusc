const BaseService = require('./baseService');
const { Lineup } = require('../models');

class LineupService extends BaseService {
  constructor() {
    super(Lineup);
  }
}

module.exports = new LineupService();
