const mongoose = require("mongoose");
const PlantData = require("./../models/plantDataModel");

exports.createPlantData = async (req, res) => {
  try {
    const doc = await PlantData.create(req.body); // nested min/max validated
    res.status(201).json({ status: "success", data: doc });
  } catch (err) {
    res.status(400).json({ status: "fail", message: err.message });
  }
};

exports.getAllPlantData = async (req, res) => {
  try {
    const filter = {};
    if (req.query.type) filter.type = req.query.type;
    const docs = await PlantData.find(filter);
    res.json({ status: "success", results: docs.length, data: docs });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

exports.getPlantData = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ status: "fail", message: "Invalid id" });

    const doc = await PlantData.findById(req.params.id);
    if (!doc) return res.status(404).json({ status: "fail", message: "Not found" });
    res.json({ status: "success", data: doc });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

exports.updatePlantData = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ status: "fail", message: "Invalid id" });

    const doc = await PlantData.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!doc) return res.status(404).json({ status: "fail", message: "Not found" });
    res.json({ status: "success", data: doc });
  } catch (err) {
    res.status(400).json({ status: "fail", message: err.message });
  }
};

exports.deletePlantData = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ status: "fail", message: "Invalid id" });

    const doc = await PlantData.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ status: "fail", message: "Not found" });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};