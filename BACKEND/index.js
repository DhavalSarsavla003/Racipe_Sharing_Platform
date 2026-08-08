const express = require("express");
const app = express();
const PORT = process.env.PORT || 5000;
const path = require("path");
const fs = require("fs");
const cors = require("cors");
const { connectDB } = require("./src/db/db");

connectDB();

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir);
}
app.use("/uploads", express.static(uploadsDir));

const routes = require("./src/routes/routes");
app.use("/api", routes);

app.get("/", (req, res) => {
    res.send("API is running successfully");
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
