import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export function Navbar() {
    const { user, logout } = useContext(AuthContext);
    const [showDropdown, setShowDropdown] = useState(false);
    const [showNav, setShowNav] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        setShowDropdown(false);
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow-sm mb-4">
            <div className="container">
                <Link className="navbar-brand fw-bold" to="/">
                    <i className="bi bi-book-half me-2"></i>
                    Recipe Sharing Platform
                </Link>
                <button
                    className="navbar-toggler"
                    type="button"
                    onClick={() => setShowNav(!showNav)}
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className={`collapse navbar-collapse ${showNav ? "show" : ""}`}>
                    <ul className="navbar-nav me-auto">
                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/">Home</Link>
                        </li>
                        {user && (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link text-white" to="/create">Add Recipe</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link text-white" to="/profile">My Recipes</Link>
                                </li>
                            </>
                        )}
                    </ul>
                    <ul className="navbar-nav ms-auto">
                        {user ? (
                            <li className="nav-item dropdown position-relative">
                                <button
                                    className="btn nav-link dropdown-toggle text-white fw-semibold border-0 bg-transparent"
                                    type="button"
                                    onClick={() => setShowDropdown(!showDropdown)}
                                >
                                    <i className="bi bi-person-circle me-1"></i>
                                    {user.name}
                                </button>
                                <ul className={`dropdown-menu dropdown-menu-end ${showDropdown ? "show" : ""}`} style={{ right: 0, left: "auto" }}>
                                    <li>
                                        <Link className="dropdown-item" to="/profile" onClick={() => setShowDropdown(false)}>
                                            Profile
                                        </Link>
                                    </li>
                                    <li><hr className="dropdown-divider" /></li>
                                    <li>
                                        <button className="dropdown-item text-danger" onClick={handleLogout}>
                                            Logout
                                        </button>
                                    </li>
                                </ul>
                            </li>
                        ) : (
                            <>
                                <li className="nav-item me-2">
                                    <Link className="btn btn-outline-light btn-sm" to="/login">Login</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="btn btn-light btn-sm text-success fw-bold" to="/signup">Register</Link>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
}
