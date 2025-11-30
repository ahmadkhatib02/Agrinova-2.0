// cleanupOrphanedPlants.js
const mongoose = require("mongoose");
const User = require("./models/userModel");
const Plant = require("./models/plantModel");
const dotenv = require("dotenv");
dotenv.config();

async function cleanupOrphanedPlants() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    // Get all users first to see what we're working with
    const users = await User.find();
    console.log(`Found ${users.length} users`);

    // Get all valid plant IDs
    const validPlantIds = await Plant.find().distinct("_id");
    console.log(`Found ${validPlantIds.length} valid plants`);
    console.log("Valid plant IDs:", validPlantIds);

    // Check each user's plants array
    for (const user of users) {
      console.log(`User ${user.email} has plants:`, user.plants);
    }

    // Remove invalid plant references from all users
    const result = await User.updateMany(
      { plants: { $exists: true, $ne: [] } }, // Only update users with plants
      { $pull: { plants: { $nin: validPlantIds } } }
    );

    console.log(`Cleanup completed. Modified ${result.modifiedCount} users.`);

    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  } catch (err) {
    console.error("Cleanup failed:", err);
  }
}

cleanupOrphanedPlants();
