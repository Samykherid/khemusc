const BaseController = require('./baseController');
const ticketService = require('../services/ticketService');

class TicketController extends BaseController {
  constructor() {
    super(ticketService);
  }
}

module.exports = new TicketController();
