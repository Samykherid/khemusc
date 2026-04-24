'use strict';
const { v4: uuidv4 } = require('uuid');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const adminId = '00000000-0000-4000-a000-000000000002';

    await queryInterface.bulkInsert('Products', [
      {
        id: uuidv4(),
        name: 'Gitar Elektrik Fender Stratocaster',
        description: 'Gitar legendaris dengan desain ikonik dan suara jernih.',
        price: 15000000,
        stock: 5,
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/guitar_CmzQDjb64.png',
        is_active: true,
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        name: 'Keyboard Yamaha PSR-E473',
        description: 'Keyboard serbaguna cocok untuk pemula hingga profesional.',
        price: 5500000,
        stock: 12,
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/guitar_CmzQDjb64.png',
        is_active: true,
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        name: 'Drum Set Tama Imperialstar',
        description: 'Set drum lengkap dengan kualitas suara perkusi yang mantap.',
        price: 12000000,
        stock: 3,
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/guitar_CmzQDjb64.png',
        is_active: true,
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        name: 'Mikrofon Shure SM58',
        description: 'Mikrofon vokal standar industri, tahan banting dan jernih.',
        price: 1800000,
        stock: 25,
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/guitar_CmzQDjb64.png',
        is_active: true,
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        name: 'Bass Ibanez SR300E',
        description: 'Gitar bass elektrik dengan neck ramping dan pickup aktif.',
        price: 4500000,
        stock: 8,
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/guitar_CmzQDjb64.png',
        is_active: true,
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        name: 'Speaker Monitor Yamaha HS5',
        description: 'Speaker monitor studio untuk mixing dan mastering yang akurat.',
        price: 6000000,
        stock: 10,
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/guitar_CmzQDjb64.png',
        is_active: true,
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        name: 'Audio Interface Focusrite Scarlett 2i2',
        description: 'Soundcard USB populer untuk rekaman berkualitas tinggi.',
        price: 3200000,
        stock: 15,
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/guitar_CmzQDjb64.png',
        is_active: true,
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        name: 'Headphone Audio-Technica ATH-M50x',
        description: 'Headphone studio monitor dengan detail suara luar biasa.',
        price: 2500000,
        stock: 20,
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/guitar_CmzQDjb64.png',
        is_active: true,
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        name: 'Ukulele Mahalo Rainbow',
        description: 'Ukulele soprano yang ceria dan mudah dimainkan.',
        price: 450000,
        stock: 30,
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/guitar_CmzQDjb64.png',
        is_active: true,
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        name: 'Efek Gitar Boss DS-1 Distortion',
        description: 'Pedal distorsi klasik yang wajib dimiliki setiap gitaris rock.',
        price: 950000,
        stock: 18,
        image_url: 'https://ik.imagekit.io/bhn4xsibhn/samples/guitar_CmzQDjb64.png',
        is_active: true,
        created_by: adminId,
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Products', null, {});
  }
};
