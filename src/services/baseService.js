const { Op } = require('sequelize');

class BaseService {
  constructor(model) {
    this.model = model;
  }

  async getAll(query) {
    const { page = 1, limit = 10, search, sort = 'createdAt', order = 'DESC' } = query;
    const offset = (page - 1) * limit;

    const where = {};
    if (search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { title: { [Op.iLike]: `%${search}%` } }
      ].filter(cond => this.model.rawAttributes[Object.keys(cond)[0]]);
    }

    return await this.model.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [[sort, order]]
    });
  }

  async getById(id) {
    const item = await this.model.findByPk(id);
    if (!item) throw new Error('Item not found');
    return item;
  }

  async create(data) {
    return await this.model.create(data);
  }

  async update(id, data) {
    const item = await this.getById(id);
    return await item.update(data);
  }

  async delete(id) {
    const item = await this.getById(id);
    return await item.destroy();
  }
}

module.exports = BaseService;
