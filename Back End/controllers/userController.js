const mongoose = require("mongoose");
const User = require("./../models/userModel");

exports.createUser = async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.status(201).json({
            status: "success",
            data: {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                isDarkMode: user.isDarkMode,
                plants: user.plants
            }
        });
    } catch (err){
        res.status(400).json({status: "fail", message: err.message});
    }
};

exports.getUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.json({ status: "success", results: users.length, data: users});
    } catch (err){
        res.status(500).json({ status: "error", message: err.message});
    }
};

exports.getUser = async (req, res) => {
    try {
        if (!mongoose.isValidObjectID(req.params.id))
            return res.status(400).json({status: "fail", message: "Invalid id"});

        const user = await User.findById(req.params.id);
        if(!user) return res.status(400).json({status: "fail", message: "Not Found"});
        res.json({status: "success", data: user});
    } catch (err){
        res.status(500).json({status: "error", message: err.message});
    }
};

exports.updateUser = async (req, res) => {
    try {
        if(!mongoose.isValidObjectID(req.params.id))
            return res.status(400).json({ status: "fail", message: "Invalid id"});

        const {password, ...safe} = req.body;
        const user = await User.findByIdAndUpdate(req.params.id, safe, {
            new: true,
            runValidators: true
        });
        if(!user) return res.status(404).json({status: "fail", message: "Not found"});
        res.json({status: "success", data: user});
    } catch (err){
        res.status(400).json({ status: "fail", message: err.message});
    }
};

exports.deleteUser = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id))
      return res.status(400).json({ status: "fail", message: "Invalid id" });

    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ status: "fail", message: "Not found" });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

