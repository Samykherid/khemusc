const { User, Order } = require('../models');

class UserService {
  async getProfile(userId) {
    return await User.findByPk(userId, {
      attributes: { exclude: ['password', 'resetPasswordToken', 'resetPasswordExpired'] }
    });
  }

  async updateProfile(userId, updateData) {
    const user = await User.findByPk(userId);
    if (!user) throw new Error('User not found');
    
    return await user.update(updateData);
  }

  async getUserOrders(userId, query) {
    const { status, page = 1, limit = 10 } = query;
    const offset = (page - 1) * limit;

    const where = { userId };
    if (status) where.status = status;

    return await Order.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']]
    });
  }
}

module.exports = new UserService();
