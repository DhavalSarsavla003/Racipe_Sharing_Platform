import API from "./api";

export const getRecipes = async (keyword = "", category = "") => {
    const response = await API.get("/recipes", {
        params: { keyword, category }
    });
    return response.data;
};

export const getRecipeById = async (id) => {
    const response = await API.get(`/recipes/${id}`);
    return response.data;
};

export const createRecipe = async (recipeData) => {
    const response = await API.post("/recipes", recipeData);
    return response.data;
};

export const updateRecipe = async (id, recipeData) => {
    const response = await API.put(`/recipes/${id}`, recipeData);
    return response.data;
};

export const deleteRecipe = async (id) => {
    const response = await API.delete(`/recipes/${id}`);
    return response.data;
};

export const getMyRecipes = async () => {
    const response = await API.get("/recipes/my-recipes");
    return response.data;
};
