const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "recipe_secret_key_12345";

const generateToken = (id) => {
    return jwt.sign({ id }, JWT_SECRET, { expiresIn: "30d" });
};

const verifyToken = (token) => {
    return jwt.verify(token, JWT_SECRET);
};

module.exports = { generateToken, verifyToken, JWT_SECRET };
