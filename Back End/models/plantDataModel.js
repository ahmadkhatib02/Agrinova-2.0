const mongoose = require("mongoose");

const plantDataSchema = new mongoose.Schema({
  type: {
    type: String,
    required: [true, "Plant type is required"],
  },
  optimalPhRange: {
    min: {
      type: Number,
      required: [true, "Minimum pH level is required"],
    },
    max: {
      type: Number,
      required: [true, "Maximum pH level is required"],
    },
  },
  optimalHumidityRange: {
    min: {
      type: Number,
      required: [true, "Minimum humidity level is required"],
    },
    max: {
      type: Number,
      required: [true, "Maximum humidity level is required"],
    },
  },
  optimalNitrogenRange: {
    min: {
      type: Number,
      required: [true, "Minimum Nitrogen level is required"],
    },
    max: {
      type: Number,
      required: [true, "Maximum Nitrogen level is required"],
    },
  },
  optimalPhosphorusRange: {
    min: {
      type: Number,
      required: [true, "Minimum Phosphorus level is required"],
    },
    max: {
      type: Number,
      required: [true, "Maximum Phosphorus level is required"],
    },
  },
  optimalPotassiumRange: {
    min: {
      type: Number,
      required: [true, "Minimum Potassium level is required"],
    },
    max: {
      type: Number,
      required: [true, "Maximum Potassium level is required"],
    },
  },
});

const PlantData = mongoose.model("PlantData", plantDataSchema);
module.exports = PlantData;
