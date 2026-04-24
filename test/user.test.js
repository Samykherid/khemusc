const request = require('supertest');
const app = require('../src/app');
const { User, sequelize } = require('../src/models');
const jwt = require('jsonwebtoken');

describe('User API', () => {
  let userToken;
  let userId;

  beforeAll(async () => {
    await sequelize.sync({ force: true });
    const user = await User.create({
      name: 'Profile User',
      email: 'profile@example.com',
      password: 'password123',
      isVerified: true
    });
    userId = user.id;
    userToken = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'your_jwt_secret_key');
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('should get my profile', async () => {
    const res = await request(app)
      .get('/api/v1/users/me')
      .set('Authorization', `Bearer ${userToken}`);
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.data.email).toBe('profile@example.com');
  });

  it('should update my profile', async () => {
    const res = await request(app)
      .patch('/api/v1/users/me')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ name: 'Updated Name' });
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.data.name).toBe('Updated Name');
  });
});
