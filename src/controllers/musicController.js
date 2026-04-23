const BaseController = require('./baseController');
const musicService = require('../services/musicService');

class MusicController extends BaseController {
  constructor() {
    super(musicService);
  }
}

module.exports = new MusicController();
