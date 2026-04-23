const { uploadToCloudinary } = require('../utils/cloudinary');
const fs = require('fs');

class BaseController {
  constructor(service) {
    this.service = service;
  }

  async getAll(req, res, next) {
    try {
      const data = await this.service.getAll(req.query);
      res.status(200).json({ status: 'success', data });
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const data = await this.service.getById(req.params.id);
      res.status(200).json({ status: 'success', data });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const data = { ...req.body };
      if (req.user) data.createdBy = req.user.id;
      
      if (req.file) {
        data.imageUrl = await uploadToCloudinary(req.file);
        if (req.file.mimetype.startsWith('video')) data.videoUrl = data.imageUrl;
        if (req.file.mimetype.startsWith('audio')) data.musicUrl = data.imageUrl;
        fs.unlinkSync(req.file.path);
      }

      const result = await this.service.create(data);
      res.status(201).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const data = { ...req.body };
      if (req.file) {
        data.imageUrl = await uploadToCloudinary(req.file);
        fs.unlinkSync(req.file.path);
      }

      const result = await this.service.update(req.params.id, data);
      res.status(200).json({ status: 'success', data: result });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await this.service.delete(req.params.id);
      res.status(200).json({ status: 'success', message: 'Item deleted successfully' });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = BaseController;
