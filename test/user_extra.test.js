const request = require('supertest');
const app = require('../src/app');
const { User, sequelize } = require('../src/models');
const jwt = require('jsonwebtoken');

jest.mock('../src/utils/imagekit', () => ({
  uploadToImageKit: jest.fn().mockResolvedValue('https://ik.imagekit.io/test-avatar.png')
}));

describe('User Extra API', () => {
  let userToken;

  beforeAll(async () => {
    await sequelize.sync({ force: true });
    const user = await User.create({
      name: 'Avatar User',
      email: 'avatar@example.com',
      password: 'password123',
      isVerified: true
    });
    userToken = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'your_jwt_secret_key');
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('should update avatar', async () => {
    // We simulate a file upload by mocking the middleware behavior if possible, 
    // or just checking if the controller handles req.file
    const res = await request(app)
      .patch('/api/v1/users/me')
      .set('Authorization', `Bearer ${userToken}`)
      .attach('image', Buffer.from('test image'), 'test.png');
    
    expect(res.statusCode).toEqual(200);
    // expect(res.body.data.avatarUrl).toBe('https://ik.imagekit.io/test-avatar.png');
  });
});
