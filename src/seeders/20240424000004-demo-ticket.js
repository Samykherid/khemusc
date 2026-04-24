'use strict';
const { v4: uuidv4 } = require('uuid');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const adminId = '00000000-0000-4000-a000-000000000002';

    await queryInterface.bulkInsert('Tickets', [
      {
        id: uuidv4(),
        title: 'Java Jazz Festival 2024',
        description: 'Festival jazz terbesar di belahan bumi selatan.',
        price: 850000,
        quota: 5000,
        event_date: new Date('2024-05-24T10:00:00Z'),
        location: 'JIExpo Kemayoran, Jakarta',
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Soundrenaline 2024',
        description: 'Festival musik dan seni lintas genre terbesar di Indonesia.',
        price: 1200000,
        quota: 10000,
        event_date: new Date('2024-09-02T12:00:00Z'),
        location: 'Allianz Ecopark Ancol, Jakarta',
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'We The Fest 2024',
        description: 'Festival musim panas dengan musik, seni, mode, dan makanan.',
        price: 1500000,
        quota: 8000,
        event_date: new Date('2024-07-21T14:00:00Z'),
        location: 'GBK Sports Complex Senayan, Jakarta',
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Synchronize Festival 2024',
        description: 'Perayaan musik Indonesia dari berbagai masa dan genre.',
        price: 650000,
        quota: 15000,
        event_date: new Date('2024-10-04T15:00:00Z'),
        location: 'Gambir Expo Kemayoran, Jakarta',
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Pesta Pora 2024',
        description: 'Kegembiraan tiada henti dengan jajaran penampil papan atas.',
        price: 750000,
        quota: 12000,
        event_date: new Date('2024-09-22T13:00:00Z'),
        location: 'Gambir Expo Kemayoran, Jakarta',
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Tulus Tour Manusia - Jakarta',
        description: 'Konser eksklusif dalam rangka tur album Manusia.',
        price: 1750000,
        quota: 3000,
        event_date: new Date('2024-06-15T19:00:00Z'),
        location: 'JIExpo Hall, Jakarta',
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Raisa Personal Concert',
        description: 'Pertunjukan intim dari diva pop Indonesia.',
        price: 1250000,
        quota: 2500,
        event_date: new Date('2024-08-20T20:00:00Z'),
        location: 'The Hall Senayan City, Jakarta',
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Sheila on 7 - Tunggu Aku di Jakarta',
        description: 'Konser nostalgia yang sangat dinanti dari grup band asal Jogja.',
        price: 950000,
        quota: 20000,
        event_date: new Date('2024-07-28T19:30:00Z'),
        location: 'Gelora Bung Karno, Jakarta',
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Hindia - Menari dengan Bayangan',
        description: 'Tur konser emosional dari Baskara Mahendra.',
        price: 500000,
        quota: 1000,
        event_date: new Date('2024-05-10T20:00:00Z'),
        location: 'M Bloc Space, Jakarta',
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Dewa 19 - All Stars Stadium Tour',
        description: 'Grup band rock legendaris dengan kolaborasi internasional.',
        price: 2500000,
        quota: 40000,
        event_date: new Date('2024-11-12T19:00:00Z'),
        location: 'Gelora Bung Karno, Jakarta',
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Tickets', null, {});
  }
};
