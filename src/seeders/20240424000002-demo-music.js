'use strict';
const { v4: uuidv4 } = require('uuid');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const adminId = '00000000-0000-4000-a000-000000000002';

    await queryInterface.bulkInsert('Music', [
      {
        id: uuidv4(),
        title: 'Hati-Hati di Jalan',
        artist: 'Tulus',
        music_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/sample-audio_5_UqP-CJq.mp3',
        cover_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Akad',
        artist: 'Payung Teduh',
        music_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/sample-audio_5_UqP-CJq.mp3',
        cover_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Sesuatu di Jogja',
        artist: 'Adhitia Sofyan',
        music_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/sample-audio_5_UqP-CJq.mp3',
        cover_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Laskar Pelangi',
        artist: 'Nidji',
        music_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/sample-audio_5_UqP-CJq.mp3',
        cover_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Manusia Kuat',
        artist: 'Tulus',
        music_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/sample-audio_5_UqP-CJq.mp3',
        cover_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Sang Dewi',
        artist: 'Lyodra, Andi Rianto',
        music_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/sample-audio_5_UqP-CJq.mp3',
        cover_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Tertawan Hati',
        artist: 'Awdella',
        music_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/sample-audio_5_UqP-CJq.mp3',
        cover_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Rumah Singgah',
        artist: 'Fabio Asher',
        music_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/sample-audio_5_UqP-CJq.mp3',
        cover_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Dunia Tipu-Tipu',
        artist: 'Yura Yunita',
        music_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/sample-audio_5_UqP-CJq.mp3',
        cover_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Hanya Singgah',
        artist: 'Prinsa Mandagie',
        music_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/sample-audio_5_UqP-CJq.mp3',
        cover_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/poster_9M4QF3s9Y.png',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Music', null, {});
  }
};
