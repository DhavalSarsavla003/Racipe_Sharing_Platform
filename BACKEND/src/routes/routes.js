const express = require("express");
const router = express.Router();
const {
    registerUser,
    loginUser,
    getUserProfile,
    updateUserProfile
} = require("../controllers/userController");
const {
    getAllRecipes,
    getRecipeById,
    createRecipe,
    updateRecipe,
    deleteRecipe,
    getMyRecipes
} = require("../controllers/recipeController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.post("/users/register", registerUser);
router.post("/users/login", loginUser);
router.get("/users/profile", protect, getUserProfile);
router.put("/users/profile", protect, updateUserProfile);

router.get("/recipes", getAllRecipes);
router.post("/recipes", protect, upload.single("image"), createRecipe);
router.get("/recipes/my-recipes", protect, getMyRecipes);
router.get("/recipes/:id", getRecipeById);
router.put("/recipes/:id", protect, upload.single("image"), updateRecipe);
router.delete("/recipes/:id", protect, deleteRecipe);

module.exports = router;
