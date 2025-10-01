const dotenv = require("dotenv");
const { GoogleGenAI } = require("@google/genai");
const fs = require("fs");
const path = require("path");

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

module.exports = async (req, res) => {
  try {
    const chunks = [];
    for await (const chunk of req) {
      chunks.push(chunk);
    }
    const buffer = Buffer.concat(chunks);
    const base64Image = buffer.toString("base64");

    const contents = [
      {
        inlineData: {
          mimeType: req.headers["content-type"] || "image/jpeg",
          data: base64Image,
        },
      },
      { text: "Caption this image in one phrase." },
    ];

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents,
    });

    res.json({
      status: "success",
      caption: response.text,
    });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};
