const { Music, User, sequelize } = require('../src/models');
const musicService = require('../src/services/musicService');

describe('BaseService exhaustive', () => {
  let userId;

  beforeAll(async () => {
    await sequelize.sync({ force: true });
    const user = await User.create({
      name: 'Test Artist User',
      email: 'artist@test.com',
      password: 'password123'
    });
    userId = user.id;

    await Music.create({ title: 'A', artist: 'Artist X', musicUrl: 'a', createdBy: userId });
    await Music.create({ title: 'B', artist: 'Artist Y', musicUrl: 'b', createdBy: userId });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('should cover sorting in getAll', async () => {
    const data = await musicService.getAll({ sort: 'title', order: 'DESC' });
    expect(data.rows[0].title).toBe('B');
  });

  it('should cover pagination in getAll', async () => {
    const data = await musicService.getAll({ page: 2, limit: 1 });
    expect(data.rows.length).toBe(1);
    expect(data.rows[0].title).toBe('A');
  });

  it('should cover generic filtering in getAll', async () => {
    const data = await musicService.getAll({ artist: 'Artist X' });
    expect(data.rows.length).toBe(1);
    expect(data.rows[0].artist).toBe('Artist X');
  });

  it('should cover multi-column search in getAll', async () => {
    const data = await musicService.getAll({ search: 'Artist Y' });
    expect(data.rows.length).toBe(1);
    expect(data.rows[0].title).toBe('B');
  });
});
