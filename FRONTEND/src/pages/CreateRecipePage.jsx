import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { RecipeForm } from "../components/RecipeForm";
import { createRecipe } from "../services/recipeService";
import { AuthContext } from "../context/AuthContext";

export function CreateRecipePage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    if (!user) {
        navigate("/login");
        return null;
    }

    const handleSubmit = async (formData) => {
        setIsSubmitting(true);
        setError("");
        try {
            await createRecipe(formData);
            navigate("/");
        } catch (err) {
            setError(err.response?.data?.message || "Failed to create recipe");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container pb-5" style={{ maxWidth: "800px" }}>
            <h2 className="fw-bold text-success mb-3 text-center">Create New Recipe</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            <RecipeForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
        </div>
    );
}
