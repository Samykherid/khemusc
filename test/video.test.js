const request = require('supertest');
const app = require('../src/app');
const { Video, User, sequelize } = require('../src/models');
const jwt = require('jsonwebtoken');

describe('Video API', () => {
  let adminToken;

  beforeAll(async () => {
    await sequelize.sync({ force: true });
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@video.com',
      password: 'password123',
      role: 'admin',
      isVerified: true
    });
    adminToken = jwt.sign({ id: admin.id, role: admin.role }, process.env.JWT_SECRET || 'your_jwt_secret_key');
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('should get all videos', async () => {
    const admin = await User.create({
      name: 'Admin',
      email: 'admin_video_test@example.com',
      password: 'password123',
      role: 'admin'
    });
    await Video.create({ title: 'Best Video', videoUrl: 'https://youtube.com/test', createdBy: admin.id });
    const res = await request(app).get('/api/v1/videos');
    expect(res.statusCode).toEqual(200);
    expect(res.body.data.rows.length).toBeGreaterThan(0);
  });
});
