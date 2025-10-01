const express = require("express");
const app = express();
const npkRouter = require("./routers/npkRouter.js");
const dotenv = require("dotenv");

dotenv.config();
const PORT = 3000;

app.use(express.json());

app.use("/api/v1/npk", npkRouter);

app.listen(PORT, () => {
  console.log(`app listening on port ${PORT}`);
});
