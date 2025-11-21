const fs = require("fs");
const gradioClientPromise = require("../services/gradioClient");

const detectDisease = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image file uploaded" });
    }

    const imageBuffer = fs.readFileSync(req.file.path);
    const blob = new Blob([imageBuffer], {
      type: req.file.mimetype || "image/jpeg",
    });

    const gradioClient = await gradioClientPromise;

    const result = await gradioClient.predict("/predict", {
      img: blob,
    });

    const prediction = result.data[0];
    const advice = result.data[1];

    fs.unlinkSync(req.file.path);

    //gemini prediction

    return res.json({ prediction, advice });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Error processing image" });
  }
};

module.exports = detectDisease;
