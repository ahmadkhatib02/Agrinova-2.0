const mongoose = require("mongoose");
const Plant = require("./../models/plantModel");

exports.createPlant = async (req, res) => {
  try {
    const plant = await Plant.create(req.body); // validators fire here
    res.status(201).json({ status: "success", data: plant });
  } catch (err) {
    res.status(400).json({ status: "fail", message: err.message });
  }
};

exports.getPlants = async (req, res) => {
  try {
    const filter = {};
    if (req.query.type) filter.type = req.query.type;
    if (req.query.userId) filter.userId = req.query.userId;
    const plants = await Plant.find(filter);
    res.json({ status: "success", results: plants.length, data: plants });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

exports.getPlant = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ status: "fail", message: "Invalid id" });

    const plant = await Plant.findById(req.params.id);
    if (!plant)
      return res.status(404).json({ status: "fail", message: "Not found" });
    res.json({ status: "success", data: plant });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

exports.updatePlant = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ status: "fail", message: "Invalid id" });

    const plant = await Plant.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!plant)
      return res.status(404).json({ status: "fail", message: "Not found" });
    res.json({ status: "success", data: plant });
  } catch (err) {
    res.status(400).json({ status: "fail", message: err.message });
  }
};

exports.deletePlant = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ status: "fail", message: "Invalid id" });

    const plant = await Plant.findByIdAndDelete(req.params.id);
    if (!plant)
      return res.status(404).json({ status: "fail", message: "Not found" });
    res.status(200).json({
      status: "success",
      message: "Plant deleted successfully",
    });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};
