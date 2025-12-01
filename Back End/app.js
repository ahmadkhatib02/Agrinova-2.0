const express = require("express");
const app = express();
const npkRouter = require("./routers/npkRouter.js");
const dotenv = require("dotenv");
const userRouter = require("./routers/userRouter.js");
const plantRouter = require("./routers/plantRouter.js");
const plantDataRouter = require("./routers/plantDataRouter.js");
const plantDiseaseDetectionRouter = require("./routers/plantDiseaseDetectionRouter.js");
const mongoose = require("mongoose");
const loginRouter = require("./routers/loginRouter.js");
const cors = require("cors");


dotenv.config();
const PORT = 3000;

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:8080", // CHANGE THIS if your frontend runs on another port
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use("/api/v1/login", loginRouter);
app.use("/api/v1/npk", npkRouter);
app.use("/api/v1/users", userRouter);
app.use("/api/v1/plants", plantRouter);
app.use("/api/v1/plant-data", plantDataRouter);
app.use("/api/v1/plant-disease-detection", plantDiseaseDetectionRouter);

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_DATABASE, {
      dbName: "Agrinova",
    });
    console.log("✅ MongoDB connected successfully");

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  }
})();

app.listen(PORT, () => {
  console.log(`app listening on port ${PORT}`);
});
