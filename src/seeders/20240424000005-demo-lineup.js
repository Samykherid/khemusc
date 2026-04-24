'use strict';
const { v4: uuidv4 } = require('uuid');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Lineups', [
      {
        id: uuidv4(),
        artist_name: 'Tulus',
        stage: 'Panggung Utama',
        performance_time: new Date('2024-05-24T20:00:00Z'),
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        artist_name: 'Raisa',
        stage: 'Panggung Mega',
        performance_time: new Date('2024-05-24T21:30:00Z'),
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        artist_name: 'Sheila on 7',
        stage: 'Panggung Utama',
        performance_time: new Date('2024-05-25T19:00:00Z'),
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        artist_name: 'Dewa 19',
        stage: 'Panggung Utama',
        performance_time: new Date('2024-05-25T22:00:00Z'),
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        artist_name: 'Isyana Sarasvati',
        stage: 'Panggung Seni',
        performance_time: new Date('2024-05-26T18:30:00Z'),
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        artist_name: 'Hindia',
        stage: 'Panggung Alternatif',
        performance_time: new Date('2024-05-26T20:00:00Z'),
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        artist_name: 'Yura Yunita',
        stage: 'Panggung Mega',
        performance_time: new Date('2024-05-26T21:00:00Z'),
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        artist_name: 'Vierratale',
        stage: 'Panggung Nostalgia',
        performance_time: new Date('2024-09-22T17:00:00Z'),
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        artist_name: 'Noah',
        stage: 'Panggung Utama',
        performance_time: new Date('2024-09-22T20:30:00Z'),
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        artist_name: 'Pamungkas',
        stage: 'Panggung Senja',
        performance_time: new Date('2024-09-22T19:00:00Z'),
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Lineups', null, {});
  }
};
