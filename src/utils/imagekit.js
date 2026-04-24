const ImageKit = require('imagekit');
const fs = require('fs');

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

const uploadToImageKit = async (file) => {
  try {
    const fileContent = fs.readFileSync(file.path);
    const result = await imagekit.upload({
      file: fileContent,
      fileName: file.filename,
      folder: '/music_app_assets'
    });
    return result.url;
  } catch (error) {
    throw new Error('ImageKit upload failed: ' + error.message);
  }
};

module.exports = {
  imagekit,
  uploadToImageKit
};
