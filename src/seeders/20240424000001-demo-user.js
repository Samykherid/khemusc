'use strict';
const bcrypt = require('bcryptjs');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    const superAdminId = '00000000-0000-4000-a000-000000000001';
    const adminId = '00000000-0000-4000-a000-000000000002';
    const userId = '00000000-0000-4000-a000-000000000003';

    await queryInterface.bulkInsert('Users', [
      {
        id: superAdminId,
        name: 'Super Admin',
        email: 'superadmin@music.com',
        password: hashedPassword,
        role: 'super_admin',
        is_verified: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: adminId,
        name: 'Admin User',
        email: 'admin@music.com',
        password: hashedPassword,
        role: 'admin',
        is_verified: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: userId,
        name: 'Regular User',
        email: 'user@music.com',
        password: hashedPassword,
        role: 'user',
        is_verified: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: '00000000-0000-4000-a000-000000000004',
        name: 'Budi Santoso',
        email: 'budi@gmail.com',
        password: hashedPassword,
        role: 'user',
        is_verified: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: '00000000-0000-4000-a000-000000000005',
        name: 'Siti Aminah',
        email: 'siti@gmail.com',
        password: hashedPassword,
        role: 'user',
        is_verified: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: '00000000-0000-4000-a000-000000000006',
        name: 'Andi Pratama',
        email: 'andi@gmail.com',
        password: hashedPassword,
        role: 'user',
        is_verified: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: '00000000-0000-4000-a000-000000000007',
        name: 'Dewi Lestari',
        email: 'dewi@gmail.com',
        password: hashedPassword,
        role: 'user',
        is_verified: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: '00000000-0000-4000-a000-000000000008',
        name: 'Eko Wijaya',
        email: 'eko@gmail.com',
        password: hashedPassword,
        role: 'user',
        is_verified: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: '00000000-0000-4000-a000-000000000009',
        name: 'Rina Kartika',
        email: 'rina@gmail.com',
        password: hashedPassword,
        role: 'user',
        is_verified: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: '00000000-0000-4000-a000-000000000010',
        name: 'Agus Saputra',
        email: 'agus@gmail.com',
        password: hashedPassword,
        role: 'user',
        is_verified: true,
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Users', null, {});
  }
};
