import API from "./api";

export const registerUser = async (userData) => {
    const response = await API.post("/users/register", userData);
    return response.data;
};

export const loginUser = async (userData) => {
    const response = await API.post("/users/login", userData);
    return response.data;
};

export const getUserProfile = async () => {
    const response = await API.get("/users/profile");
    return response.data;
};

export const updateUserProfile = async (userData) => {
    const response = await API.put("/users/profile", userData);
    return response.data;
};
