const ImageKit = require("@imagekit/nodejs");

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

const url = client.helper.buildSrc({
  urlEndpoint: "https://ik.imagekit.io/your_imagekit_id",
  src: "/path/to/image.jpg",
});

async function uploadFile(file, filename) {
  const result = await client.files.upload({
    file: file,
    fileName: filename,
  });

  return result;
}

module.exports = uploadFile;
