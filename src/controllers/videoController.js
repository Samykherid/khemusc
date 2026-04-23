const BaseController = require('./baseController');
const videoService = require('../services/videoService');

class VideoController extends BaseController {
  constructor() {
    super(videoService);
  }
}

module.exports = new VideoController();
