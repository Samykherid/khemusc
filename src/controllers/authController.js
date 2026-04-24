const authService = require('../services/authService');
const { registerSchema, loginSchema } = require('../validations/authValidation');

class AuthController {
  async register(req, res, next) {
    try {
      const { error } = registerSchema.validate(req.body);
      if (error) return res.status(400).json({ status: 'error', message: error.details[0].message });

      const user = await authService.register(req.body);
      res.status(201).json({
        status: 'success',
        message: 'User registered successfully',
        data: { id: user.id, name: user.name, email: user.email }
      });
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const { error } = loginSchema.validate(req.body);
      if (error) return res.status(400).json({ status: 'error', message: error.details[0].message });

      const { user, accessToken, refreshToken } = await authService.login(req.body.email, req.body.password);
      res.status(200).json({
        status: 'success',
        message: 'Login successful',
        data: {
          user: { id: user.id, name: user.name, email: user.email, role: user.role },
          accessToken,
          refreshToken
        }
      });
    } catch (error) {
      if (error.message === 'Invalid email or password') {
        return res.status(401).json({ status: 'error', message: error.message });
      }
      next(error);
    }
  }

  async refresh(req, res, next) {
    try {
      const { refreshToken } = req.body;
      if (!refreshToken) return res.status(400).json({ status: 'error', message: 'Refresh token is required' });

      const { accessToken } = await authService.refreshToken(refreshToken);
      res.status(200).json({
        status: 'success',
        data: { accessToken }
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AuthController();
