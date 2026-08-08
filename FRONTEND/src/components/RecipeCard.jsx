import React from "react";
import { Link } from "react-router-dom";

export function RecipeCard({ recipe, showActions = false, onDelete }) {
    const getImageSrc = (url) => {
        if (!url) return "https://via.placeholder.com/400x300?text=Recipe+Image";
        if (url.startsWith("/uploads")) return `http://localhost:5000${url}`;
        return url;
    };

    return (
        <div className="card h-100 shadow-sm border-0 bg-white">
            <div className="p-3 text-center border-bottom bg-light">
                <img
                    src={getImageSrc(recipe.imageUrl)}
                    alt={recipe.title}
                    className="rounded-circle object-fit-cover shadow-sm mb-2"
                    style={{ width: "130px", height: "130px" }}
                />
                <h5 className="card-title fw-bold text-dark mb-1">{recipe.title}</h5>
                {recipe.calories > 0 && (
                    <p className="text-secondary small mb-0">
                        <strong>Calories :</strong> {recipe.calories}
                    </p>
                )}
            </div>

            <div className="card-body p-3">
                <div className="mb-2">
                    <span className="badge bg-success me-2">{recipe.category || "General"}</span>
                    {recipe.prepTime && (
                        <span className="badge bg-secondary me-1">
                            <i className="bi bi-clock me-1"></i>{recipe.prepTime}
                        </span>
                    )}
                </div>

                <p className="card-text text-muted small mb-2 text-truncate">
                    {recipe.description}
                </p>

                {recipe.ingredients && recipe.ingredients.length > 0 && (
                    <div className="mt-2">
                        <h6 className="fw-bold small mb-1 text-dark">Ingredients :</h6>
                        <ul className="small text-muted ps-3 mb-0" style={{ maxHeight: "100px", overflowY: "auto" }}>
                            {recipe.ingredients.slice(0, 5).map((ing, idx) => (
                                <li key={idx}>{ing}</li>
                            ))}
                            {recipe.ingredients.length > 5 && (
                                <li className="fst-italic text-success">+ {recipe.ingredients.length - 5} more...</li>
                            )}
                        </ul>
                    </div>
                )}
            </div>

            <div className="card-footer bg-white border-top-0 d-flex justify-content-between align-items-center p-3 gap-2">
                <Link to={`/recipes/${recipe._id}`} className="btn btn-outline-success btn-sm flex-grow-1">
                    View Details
                </Link>
                {showActions && (
                    <div className="d-flex gap-1">
                        <Link to={`/edit/${recipe._id}`} className="btn btn-sm btn-outline-primary">
                            <i className="bi bi-pencil"></i>
                        </Link>
                        <button onClick={() => onDelete(recipe._id)} className="btn btn-sm btn-outline-danger">
                            <i className="bi bi-trash"></i>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
