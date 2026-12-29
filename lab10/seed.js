// Inserts sample courses so every endpoint can be tested with data.
// Run with: npm run seed
require("dotenv").config();
const mongoose = require("mongoose");
const Course = require("./models/Course");

const sampleCourses = [
  {
    title: "The Complete Node.js Bootcamp",
    description: "Build fast, scalable back ends with Node.js, Express and MongoDB.",
    instructor: "Sara Hassan",
    price: 499,
    category: "Web Development",
    enrolledStudents: 1250,
  },
  {
    title: "React From Zero to Hero",
    description: "Components, hooks, state management and routing with React.",
    instructor: "Omar Khaled",
    price: 399,
    category: "Web Development",
    enrolledStudents: 980,
  },
  {
    title: "UI/UX Design Fundamentals",
    description: "Learn user research, wireframing and prototyping in Figma.",
    instructor: "Mona Adel",
    price: 299,
    category: "Design",
    enrolledStudents: 430,
  },
  {
    title: "Digital Marketing Masterclass",
    description: "SEO, social media ads and email marketing for beginners.",
    instructor: "Youssef Nabil",
    price: 249,
    category: "Marketing",
  },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/course-api");
  await Course.deleteMany({});
  const created = await Course.insertMany(sampleCourses);
  console.log(`Inserted ${created.length} sample courses`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
