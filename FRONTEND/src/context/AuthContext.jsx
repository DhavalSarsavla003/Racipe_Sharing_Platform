import React, { createContext, useState } from "react";
import { loginUser as loginApi, registerUser as registerApi, updateUserProfile as updateProfileApi } from "../services/userService";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const stored = localStorage.getItem("userInfo");
        return stored ? JSON.parse(stored) : null;
    });

    const login = async (userData) => {
        const data = await loginApi(userData);
        setUser(data);
        localStorage.setItem("userInfo", JSON.stringify(data));
        return data;
    };

    const register = async (userData) => {
        const data = await registerApi(userData);
        setUser(data);
        localStorage.setItem("userInfo", JSON.stringify(data));
        return data;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("userInfo");
    };

    const updateProfile = async (userData) => {
        const data = await updateProfileApi(userData);
        setUser(data);
        localStorage.setItem("userInfo", JSON.stringify(data));
        return data;
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
}
