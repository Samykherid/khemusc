const orderService = require('../services/orderService');

class OrderController {
  async create(req, res, next) {
    try {
      const { items } = req.body;
      if (!items || !items.length) {
        return res.status(400).json({ status: 'error', message: 'Items are required' });
      }

      const { order, payment } = await orderService.createOrder(req.user.id, items, req.user);
      res.status(201).json({
        status: 'success',
        message: 'Order created',
        data: { order, payment }
      });
    } catch (error) {
      next(error);
    }
  }

  async webhook(req, res, next) {
    try {
      await orderService.handleWebhook(req.body);
      res.status(200).json({ status: 'success', message: 'Webhook processed' });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new OrderController();
