const request = require('supertest');
const app = require('../src/app');
const { Video, User, sequelize } = require('../src/models');
const jwt = require('jsonwebtoken');

describe('Full Video API', () => {
  let adminToken;

  beforeAll(async () => {
    await sequelize.sync({ force: true });
    const admin = await User.create({ name: 'Admin', email: 'v@admin.com', password: 'pw', role: 'admin', isVerified: true });
    adminToken = jwt.sign({ id: admin.id, role: admin.role }, process.env.JWT_SECRET || 'your_jwt_secret_key');
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('should create, update and delete video', async () => {
    const createRes = await request(app)
      .post('/api/v1/videos')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ title: 'V', videoUrl: 'https://v.com', createdBy: '00000000-0000-4000-a000-000000000001' });
    // Note: baseController will use adminToken.id if available
    expect(createRes.statusCode).toBe(201);
    const id = createRes.body.data.id;

    const updateRes = await request(app)
      .patch(`/api/v1/videos/${id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ title: 'V2' });
    expect(updateRes.statusCode).toBe(200);

    const deleteRes = await request(app)
      .delete(`/api/v1/videos/${id}`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(deleteRes.statusCode).toBe(200);
  });
});
