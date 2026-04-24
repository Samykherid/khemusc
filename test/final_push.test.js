const request = require('supertest');
const app = require('../src/app');
const { Music, User, sequelize } = require('../src/models');
const jwt = require('jsonwebtoken');

describe('Final Coverage Push', () => {
  let adminToken;

  beforeAll(async () => {
    await sequelize.sync({ force: true });
    const admin = await User.create({
      name: 'Admin',
      email: 'admin_final@example.com',
      password: 'password123',
      role: 'admin',
      isVerified: true
    });
    adminToken = jwt.sign({ id: admin.id, role: admin.role }, process.env.JWT_SECRET || 'your_jwt_secret_key');
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('should return error when updating non-existent music', async () => {
    const res = await request(app)
      .patch('/api/v1/music/00000000-0000-4000-a000-000000000000')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ title: 'New' });
    expect(res.statusCode).toBe(404);
  });

  it('should return error when deleting non-existent music', async () => {
    const res = await request(app)
      .delete('/api/v1/music/00000000-0000-4000-a000-000000000000')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.statusCode).toBe(404);
  });
});
