import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { RecipeForm } from "../components/RecipeForm";
import { getRecipeById, updateRecipe } from "../services/recipeService";
import { AuthContext } from "../context/AuthContext";

export function EditRecipePage() {
    const { id } = useParams();
    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate("/login");
            return;
        }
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
    }, [id, user, navigate]);

    const handleSubmit = async (formData) => {
        setIsSubmitting(true);
        setError("");
        try {
            await updateRecipe(id, formData);
            navigate("/profile");
        } catch (err) {
            setError(err.response?.data?.message || "Failed to update recipe");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="text-center my-5 py-5">
                <div className="spinner-border text-success" role="status"></div>
            </div>
        );
    }

    return (
        <div className="container pb-5" style={{ maxWidth: "800px" }}>
            <h2 className="fw-bold text-success mb-3 text-center">Edit Recipe</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            {recipe && (
                <RecipeForm initialData={recipe} onSubmit={handleSubmit} isSubmitting={isSubmitting} />
            )}
        </div>
    );
}
