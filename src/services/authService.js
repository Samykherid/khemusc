const { User } = require('../models');
const { generateToken, verifyToken } = require('../utils/jwtHelper');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

class AuthService {
  async register(userData) {
    const existingUser = await User.findOne({ where: { email: userData.email } });
    if (existingUser) {
      throw new Error('Email already registered');
    }
    return await User.create(userData);
  }

  async login(email, password) {
    const user = await User.findOne({ where: { email } });
    if (!user || !user.password) {
      throw new Error('Invalid email or password');
    }

    const isMatch = await user.validatePassword(password);
    if (!isMatch) {
      throw new Error('Invalid email or password');
    }

    const accessToken = generateToken(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      process.env.JWT_ACCESS_EXPIRATION
    );

    const refreshToken = generateToken(
      { id: user.id },
      process.env.JWT_REFRESH_SECRET,
      process.env.JWT_REFRESH_EXPIRATION
    );

    return { user, accessToken, refreshToken };
  }

  async refreshToken(token) {
    const payload = verifyToken(token, process.env.JWT_REFRESH_SECRET);
    if (!payload) {
      throw new Error('Invalid refresh token');
    }

    const user = await User.findByPk(payload.id);
    if (!user) {
      throw new Error('User not found');
    }

    const accessToken = generateToken(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      process.env.JWT_ACCESS_EXPIRATION
    );

    return { accessToken };
  }

  async socialAuth(profile) {
    let user = await User.findOne({ where: { email: profile.emails[0].value } });
    if (!user) {
      user = await User.create({
        name: profile.displayName,
        email: profile.emails[0].value,
        provider: profile.provider,
        providerId: profile.id,
        avatarUrl: profile.photos ? profile.photos[0].value : null,
        isVerified: true
      });
    }
    
    const accessToken = generateToken(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      process.env.JWT_ACCESS_EXPIRATION
    );

    const refreshToken = generateToken(
      { id: user.id },
      process.env.JWT_REFRESH_SECRET,
      process.env.JWT_REFRESH_EXPIRATION
    );

    return { user, accessToken, refreshToken };
  }
}

module.exports = new AuthService();
