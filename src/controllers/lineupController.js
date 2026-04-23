const BaseController = require('./baseController');
const lineupService = require('../services/lineupService');

class LineupController extends BaseController {
  constructor() {
    super(lineupService);
  }
}

module.exports = new LineupController();
