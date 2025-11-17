const express = require("express");
const detectDisease = require("../controllers/plantDiseaceDectionController.js");
const upload = require("../middlewares/upload.js");

const router = express.Router();

router.post("/", upload.single("img"), detectDisease);

module.exports = router;
