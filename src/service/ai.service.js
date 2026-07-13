const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function genrateCaption(base64ImageFile) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      "Caption this image. tapori language, you used hastags and emojis in the caption, you genrate single caption for the image",
      {
        inlineData: {
          data: base64ImageFile,
          mimeType: "image/jpeg",
        },
      },
    ],
  });

  return response.text;
}

module.exports = genrateCaption;
