'use strict';
const { v4: uuidv4 } = require('uuid');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Merches', [
      {
        id: uuidv4(),
        name: 'Kaos Tulus Manusia',
        description: 'Kaos official album Manusia warna hitam bahan katun premium.',
        price: 250000,
        stock: 50,
        image_url: 'https://res.cloudinary.com/demo/image/upload/v1/tulus_merch.jpg',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        name: 'Jaket Hoodie Sheila on 7',
        description: 'Hoodie warna navy dengan bordir logo Sheila on 7.',
        price: 450000,
        stock: 30,
        image_url: 'https://res.cloudinary.com/demo/image/upload/v1/so7_hoodie.jpg',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        name: 'Topi Synchronize Fest',
        description: 'Topi model baseball dengan logo festival warna-warni.',
        price: 150000,
        stock: 100,
        image_url: 'https://res.cloudinary.com/demo/image/upload/v1/sf_hat.jpg',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        name: 'Tote Bag Hindia',
        description: 'Tas kanvas dengan desain artwork Menari dengan Bayangan.',
        price: 120000,
        stock: 80,
        image_url: 'https://res.cloudinary.com/demo/image/upload/v1/hindia_tote.jpg',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        name: 'Sticker Pack Noah',
        description: 'Kumpulan stiker desain eksklusif band Noah.',
        price: 50000,
        stock: 200,
        image_url: 'https://res.cloudinary.com/demo/image/upload/v1/noah_stickers.jpg',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        name: 'Gantungan Kunci Dewa 19',
        description: 'Gantungan kunci logam dengan bentuk logo Baladewa.',
        price: 75000,
        stock: 150,
        image_url: 'https://res.cloudinary.com/demo/image/upload/v1/dewa_keychain.jpg',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        name: 'Poster Java Jazz 2024',
        description: 'Poster ukuran A2 dengan jajaran penampil festival.',
        price: 85000,
        stock: 120,
        image_url: 'https://res.cloudinary.com/demo/image/upload/v1/jjf_poster.jpg',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        name: 'Tumblr Raisa',
        description: 'Botol minum stainless steel dengan grafir nama Raisa.',
        price: 180000,
        stock: 40,
        image_url: 'https://res.cloudinary.com/demo/image/upload/v1/raisa_tumblr.jpg',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        name: 'Lanyard Soundrenaline',
        description: 'Tali id card dengan desain festival Soundrenaline.',
        price: 35000,
        stock: 300,
        image_url: 'https://res.cloudinary.com/demo/image/upload/v1/sound_lanyard.jpg',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        name: 'Kaset Pita Pamungkas - Walk The Talk',
        description: 'Edisi terbatas kaset pita album perdana Pamungkas.',
        price: 150000,
        stock: 20,
        image_url: 'https://res.cloudinary.com/demo/image/upload/v1/pamungkas_cassette.jpg',
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Merches', null, {});
  }
};
