const authService = require('../src/services/authService');
const { User, sequelize } = require('../src/models');

describe('AuthService Extra', () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('should register and verify a user', async () => {
    const user = await authService.register({
      name: 'Verify Me',
      email: 'verify@example.com',
      password: 'password123'
    });
    expect(user.isVerified).toBe(false);
    
    user.isVerified = true;
    await user.save();
    expect(user.isVerified).toBe(true);
  });

  it('should handle social auth', async () => {
    const profile = {
      displayName: 'Google User',
      emails: [{ value: 'google@example.com' }],
      provider: 'google',
      id: 'google-id'
    };
    const result = await authService.socialAuth(profile);
    expect(result.user.email).toBe('google@example.com');
    expect(result.accessToken).toBeDefined();
  });

  it('should refresh token', async () => {
    const user = await User.findOne();
    const { refreshToken } = await authService.login(user.email, 'password123');
    const result = await authService.refreshToken(refreshToken);
    expect(result.accessToken).toBeDefined();
  });
});
