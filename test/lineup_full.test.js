const request = require('supertest');
const app = require('../src/app');
const { Lineup, User, sequelize } = require('../src/models');
const jwt = require('jsonwebtoken');

describe('Full Lineup API', () => {
  let adminToken;

  beforeAll(async () => {
    await sequelize.sync({ force: true });
    const admin = await User.create({ name: 'Admin', email: 'l@admin.com', password: 'pw', role: 'admin', isVerified: true });
    adminToken = jwt.sign({ id: admin.id, role: admin.role }, process.env.JWT_SECRET || 'your_jwt_secret_key');
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('should create, update and delete lineup', async () => {
    const createRes = await request(app)
      .post('/api/v1/lineup')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ artistName: 'L', stage: 'S' });
    expect(createRes.statusCode).toBe(201);
    const id = createRes.body.data.id;

    const updateRes = await request(app)
      .patch(`/api/v1/lineup/${id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ stage: 'S2' });
    expect(updateRes.statusCode).toBe(200);

    const deleteRes = await request(app)
      .delete(`/api/v1/lineup/${id}`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(deleteRes.statusCode).toBe(200);
  });
});
