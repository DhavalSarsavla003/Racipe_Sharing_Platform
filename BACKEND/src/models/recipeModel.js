const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    ingredients: {
        type: [String],
        required: true
    },
    steps: {
        type: [String],
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ["Desserts", "Main Courses", "Breakfast", "Lunch", "Dinner", "Snacks", "Beverages", "Other"]
    },
    calories: {
        type: Number,
        default: 0
    },
    prepTime: {
        type: String,
        default: "15 mins"
    },
    cookTime: {
        type: String,
        default: "30 mins"
    },
    servings: {
        type: Number,
        default: 4
    },
    imageUrl: {
        type: String,
        default: ""
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Recipe", recipeSchema);
