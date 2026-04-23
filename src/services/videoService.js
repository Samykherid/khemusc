const BaseService = require('./baseService');
const { Video } = require('../models');

class VideoService extends BaseService {
  constructor() {
    super(Video);
  }
}

module.exports = new VideoService();
