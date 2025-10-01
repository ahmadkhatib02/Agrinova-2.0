const express = require("express");
const npkController = require("./../controllers/npkController.js");

const router = express.Router();

router.post("/", npkController);

module.exports = router;
