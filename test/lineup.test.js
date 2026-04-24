const request = require('supertest');
const app = require('../src/app');
const { Lineup, sequelize } = require('../src/models');

describe('Lineup API', () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('should get all lineups', async () => {
    await Lineup.create({ artistName: 'Artist 1', stage: 'Main Stage' });
    const res = await request(app).get('/api/v1/lineup');
    expect(res.statusCode).toEqual(200);
    expect(res.body.data.rows.length).toBeGreaterThan(0);
  });
});
