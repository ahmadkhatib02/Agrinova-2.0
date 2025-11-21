const dotenv = require("dotenv");
dotenv.config();
const { GoogleGenAI } = require("@google/genai");

// TODO: Add the plantdisease database find
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const judgePlantDisease = async (prediction, advice) => {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `You are given a plant diseace model prediction and advice as below:
  Prediction: ${prediction}
  Advice: ${advice}
  You also have access to an avaliable database of the plant diseases concerning our plant
  Your task is to analyze the prediction and advice, cross-reference it with the database, and determine if the diagnosis is accurate.
  If the diagnosis is accurate, respond with "accurate".
  If the diagnosis is inaccurate, provide the correct diagnosis, you must extract the diagnosis from the database.`,
  });
};
