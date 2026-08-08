import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getRecipes } from "../services/recipeService";
import { RecipeCard } from "../components/RecipeCard";

export function HomePage() {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [keyword, setKeyword] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");

    const categories = ["All", "Desserts", "Main Courses", "Breakfast", "Lunch", "Dinner", "Snacks", "Beverages", "Other"];

    const fetchRecipes = async (searchKw = keyword, cat = activeCategory) => {
        setLoading(true);
        try {
            const data = await getRecipes(searchKw, cat);
            setRecipes(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRecipes(keyword, activeCategory);
    }, [activeCategory]);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        fetchRecipes(keyword, activeCategory);
    };

    const handleCategorySelect = (cat) => {
        setActiveCategory(cat);
    };

    return (
        <div className="container pb-5">
            <div className="card shadow-sm border-0 mb-4 p-3 bg-white">
                <form onSubmit={handleSearchSubmit} className="row g-2 align-items-center">
                    <div className="col-12 col-md-9">
                        <div className="input-group">
                            <span className="input-group-text bg-white border-end-0">
                                <i className="bi bi-search text-muted"></i>
                            </span>
                            <input
                                type="text"
                                className="form-control border-start-0"
                                placeholder="Search Recipe..."
                                value={keyword}
                                onChange={(e) => setKeyword(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="col-12 col-md-3">
                        <button type="submit" className="btn btn-primary w-100 fw-bold">
                            Search
                        </button>
                    </div>
                </form>

                <div className="d-flex flex-wrap gap-2 mt-3 pt-2 border-top">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => handleCategorySelect(cat)}
                            className={`btn btn-sm ${
                                activeCategory === cat ? "btn-success fw-bold" : "btn-outline-secondary"
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {loading ? (
                <div className="text-center my-5">
                    <div className="spinner-border text-success" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : recipes.length === 0 ? (
                <div className="text-center py-5 bg-white rounded shadow-sm">
                    <i className="bi bi-journal-x display-4 text-muted"></i>
                    <h5 className="mt-3 text-secondary">No recipes available yet</h5>
                    <p className="text-muted small">Be the first to share a delicious recipe!</p>
                    <Link to="/create" className="btn btn-success mt-2 fw-bold">
                        <i className="bi bi-plus-circle me-1"></i> Add Recipe
                    </Link>
                </div>
            ) : (
                <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                    {recipes.map((recipe) => (
                        <div className="col" key={recipe._id}>
                            <RecipeCard recipe={recipe} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
