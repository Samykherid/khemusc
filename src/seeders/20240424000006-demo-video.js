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
        video_url: 'https://www.youtube.com/watch?v=b8Tj-mK_A60',
        thumbnail_url: 'https://i.ytimg.com/vi/b8Tj-mK_A60/maxresdefault.jpg',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Sheila on 7 - Dan (Official Music Video)',
        description: 'Penampilan live Sheila on 7 membawakan lagu Dan.',
        video_url: 'https://www.youtube.com/watch?v=_R4yU0_O9wE',
        thumbnail_url: 'https://i.ytimg.com/vi/_R4yU0_O9wE/maxresdefault.jpg',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Raisa - Kali Kedua (Official Music Video)',
        description: 'Lagu hits dari album Handmade.',
        video_url: 'https://www.youtube.com/watch?v=f_6_5jYsh4o',
        thumbnail_url: 'https://i.ytimg.com/vi/f_6_5jYsh4o/maxresdefault.jpg',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Hindia - Evaluasi (Official Lyric Video)',
        description: 'Lirik video untuk lagu Evaluasi.',
        video_url: 'https://www.youtube.com/watch?v=_6S_e0pG20M',
        thumbnail_url: 'https://i.ytimg.com/vi/_6S_e0pG20M/maxresdefault.jpg',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Payung Teduh - Akad (Official Music Video)',
        description: 'Lagu pernikahan paling populer di Indonesia.',
        video_url: 'https://www.youtube.com/watch?v=viW0M_qlTPI',
        thumbnail_url: 'https://i.ytimg.com/vi/viW0M_qlTPI/maxresdefault.jpg',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Isyana Sarasvati - Lexicon (Official Music Video)',
        description: 'Proses kreatif pembuatan album Lexicon.',
        video_url: 'https://www.youtube.com/watch?v=J-c_aSM6hsc',
        thumbnail_url: 'https://i.ytimg.com/vi/J-c_aSM6hsc/maxresdefault.jpg',
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        title: 'Pamungkas - To The Bone (Official Music Video)',
        description: 'Lagu viral yang memecahkan rekor streaming.',
        video_url: 'https://www.youtube.com/watch?v=8O_7N-V0j5A',
        thumbnail_url: 'https://i.ytimg.com/vi/8O_7N-V0j5A/maxresdefault.jpg',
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
