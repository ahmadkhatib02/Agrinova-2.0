const dotenv = require("dotenv");
const { GoogleGenAI } = require("@google/genai");
const streamToBase64 = require("../middlewares/streamToBase64.js");

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

module.exports = async (req, res) => {
  try {
    const contents = [
      {
        inlineData: {
          mimeType: req.headers["content-type"] || "image/jpeg",
          data: req.base64Image,
        },
      },
      {
        text: `Tell me in one word if the Plant is healthy or not looking at the leaf provided. 
        Specify the type of the disease
        I want the response to be of this example:
         {healthy/unhealthy}
        {Plant Name}
        {type of disease} (if not healthy just put an empty string)
         `,
      },
    ];

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents,
      config: {
        thinkingConfig: {
          thinkingBudget: 0,
          systemInstruction:
            "You are an expert plant pathologist specializing in visual diagnosis of leaf health. ",
        },
      },
    });

    const [plantStatus, plantType, disease] = response.text.split("\n");

    res.status(200).json({
      status: "success",
      plantStatus,
      plantType,
      disease,
    });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};
