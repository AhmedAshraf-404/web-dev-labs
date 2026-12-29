// CSE343 Web Development - Lab 10
// Builds and exports the Express app WITHOUT starting it,
// so the tests can import it with no server or database running.
const express = require("express");
const path = require("path");
const courseRouter = require("./routes/courseRouter");

const app = express();

// Built-in middleware: parse JSON bodies and serve the frontend from /public
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Log every request
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

// Health check: used by the CI test and to check the deployed app
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/courses", courseRouter);

// Unknown routes
app.use((req, res) => res.status(404).json({ error: "Route not found" }));

module.exports = app;
