const postModel = require("../models/post.model");
const genrateCaption = require("../service/ai.service");
const uploadFile = require("../service/storage.service");
const { v4: uuidv4 } = require("uuid");

async function createPostController(req, res) {
  const file = req.file;
  console.log("file", file);

  const base64Image = Buffer.from(file.buffer).toString("base64");

  const caption = await genrateCaption(base64Image);
  const result = await uploadFile(file.buffer, `${uuidv4()}`);

  res.status(200).json({
    caption,
    result,
  });
}

module.exports = { createPostController };
