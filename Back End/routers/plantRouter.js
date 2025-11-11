const express = require("express");
const plantController = require("./../controllers/plantController");
const router = express.Router();

router.route("/")
    .post(plantController.createPlant)
    .get(plantController.getPlants);

router.route("/:id")
    .get(plantController.getPlant)
    .patch(plantController.updatePlant)
    .delete(plantController.deletePlant);

module.exports = router;


