const authService = require('../src/services/authService');
const musicService = require('../src/services/musicService');
const { User, Music, sequelize } = require('../src/models');

describe('Final Coverage Service', () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  describe('AuthService', () => {
    it('should throw error for non-existent user login', async () => {
      await expect(authService.login('nonexistent@test.com', 'pw')).rejects.toThrow('Invalid email or password');
    });

    it('should throw error for invalid refresh token', async () => {
      await expect(authService.refreshToken('invalid-token')).rejects.toThrow('Invalid refresh token');
    });

    it('should throw error for non-existent user in refresh token', async () => {
      const jwt = require('jsonwebtoken');
      const token = jwt.sign({ id: '00000000-0000-4000-a000-000000000001' }, process.env.JWT_REFRESH_SECRET || 'your_refresh_secret_key');
      await expect(authService.refreshToken(token)).rejects.toThrow('User not found');
    });
  });

  describe('BaseService', () => {
    it('should throw error for non-existent getById', async () => {
      await expect(musicService.getById('00000000-0000-4000-a000-000000000000')).rejects.toThrow('Item not found');
    });

    it('should throw error for non-existent update', async () => {
      await expect(musicService.update('00000000-0000-4000-a000-000000000000', {})).rejects.toThrow('Item not found');
    });

    it('should throw error for non-existent delete', async () => {
      await expect(musicService.delete('00000000-0000-4000-a000-000000000000')).rejects.toThrow('Item not found');
    });
  });
});
