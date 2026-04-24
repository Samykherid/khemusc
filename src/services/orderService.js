const { Order, OrderItem, Ticket, Product, sequelize } = require('../models');
const paymentUtils = require('../utils/payment');

class OrderService {
  async createOrder(userId, items, user) {
    const t = await sequelize.transaction();
    try {
      let totalAmount = 0;
      const orderItems = [];

      for (const item of items) {
        let price = 0;
        if (item.ticketId) {
          const ticket = await Ticket.findByPk(item.ticketId);
          if (!ticket || ticket.quota < item.quantity) throw new Error(`Ticket not available: ${ticket?.title}`);
          price = ticket.price;
        } else if (item.productId) {
          const product = await Product.findByPk(item.productId);
          if (!product || product.stock < item.quantity) throw new Error(`Product not available: ${product?.name}`);
          price = product.price;
        }

        totalAmount += price * item.quantity;
        orderItems.push({ ...item, price });
      }

      const order = await Order.create({
        userId,
        totalAmount,
        status: 'pending'
      }, { transaction: t });

      for (const item of orderItems) {
        await OrderItem.create({
          orderId: order.id,
          ...item
        }, { transaction: t });
      }

      const payment = await paymentUtils.createTransaction(order.id, totalAmount, user);
      
      await order.update({
        paymentToken: payment.token,
        externalId: payment.redirect_url // Or reference ID
      }, { transaction: t });

      await t.commit();
      return { order, payment };
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  async handleWebhook(payload) {
    const { order_id, transaction_status, payment_type } = payload;
    const order = await Order.findByPk(order_id);
    if (!order) throw new Error('Order not found');

    let status = 'pending';
    if (['capture', 'settlement'].includes(transaction_status)) status = 'paid';
    else if (['deny', 'cancel', 'expire'].includes(transaction_status)) status = 'failed';

    await order.update({ status, paymentMethod: payment_type });
    
    // Update stock/quota if paid
    if (status === 'paid') {
      const items = await OrderItem.findAll({ where: { orderId: order_id } });
      for (const item of items) {
        if (item.ticketId) {
          await Ticket.decrement('quota', { by: item.quantity, where: { id: item.ticketId } });
        } else if (item.productId) {
          await Product.decrement('stock', { by: item.quantity, where: { id: item.productId } });
        }
      }
    }
    
    return order;
  }
}

module.exports = new OrderService();
