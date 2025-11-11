const express = require("express");
const plantDataController = require("./../controllers/plantDataController");
const router = express.Router();

router.route("/")
    .post(plantDataController.createPlantData)
    .get(plantDataController.getAllPlantData);

router.route("/:id")
    .get(plantDataController.getPlantData)
    .patch(plantDataController.updatePlantData)
    .delete(plantDataController.deletePlantData);

module.exports = router;

