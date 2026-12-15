// CSE343 Web Development - Lab 9
// Course Management API (Udemy-style) using Express, MongoDB (Mongoose) and Routers.
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const courseRouter = require("./routes/courseRouter");

const app = express();

// Built-in middleware: parse JSON bodies and serve the frontend from /public
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Application-level middleware: log every request
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

// Mount the router: every route in courseRouter starts with /api/courses
app.use("/api/courses", courseRouter);

// Unknown routes
app.use((req, res) => res.status(404).json({ error: "Route not found" }));

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/course-api";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("Could not connect to MongoDB:", err.message);
    process.exit(1);
  });
