const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./src/models/userModel");
const Recipe = require("./src/models/recipeModel");
const { connectDB } = require("./src/db/db");

dotenv.config();

const clearAllStaticRecipes = async () => {
    try {
        await connectDB();
        await Recipe.deleteMany({});
        console.log("All static recipes removed successfully!");
        process.exit();
    } catch (err) {
        console.error("Error clearing recipes:", err.message);
        process.exit(1);
    }
};

clearAllStaticRecipes();
