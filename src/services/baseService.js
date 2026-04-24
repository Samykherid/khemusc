const { Op } = require('sequelize');

class BaseService {
  constructor(model) {
    this.model = model;
  }

  async getAll(query) {
    const { page = 1, limit = 10, search, sort = 'createdAt', order = 'DESC', ...filters } = query;
    const offset = (page - 1) * limit;

    const where = {};
    
    // 1. Search across likely searchable fields (title, name, artist, description)
    if (search) {
      const searchConditions = [];
      const searchableFields = ['title', 'name', 'artist', 'artistName', 'stage', 'description'];
      
      for (const field of searchableFields) {
        if (this.model.rawAttributes[field]) {
          searchConditions.push({ [field]: { [Op.like]: `%${search}%` } });
        }
      }
      
      if (searchConditions.length > 0) {
        where[Op.or] = searchConditions;
      }
    }

    // 2. Generic filters for existing attributes
    for (const key in filters) {
      if (this.model.rawAttributes[key]) {
        where[key] = filters[key];
      }
    }

    return await this.model.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [[sort, order]],
      subQuery: false
    });
  }

  async getById(id) {
    const item = await this.model.findByPk(id);
    if (!item) {
      const error = new Error('Item not found');
      error.status = 404;
      throw error;
    }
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
