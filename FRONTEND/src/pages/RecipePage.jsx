import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getRecipeById } from "../services/recipeService";

export function RecipePage() {
    const { id } = useParams();
    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchRecipe = async () => {
            try {
                const data = await getRecipeById(id);
                setRecipe(data);
            } catch (err) {
                setError("Recipe not found");
            } finally {
                setLoading(false);
            }
        };
        fetchRecipe();
    }, [id]);

    const getImageSrc = (url) => {
        if (!url) return "https://via.placeholder.com/600x400?text=Recipe+Image";
        if (url.startsWith("/uploads")) return `http://localhost:5000${url}`;
        return url;
    };

    if (loading) {
        return (
            <div className="text-center my-5 py-5">
                <div className="spinner-border text-success" role="status"></div>
            </div>
        );
    }

    if (error || !recipe) {
        return (
            <div className="container py-5 text-center">
                <div className="alert alert-danger mb-4">{error || "Recipe not found"}</div>
                <Link to="/" className="btn btn-success">Back to Home</Link>
            </div>
        );
    }

    return (
        <div className="container pb-5">
            <Link to="/" className="btn btn-outline-secondary mb-4">
                <i className="bi bi-arrow-left me-1"></i> Back to Recipes
            </Link>

            <div className="card shadow-sm border-0 overflow-hidden bg-white">
                <div className="row g-0">
                    <div className="col-md-5 text-center bg-light p-4 d-flex align-items-center justify-content-center">
                        <img
                            src={getImageSrc(recipe.imageUrl)}
                            alt={recipe.title}
                            className="img-fluid rounded shadow-sm object-fit-cover"
                            style={{ maxHeight: "350px", width: "100%" }}
                        />
                    </div>
                    <div className="col-md-7 p-4 d-flex flex-column justify-content-between">
                        <div>
                            <div className="d-flex align-items-center gap-2 mb-2">
                                <span className="badge bg-success fs-6">{recipe.category}</span>
                                {recipe.calories > 0 && (
                                    <span className="badge bg-info text-dark fs-6">{recipe.calories} Calories</span>
                                )}
                            </div>
                            <h2 className="fw-bold text-dark mb-2">{recipe.title}</h2>
                            <p className="text-muted mb-3">{recipe.description}</p>
                            
                            <div className="row text-center bg-light p-2 rounded mb-3 g-2">
                                <div className="col-4 border-end">
                                    <small className="text-muted d-block">Prep Time</small>
                                    <strong className="text-dark">{recipe.prepTime || "15 mins"}</strong>
                                </div>
                                <div className="col-4 border-end">
                                    <small className="text-muted d-block">Cook Time</small>
                                    <strong className="text-dark">{recipe.cookTime || "30 mins"}</strong>
                                </div>
                                <div className="col-4">
                                    <small className="text-muted d-block">Servings</small>
                                    <strong className="text-dark">{recipe.servings || 4}</strong>
                                </div>
                            </div>
                        </div>

                        {recipe.author && (
                            <div className="text-muted small border-top pt-2">
                                Posted by <strong>{recipe.author.name}</strong>
                            </div>
                        )}
                    </div>
                </div>

                <div className="p-4 border-top">
                    <div className="row g-4">
                        <div className="col-md-5">
                            <h4 className="fw-bold text-success mb-3">
                                <i className="bi bi-basket me-2"></i>Ingredients
                            </h4>
                            <ul className="list-group list-group-flush">
                                {recipe.ingredients.map((ing, idx) => (
                                    <li key={idx} className="list-group-item bg-transparent ps-0 border-bottom-0 py-1">
                                        <i className="bi bi-check-circle-fill text-success me-2"></i>
                                        {ing}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="col-md-7">
                            <h4 className="fw-bold text-success mb-3">
                                <i className="bi bi-list-ol me-2"></i>Instructions
                            </h4>
                            <ol className="list-group list-group-numbered list-group-flush">
                                {recipe.steps.map((step, idx) => (
                                    <li key={idx} className="list-group-item bg-transparent ps-0 border-bottom-0 py-2">
                                        {step}
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
