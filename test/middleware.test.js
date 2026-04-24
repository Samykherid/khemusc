const authMiddleware = require('../src/middlewares/authMiddleware');
const jwt = require('jsonwebtoken');

describe('Auth Middleware', () => {
  let req, res, next;

  beforeEach(() => {
    req = { headers: {} };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis()
    };
    next = jest.fn();
  });

  it('should allow access with valid token', async () => {
    const token = jwt.sign({ id: '123' }, process.env.JWT_SECRET || 'your_jwt_secret_key');
    req.headers.authorization = `Bearer ${token}`;
    
    await authMiddleware(req, res, next);
    expect(next).toHaveBeenCalled();
  });

  it('should reject access without token', async () => {
    await authMiddleware(req, res, next);
    expect(res.status).toHaveBeenCalledWith(401);
  });
});

describe('Role Middleware', () => {
  let req, res, next;

  beforeEach(() => {
    req = { user: { role: 'user' } };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis()
    };
    next = jest.fn();
  });

  it('should allow access if user has required role', () => {
    const middleware = require('../src/middlewares/roleMiddleware')(['user']);
    middleware(req, res, next);
    expect(next).toHaveBeenCalled();
  });

  it('should reject access if user does not have required role', () => {
    const middleware = require('../src/middlewares/roleMiddleware')(['admin']);
    middleware(req, res, next);
    expect(res.status).toHaveBeenCalledWith(403);
  });
});
