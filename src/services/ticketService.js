const BaseService = require('./baseService');
const { Ticket } = require('../models');

class TicketService extends BaseService {
  constructor() {
    super(Ticket);
  }
}

module.exports = new TicketService();
