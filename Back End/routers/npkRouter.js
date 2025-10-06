const express = require("express");
const npkController = require("./../controllers/npkController.js");
const streamToBase64 = require("./../middlewares/streamToBase64.js");

const router = express.Router();

router.post("/", streamToBase64, npkController);

module.exports = router;
