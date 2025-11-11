const express = require("express");
const app = express();
const npkRouter = require("./routers/npkRouter.js");
const dotenv = require("dotenv");
const userRouter = require("./routers/userRouter.js");
const plantRouter = require("./routers/plantRouter.js");
const plantDataRouter = require("./routers/plantDataRouter.js");

dotenv.config();
const PORT = 3000;

app.use(express.json());

app.use("/api/v1/npk", npkRouter);
app.use("api/v1/users", userRouter);
app.use("api/v1/plants", plantRouter);
app.use("api/v1/plant-data", plantDataRouter);

app.listen(PORT, () => {
  console.log(`app listening on port ${PORT}`);
});
