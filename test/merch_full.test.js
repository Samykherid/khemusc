const request = require('supertest');
const app = require('../src/app');
const { Merch, User, sequelize } = require('../src/models');
const jwt = require('jsonwebtoken');

describe('Full Merch API', () => {
  let adminToken;

  beforeAll(async () => {
    await sequelize.sync({ force: true });
    const admin = await User.create({ name: 'Admin', email: 'merch@admin.com', password: 'pw', role: 'admin', isVerified: true });
    adminToken = jwt.sign({ id: admin.id, role: admin.role }, process.env.JWT_SECRET || 'your_jwt_secret_key');
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('should create, update and delete merch', async () => {
    const createRes = await request(app)
      .post('/api/v1/merch')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: 'Cap', price: 10, stock: 100 });
    expect(createRes.statusCode).toBe(201);
    const merchId = createRes.body.data.id;

    const updateRes = await request(app)
      .patch(`/api/v1/merch/${merchId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ price: 15 });
    expect(updateRes.statusCode).toBe(200);

    const deleteRes = await request(app)
      .delete(`/api/v1/merch/${merchId}`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(deleteRes.statusCode).toBe(200);
  });
});
