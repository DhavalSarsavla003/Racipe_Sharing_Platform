import React, { useState } from "react";

export function RecipeForm({ initialData = {}, onSubmit, isSubmitting = false }) {
    const [title, setTitle] = useState(initialData.title || "");
    const [description, setDescription] = useState(initialData.description || "");
    const [category, setCategory] = useState(initialData.category || "Main Courses");
    const [calories, setCalories] = useState(initialData.calories || "");
    const [prepTime, setPrepTime] = useState(initialData.prepTime || "15 mins");
    const [cookTime, setCookTime] = useState(initialData.cookTime || "30 mins");
    const [servings, setServings] = useState(initialData.servings || "4");
    const [ingredients, setIngredients] = useState(
        Array.isArray(initialData.ingredients) ? initialData.ingredients.join("\n") : initialData.ingredients || ""
    );
    const [steps, setSteps] = useState(
        Array.isArray(initialData.steps) ? initialData.steps.join("\n") : initialData.steps || ""
    );
    const [imageUrl, setImageUrl] = useState(initialData.imageUrl || "");
    const [imageFile, setImageFile] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("title", title);
        formData.append("description", description);
        formData.append("category", category);
        formData.append("calories", calories);
        formData.append("prepTime", prepTime);
        formData.append("cookTime", cookTime);
        formData.append("servings", servings);
        formData.append("ingredients", ingredients);
        formData.append("steps", steps);
        if (imageFile) {
            formData.append("image", imageFile);
        } else {
            formData.append("imageUrl", imageUrl);
        }
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="card shadow-sm border-0 p-4 bg-white">
            <div className="mb-3">
                <label className="form-label fw-semibold">Recipe Title</label>
                <input
                    type="text"
                    className="form-control"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    placeholder="e.g. Chicken Vesuvio"
                />
            </div>

            <div className="row">
                <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Category</label>
                    <select
                        className="form-select"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        required
                    >
                        <option value="Desserts">Desserts</option>
                        <option value="Main Courses">Main Courses</option>
                        <option value="Breakfast">Breakfast</option>
                        <option value="Lunch">Lunch</option>
                        <option value="Dinner">Dinner</option>
                        <option value="Snacks">Snacks</option>
                        <option value="Beverages">Beverages</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div className="col-md-6 mb-3">
                    <label className="form-label fw-semibold">Calories</label>
                    <input
                        type="number"
                        className="form-control"
                        value={calories}
                        onChange={(e) => setCalories(e.target.value)}
                        placeholder="e.g. 500"
                    />
                </div>
            </div>

            <div className="row">
                <div className="col-md-4 mb-3">
                    <label className="form-label fw-semibold">Prep Time</label>
                    <input
                        type="text"
                        className="form-control"
                        value={prepTime}
                        onChange={(e) => setPrepTime(e.target.value)}
                        placeholder="e.g. 15 mins"
                    />
                </div>
                <div className="col-md-4 mb-3">
                    <label className="form-label fw-semibold">Cook Time</label>
                    <input
                        type="text"
                        className="form-control"
                        value={cookTime}
                        onChange={(e) => setCookTime(e.target.value)}
                        placeholder="e.g. 30 mins"
                    />
                </div>
                <div className="col-md-4 mb-3">
                    <label className="form-label fw-semibold">Servings</label>
                    <input
                        type="number"
                        className="form-control"
                        value={servings}
                        onChange={(e) => setServings(e.target.value)}
                        placeholder="e.g. 4"
                    />
                </div>
            </div>

            <div className="mb-3">
                <label className="form-label fw-semibold">Description</label>
                <textarea
                    className="form-control"
                    rows="3"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    placeholder="Short overview of the recipe..."
                ></textarea>
            </div>

            <div className="mb-3">
                <label className="form-label fw-semibold">Ingredients (one per line)</label>
                <textarea
                    className="form-control"
                    rows="5"
                    value={ingredients}
                    onChange={(e) => setIngredients(e.target.value)}
                    required
                    placeholder={"1/2 cup olive oil\n5 cloves garlic\n2 potatoes"}
                ></textarea>
            </div>

            <div className="mb-3">
                <label className="form-label fw-semibold">Instructions / Steps (one per line)</label>
                <textarea
                    className="form-control"
                    rows="5"
                    value={steps}
                    onChange={(e) => setSteps(e.target.value)}
                    required
                    placeholder={"Preheat oven to 375°F.\nHeat oil in skillet.\nCook for 30 mins."}
                ></textarea>
            </div>

            <div className="row mb-3">
                <div className="col-md-6 mb-2">
                    <label className="form-label fw-semibold">Image URL</label>
                    <input
                        type="url"
                        className="form-control"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        placeholder="https://example.com/image.jpg"
                    />
                </div>
                <div className="col-md-6 mb-2">
                    <label className="form-label fw-semibold">Or Upload Image File</label>
                    <input
                        type="file"
                        className="form-control"
                        accept="image/*"
                        onChange={(e) => setImageFile(e.target.files[0])}
                    />
                </div>
            </div>

            <button type="submit" className="btn btn-success fw-bold w-100" disabled={isSubmitting}>
                {isSubmitting ? (
                    <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Saving Recipe...
                    </>
                ) : (
                    "Save Recipe"
                )}
            </button>
        </form>
    );
}
