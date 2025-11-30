const mongoose = require("mongoose");

const plantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Plant name is required"],
  },
  type: {
    type: String,
    required: [true, "Plant type is required"],
  },
  ph: {
    type: Number,
    required: [true, "Soil pH level is required"],
    min: [0, "pH level cannot be less than 0"],
    max: [14, "pH level cannot be more than 14"],
  },
  humidity: {
    type: Number,
    required: [true, "Soil humidity level is required"],
    min: [0, "Humidity cannot be less than 0%"],
    max: [100, "Humidity cannot be more than 100%"],
  },
  Nitrogen: {
    type: Number,
    required: [true, "Nitrogen level is required"],
    min: [0, "Nitrogen level cannot be less than 0 ppm"],
    max: [500, "Nitrogen level cannot be more than 500 ppm"],
  },
  Phosphorus: {
    type: Number,
    required: [true, "Phosphorus level is required"],
    min: [0, "Phosphorus level cannot be less than 0 ppm"],
    max: [500, "Phosphorus level cannot be more than 500 ppm"],
  },
  Potassium: {
    type: Number,
    required: [true, "Potassium level is required"],
    min: [0, "Potassium level cannot be less than 0 ppm"],
    max: [500, "Potassium level cannot be more than 500 ppm"],
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "User ID is required"],
  },
});

plantSchema.post("save", async function (plant) {
  console.log("New plant added:", plant);
  try {
    const User = require("./userModel");
    await User.findByIdAndUpdate(plant.userId, {
      $push: { plants: plant._id },
    });
  } catch (err) {
    console.error("Error updating users with new plant:", err);
  }
});

plantSchema.post("findOneAndDelete", async function (doc) {
  if (doc) {
    console.log("Plant deleted:", doc);
    try {
      const User = require("./userModel");
      await User.findByIdAndUpdate(doc.userId, {
        $pull: { plants: doc._id },
      });
    } catch (err) {
      console.error("Error removing plant from user:", err);
    }
  }
});

plantSchema.post(
  "deleteOne",
  { document: true, query: false },
  async function (doc) {
    if (this) {
      console.log("Plant deleted (deleteOne):", this);
      try {
        const User = require("./userModel");
        await User.findByIdAndUpdate(this.userId, {
          $pull: { plants: this._id },
        });
      } catch (err) {
        console.error("Error removing plant from user:", err);
      }
    }
  }
);

const Plant = mongoose.model("Plant", plantSchema);

module.exports = Plant;
