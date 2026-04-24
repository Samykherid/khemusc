const { Video, sequelize } = require('../src/models');
require('dotenv').config();

const videos = [
  {
    title: 'Tulus - Hati-Hati di Jalan (Official Music Video)',
    id: 'f-S9un7vD-8'
  },
  {
    title: 'Lyodra, Andi Rianto - Sang Dewi (Official Music Video)',
    id: 'Uay1_p7Jq0A'
  },
  {
    title: 'Dewa 19 - Kangen (Official Music Video)',
    id: '0k-e7pS7S0M'
  },
  {
    title: 'Noah - Yang Terdalam (Official Music Video)',
    id: 'b8Tj-mK_A60'
  },
  {
    title: 'Sheila on 7 - Dan (Official Music Video)',
    id: '_R4yU0_O9wE'
  },
  {
    title: 'Raisa - Kali Kedua (Official Music Video)',
    id: 'f_6_5jYsh4o'
  },
  {
    title: 'Hindia - Evaluasi (Official Lyric Video)',
    id: '_6S_e0pG20M'
  },
  {
    title: 'Payung Teduh - Akad (Official Music Video)',
    id: 'viW0M_qlTPI'
  },
  {
    title: 'Isyana Sarasvati - Lexicon (Official Music Video)',
    id: 'J-c_aSM6hsc'
  },
  {
    title: 'Pamungkas - To The Bone (Official Music Video)',
    id: '8O_7N-V0j5A'
  }
];

async function updateVideos() {
  try {
    const records = await Video.findAll();
    console.log(`Updating ${records.length} videos...`);
    
    for (let i = 0; i < records.length; i++) {
      const videoData = videos[i % videos.length];
      records[i].title = videoData.title;
      records[i].videoUrl = `https://www.youtube.com/watch?v=${videoData.id}`;
      records[i].thumbnailUrl = `https://i.ytimg.com/vi/${videoData.id}/maxresdefault.jpg`;
      await records[i].save();
      console.log(`  Updated: ${videoData.title}`);
    }
    
    console.log('Videos updated successfully.');
  } catch (error) {
    console.error('Failed to update videos:', error);
  } finally {
    await sequelize.close();
  }
}

updateVideos();
