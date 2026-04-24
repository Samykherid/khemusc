const request = require('supertest');
const app = require('../src/app');
const { Merch, User, sequelize } = require('../src/models');
const jwt = require('jsonwebtoken');

describe('Merch API', () => {
  let adminToken;

  beforeAll(async () => {
    await sequelize.sync({ force: true });
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@merch.com',
      password: 'password123',
      role: 'admin',
      isVerified: true
    });
    adminToken = jwt.sign({ id: admin.id, role: admin.role }, process.env.JWT_SECRET || 'your_jwt_secret_key');
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('should get all merch', async () => {
    await Merch.create({ name: 'T-Shirt', price: 200, stock: 50 });
    const res = await request(app).get('/api/v1/merch');
    expect(res.statusCode).toEqual(200);
    expect(res.body.data.rows.length).toBeGreaterThan(0);
  });
});
