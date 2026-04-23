const BaseService = require('./baseService');
const { Music } = require('../models');

class MusicService extends BaseService {
  constructor() {
    super(Music);
  }
}

module.exports = new MusicService();
