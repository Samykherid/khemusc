const request = require('supertest');
const app = require('../src/app');
const { Ticket, User, sequelize } = require('../src/models');
const jwt = require('jsonwebtoken');

describe('Ticket API', () => {
  let adminToken;

  beforeAll(async () => {
    await sequelize.sync({ force: true });
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@ticket.com',
      password: 'password123',
      role: 'admin',
      isVerified: true
    });
    adminToken = jwt.sign({ id: admin.id, role: admin.role }, process.env.JWT_SECRET || 'your_jwt_secret_key');
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('should get all tickets', async () => {
    const admin = await User.create({
      name: 'Admin',
      email: 'admin_ticket_test@example.com',
      password: 'password123',
      role: 'admin'
    });
    await Ticket.create({ title: 'GA Ticket', price: 100, quota: 100, eventDate: new Date(), createdBy: admin.id });
    const res = await request(app).get('/api/v1/tickets');
    expect(res.statusCode).toEqual(200);
    expect(res.body.data.rows.length).toBeGreaterThan(0);
  });
});
