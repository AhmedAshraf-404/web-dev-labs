// All /api/courses endpoints live in this router.
// Paths here are relative: "/" means /api/courses and "/:id" means /api/courses/:id
const express = require("express");
const Course = require("../models/Course");

const router = express.Router();

// Router-level middleware: log every request that reaches this router
router.use((req, res, next) => {
  console.log(`[courses] ${req.method} ${req.originalUrl}`);
  next();
});

// Turn Mongoose errors into clear 400 responses
function handleError(err, res) {
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: "Validation failed", details: errors });
  }
  if (err.name === "CastError") {
    return res.status(400).json({ error: `Invalid ${err.path}: ${err.value}` });
  }
  console.error(err);
  res.status(500).json({ error: "Server error" });
}

// CREATE - POST /api/courses
router.post("/", async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (err) {
    handleError(err, res);
  }
});

// READ all - GET /api/courses  (optional filter: ?category=Design)
router.get("/", async (req, res) => {
  try {
    const filter = req.query.category ? { category: req.query.category } : {};
    const courses = await Course.find(filter).sort({ createdAt: -1 });
    res.json(courses);
  } catch (err) {
    handleError(err, res);
  }
});

// READ one - GET /api/courses/:id
router.get("/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ error: "Course not found" });
    res.json(course);
  } catch (err) {
    handleError(err, res);
  }
});

// UPDATE - PUT /api/courses/:id
router.put("/:id", async (req, res) => {
  try {
    const result = await Course.updateOne({ _id: req.params.id }, req.body, { runValidators: true });
    if (result.matchedCount === 0) return res.status(404).json({ error: "Course not found" });
    // updateOne does not return the document, so read it back
    const course = await Course.findById(req.params.id);
    res.json(course);
  } catch (err) {
    handleError(err, res);
  }
});

// Enroll a student - PATCH /api/courses/:id/enroll (adds 1 to enrolledStudents)
router.patch("/:id/enroll", async (req, res) => {
  try {
    const result = await Course.updateOne({ _id: req.params.id }, { $inc: { enrolledStudents: 1 } });
    if (result.matchedCount === 0) return res.status(404).json({ error: "Course not found" });
    const course = await Course.findById(req.params.id);
    res.json(course);
  } catch (err) {
    handleError(err, res);
  }
});

// DELETE - DELETE /api/courses/:id
router.delete("/:id", async (req, res) => {
  try {
    const result = await Course.deleteOne({ _id: req.params.id });
    if (result.deletedCount === 0) return res.status(404).json({ error: "Course not found" });
    res.json({ message: "Course deleted" });
  } catch (err) {
    handleError(err, res);
  }
});

module.exports = router;
