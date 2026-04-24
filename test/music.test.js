const request = require('supertest');
const app = require('../src/app');
const { Music, User, sequelize } = require('../src/models');
const jwt = require('jsonwebtoken');

// Mock ImageKit
jest.mock('../src/utils/imagekit', () => ({
  uploadToImageKit: jest.fn().mockResolvedValue('https://ik.imagekit.io/test.png')
}));

describe('Music API', () => {
  let adminToken;

  beforeAll(async () => {
    await sequelize.sync({ force: true });
    
    const admin = await User.create({
      name: 'Admin',
      email: 'admin_music@example.com',
      password: 'password123',
      role: 'admin',
      isVerified: true
    });
    adminToken = jwt.sign({ id: admin.id, role: admin.role }, process.env.JWT_SECRET || 'your_jwt_secret_key');
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('should create a new music entry as admin', async () => {
    const res = await request(app)
      .post('/api/v1/music')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        title: 'Test Music',
        artist: 'Test Artist',
        album: 'Test Album',
        genre: 'Pop',
        releaseYear: 2024,
        musicUrl: 'https://example.com/music.mp3'
      });
    
    expect(res.statusCode).toEqual(201);
    expect(res.body.status).toBe('success');
    expect(res.body.data.title).toBe('Test Music');
  });

  it('should get all music', async () => {
    const res = await request(app).get('/api/v1/music');
    expect(res.statusCode).toEqual(200);
    expect(res.body.status).toBe('success');
    expect(res.body.data.rows.length).toBeGreaterThan(0);
  });

  it('should get music by ID', async () => {
    const music = await Music.findOne();
    const res = await request(app).get(`/api/v1/music/${music.id}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body.data.title).toBe(music.title);
  });

  it('should get music with search and pagination', async () => {
    const res = await request(app).get('/api/v1/music?page=1&limit=5&search=Test');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body.data.rows)).toBe(true);
  });

  it('should handle internal server error', async () => {
    jest.spyOn(Music, 'findAndCountAll').mockRejectedValueOnce(new Error('DB Error'));
    const res = await request(app).get('/api/v1/music');
    expect(res.statusCode).toEqual(500);
  });

  it('should update music entry as admin', async () => {
    const music = await Music.findOne();
    const res = await request(app)
      .patch(`/api/v1/music/${music.id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ title: 'Updated Music' });
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.data.title).toBe('Updated Music');
  });

  it('should delete music entry as admin', async () => {
    const music = await Music.findOne();
    const res = await request(app)
      .delete(`/api/v1/music/${music.id}`)
      .set('Authorization', `Bearer ${adminToken}`);
    
    expect(res.statusCode).toEqual(200);
  });
});
