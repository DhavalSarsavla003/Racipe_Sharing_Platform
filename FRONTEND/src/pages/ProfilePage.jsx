import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { getMyRecipes, deleteRecipe } from "../services/recipeService";
import { RecipeCard } from "../components/RecipeCard";

export function ProfilePage() {
    const { user, updateProfile } = useContext(AuthContext);
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [name, setName] = useState(user?.name || "");
    const [email, setEmail] = useState(user?.email || "");
    const [bio, setBio] = useState(user?.bio || "");
    const [password, setPassword] = useState("");
    const [msg, setMsg] = useState({ type: "", text: "" });
    const [updating, setUpdating] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate("/login");
            return;
        }
        const fetchUserRecipes = async () => {
            try {
                const data = await getMyRecipes();
                setRecipes(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchUserRecipes();
    }, [user, navigate]);

    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        setMsg({ type: "", text: "" });
        setUpdating(true);
        try {
            await updateProfile({ name, email, bio, password: password || undefined });
            setMsg({ type: "success", text: "Profile updated successfully!" });
            setPassword("");
        } catch (err) {
            setMsg({ type: "danger", text: err.response?.data?.message || "Failed to update profile." });
        } finally {
            setUpdating(false);
        }
    };

    const handleDeleteRecipe = async (id) => {
        if (window.confirm("Are you sure you want to delete this recipe?")) {
            try {
                await deleteRecipe(id);
                setRecipes(recipes.filter((r) => r._id !== id));
                setMsg({ type: "success", text: "Recipe deleted." });
            } catch (err) {
                setMsg({ type: "danger", text: "Failed to delete recipe." });
            }
        }
    };

    return (
        <div className="container pb-5">
            {msg.text && <div className={`alert alert-${msg.type} py-2 mb-4`}>{msg.text}</div>}

            <div className="row g-4">
                <div className="col-md-4">
                    <div className="card shadow-sm border-0 p-4 bg-white">
                        <h4 className="fw-bold text-success mb-3 text-center">User Profile</h4>
                        <form onSubmit={handleProfileSubmit}>
                            <div className="mb-3">
                                <label className="form-label fw-semibold">Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-semibold">Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-semibold">Bio</label>
                                <textarea
                                    className="form-control"
                                    rows="3"
                                    value={bio}
                                    onChange={(e) => setBio(e.target.value)}
                                    placeholder="Tell us about yourself..."
                                ></textarea>
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-semibold">New Password (optional)</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Leave blank to keep current"
                                />
                            </div>
                            <button type="submit" className="btn btn-success w-100 fw-bold" disabled={updating}>
                                {updating ? "Updating..." : "Update Profile"}
                            </button>
                        </form>
                    </div>
                </div>

                <div className="col-md-8">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h4 className="fw-bold text-dark mb-0">My Recipes ({recipes.length})</h4>
                    </div>

                    {loading ? (
                        <div className="text-center py-5">
                            <div className="spinner-border text-success" role="status"></div>
                        </div>
                    ) : recipes.length === 0 ? (
                        <div className="card shadow-sm border-0 p-4 text-center bg-white">
                            <p className="text-muted mb-0">You haven't posted any recipes yet.</p>
                        </div>
                    ) : (
                        <div className="row row-cols-1 row-cols-md-2 g-4">
                            {recipes.map((recipe) => (
                                <div className="col" key={recipe._id}>
                                    <RecipeCard recipe={recipe} showActions={true} onDelete={handleDeleteRecipe} />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
