const jwtHelper = require('../src/utils/jwtHelper');
const logger = require('../src/utils/logger');

describe('Utils', () => {
  it('should generate and verify JWT token', () => {
    const payload = { id: '123', role: 'admin' };
    const secret = 'secret';
    const token = jwtHelper.generateToken(payload, secret, '1h');
    
    expect(token).toBeDefined();
    const verified = jwtHelper.verifyToken(token, secret);
    expect(verified.id).toBe('123');
  });

  it('should log messages without error', () => {
    logger.info('Test info log');
    logger.error('Test error log');
  });
});
