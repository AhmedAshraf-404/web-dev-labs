// Mongoose schema + model for a course (Udemy-style).
const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Title is required"], trim: true },
    description: { type: String, required: [true, "Description is required"], trim: true },
    instructor: { type: String, required: [true, "Instructor name is required"], trim: true },
    price: { type: Number, required: [true, "Price is required"], min: [0, "Price cannot be negative"] },
    category: { type: String, required: [true, "Category is required"], trim: true }, // e.g. Web Development, Design, Marketing
    enrolledStudents: { type: Number, default: 0, min: [0, "Enrolled students cannot be negative"] },
  },
  { timestamps: true } // adds createdAt and updatedAt
);

// The model talks to the "courses" collection in MongoDB
module.exports = mongoose.model("Course", courseSchema);
