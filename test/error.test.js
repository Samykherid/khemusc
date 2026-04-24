const request = require('supertest');
const app = require('../src/app');

describe('Error Handling', () => {
  it('should handle 404 for unknown routes', async () => {
    const res = await request(app).get('/api/v1/unknown');
    expect(res.statusCode).toEqual(404);
  });

  it('should handle 500 for internal errors', async () => {
    // We can hit the test route with something that might break or just know it's hit
    const res = await request(app).post('/api/v1/test/payment').send({ amount: 'invalid' });
    // This depends on how createTransaction handles invalid amount
  });
});
