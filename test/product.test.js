const request = require('supertest');
const app = require('../src/app');
const { User, Product, sequelize } = require('../src/models');
const jwt = require('jsonwebtoken');

describe('Product API', () => {
  let adminToken;

  beforeAll(async () => {
    await sequelize.sync({ force: true });
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@product.com',
      password: 'password123',
      role: 'admin',
      isVerified: true
    });
    adminToken = jwt.sign({ id: admin.id, role: admin.role }, process.env.JWT_SECRET || 'your_jwt_secret_key');
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('should create a new product', async () => {
    const res = await request(app)
      .post('/api/v1/products')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Cool Guitar',
        description: 'Best guitar ever',
        price: 1000,
        stock: 10
      });
    
    expect(res.statusCode).toEqual(201);
    expect(res.body.data.name).toBe('Cool Guitar');
  });

  it('should get all products', async () => {
    const res = await request(app).get('/api/v1/products');
    expect(res.statusCode).toEqual(200);
    expect(res.body.data.rows.length).toBeGreaterThan(0);
  });
});
