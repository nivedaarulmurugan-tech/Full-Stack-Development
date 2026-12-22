
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const authRoutes = require("./routes/auth");
const noteRoutes = require("./routes/notes");

const app = express();

app.use(express.json());

// HOME ROUTE
app.get("/", (req, res) => {
    res.send("Notes App Backend is Running!");
});

// AUTHENTICATION ROUTES
app.use("/api/auth", authRoutes);

// NOTES ROUTES
app.use("/api/notes", noteRoutes);

// DATABASE CONNECTION
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        const PORT = process.env.PORT || 5002;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
    });
