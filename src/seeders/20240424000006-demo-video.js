'use strict';
const { v4: uuidv4 } = require('uuid');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const adminId = '00000000-0000-4000-a000-000000000002';

    await queryInterface.bulkInsert('Videos', [
      {
        id: uuidv4(),
        title: 'Tulus - Hati-Hati di Jalan (Official Music Video)',
        description: 'Video musik resmi dari lagu Hati-Hati di Jalan.',
        video_url: 'https://www.youtube.com/watch?v=f-S9un7vD-8',
        thumbnail_url: 'https://i.ytimg.com/vi/f-S9un7vD-8/maxresdefault.jpg',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Lyodra, Andi Rianto - Sang Dewi (Official Music Video)',
        description: 'Interpretasi baru dari lagu klasik Sang Dewi.',
        video_url: 'https://www.youtube.com/watch?v=Uay1_p7Jq0A',
        thumbnail_url: 'https://i.ytimg.com/vi/Uay1_p7Jq0A/maxresdefault.jpg',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Dewa 19 - Kangen (Official Music Video)',
        description: 'Lagu nostalgia dari album 19.',
        video_url: 'https://www.youtube.com/watch?v=0k-e7pS7S0M',
        thumbnail_url: 'https://i.ytimg.com/vi/0k-e7pS7S0M/maxresdefault.jpg',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Noah - Yang Terdalam (Official Music Video)',
        description: 'Remake video musik ikonik di Jakarta.',
        video_url: 'https://www.youtube.com/watch?v=0k-e7pS7S0M', // Placeholder
        thumbnail_url: 'https://i.ytimg.com/vi/placeholder1/maxresdefault.jpg',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Sheila on 7 - Dan (Live in Concert)',
        description: 'Penampilan live Sheila on 7 membawakan lagu Dan.',
        video_url: 'https://www.youtube.com/watch?v=placeholder2',
        thumbnail_url: 'https://i.ytimg.com/vi/placeholder2/maxresdefault.jpg',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Raisa - Kali Kedua (Official Music Video)',
        description: 'Lagu hits dari album Handmade.',
        video_url: 'https://www.youtube.com/watch?v=placeholder3',
        thumbnail_url: 'https://i.ytimg.com/vi/placeholder3/maxresdefault.jpg',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Hindia - Evaluasi (Official Lyric Video)',
        description: 'Lirik video untuk lagu Evaluasi.',
        video_url: 'https://www.youtube.com/watch?v=placeholder4',
        thumbnail_url: 'https://i.ytimg.com/vi/placeholder4/maxresdefault.jpg',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Payung Teduh - Akad (Official Music Video)',
        description: 'Lagu pernikahan paling populer di Indonesia.',
        video_url: 'https://www.youtube.com/watch?v=placeholder5',
        thumbnail_url: 'https://i.ytimg.com/vi/placeholder5/maxresdefault.jpg',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Isyana Sarasvati - Lexicon (Behind The Scene)',
        description: 'Proses kreatif pembuatan album Lexicon.',
        video_url: 'https://www.youtube.com/watch?v=placeholder6',
        thumbnail_url: 'https://i.ytimg.com/vi/placeholder6/maxresdefault.jpg',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Pamungkas - To The Bone (Official Music Video)',
        description: 'Lagu viral yang memecahkan rekor streaming.',
        video_url: 'https://www.youtube.com/watch?v=placeholder7',
        thumbnail_url: 'https://i.ytimg.com/vi/placeholder7/maxresdefault.jpg',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Videos', null, {});
  }
};
