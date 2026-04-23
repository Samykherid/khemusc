const userService = require('../services/userService');
const { uploadToCloudinary } = require('../utils/cloudinary');
const fs = require('fs');

class UserController {
  async getMe(req, res, next) {
    try {
      const user = await userService.getProfile(req.user.id);
      res.status(200).json({ status: 'success', data: user });
    } catch (error) {
      next(error);
    }
  }

  async updateMe(req, res, next) {
    try {
      const updateData = { ...req.body };
      
      if (req.file) {
        const avatarUrl = await uploadToCloudinary(req.file);
        updateData.avatarUrl = avatarUrl;
        fs.unlinkSync(req.file.path); // Remove local file
      }

      const user = await userService.updateProfile(req.user.id, updateData);
      res.status(200).json({ status: 'success', data: user });
    } catch (error) {
      next(error);
    }
  }

  async getMyOrders(req, res, next) {
    try {
      const orders = await userService.getUserOrders(req.user.id, req.query);
      res.status(200).json({ status: 'success', data: orders });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new UserController();
