const Recipe = require("../models/recipeModel");

const getAllRecipes = async (req, res) => {
    try {
        const { keyword, category } = req.query;
        let query = {};

        if (keyword) {
            query.$or = [
                { title: { $regex: keyword, $options: "i" } },
                { description: { $regex: keyword, $options: "i" } },
                { ingredients: { $regex: keyword, $options: "i" } }
            ];
        }

        if (category && category !== "All") {
            query.category = category;
        }

        const recipes = await Recipe.find(query)
            .populate("author", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json(recipes);
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
};

const getRecipeById = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id).populate("author", "name email");
        if (recipe) {
            res.status(200).json(recipe);
        } else {
            res.status(404).json({ message: "Recipe not found" });
        }
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
};

const createRecipe = async (req, res) => {
    try {
        const { title, description, ingredients, steps, category, calories, prepTime, cookTime, servings, imageUrl } = req.body;

        if (!title || !description) {
            return res.status(400).json({ message: "Title and description are required" });
        }

        let parsedIngredients = [];
        if (typeof ingredients === "string") {
            parsedIngredients = ingredients.split("\n").map(i => i.trim()).filter(Boolean);
        } else if (Array.isArray(ingredients)) {
            parsedIngredients = ingredients;
        }

        let parsedSteps = [];
        if (typeof steps === "string") {
            parsedSteps = steps.split("\n").map(s => s.trim()).filter(Boolean);
        } else if (Array.isArray(steps)) {
            parsedSteps = steps;
        }

        let finalImageUrl = imageUrl || "";
        if (req.file) {
            finalImageUrl = `/uploads/${req.file.filename}`;
        }

        const recipe = new Recipe({
            title,
            description,
            ingredients: parsedIngredients,
            steps: parsedSteps,
            category: category || "Main Courses",
            calories: Number(calories) || 0,
            prepTime: prepTime || "15 mins",
            cookTime: cookTime || "30 mins",
            servings: Number(servings) || 4,
            imageUrl: finalImageUrl,
            author: req.user._id
        });

        const createdRecipe = await recipe.save();
        res.status(201).json(createdRecipe);
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
};

const updateRecipe = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);

        if (!recipe) {
            return res.status(404).json({ message: "Recipe not found" });
        }

        if (recipe.author.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: "Not authorized to edit this recipe" });
        }

        const { title, description, ingredients, steps, category, calories, prepTime, cookTime, servings, imageUrl } = req.body;

        if (title) recipe.title = title;
        if (description) recipe.description = description;
        if (category) recipe.category = category;
        if (calories !== undefined) recipe.calories = Number(calories);
        if (prepTime) recipe.prepTime = prepTime;
        if (cookTime) recipe.cookTime = cookTime;
        if (servings !== undefined) recipe.servings = Number(servings);

        if (ingredients) {
            if (typeof ingredients === "string") {
                recipe.ingredients = ingredients.split("\n").map(i => i.trim()).filter(Boolean);
            } else if (Array.isArray(ingredients)) {
                recipe.ingredients = ingredients;
            }
        }

        if (steps) {
            if (typeof steps === "string") {
                recipe.steps = steps.split("\n").map(s => s.trim()).filter(Boolean);
            } else if (Array.isArray(steps)) {
                recipe.steps = steps;
            }
        }

        if (req.file) {
            recipe.imageUrl = `/uploads/${req.file.filename}`;
        } else if (imageUrl !== undefined) {
            recipe.imageUrl = imageUrl;
        }

        const updatedRecipe = await recipe.save();
        res.status(200).json(updatedRecipe);
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
};

const deleteRecipe = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);

        if (!recipe) {
            return res.status(404).json({ message: "Recipe not found" });
        }

        if (recipe.author.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: "Not authorized to delete this recipe" });
        }

        await recipe.deleteOne();
        res.status(200).json({ message: "Recipe removed successfully" });
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
};

const getMyRecipes = async (req, res) => {
    try {
        const recipes = await Recipe.find({ author: req.user._id }).sort({ createdAt: -1 });
        res.status(200).json(recipes);
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
};

module.exports = {
    getAllRecipes,
    getRecipeById,
    createRecipe,
    updateRecipe,
    deleteRecipe,
    getMyRecipes
};
