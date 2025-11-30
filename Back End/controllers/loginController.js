const bcrypt = require("bcryptjs");
const User = require("./../models/userModel.js");

module.exports = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(400).json({
        status: "fail",
        message: "Invalid email or password",
      });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ status: "fail", message: "Invalid email or password" });
    }
    res.status(200).json({
      status: "success",
      message: "Login successful",
      id: user.id,
    });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};
