// Connects to MongoDB, then starts the app.
// PORT and MONGO_URI come from environment variables (.env, Docker Compose or Railway).
require("dotenv").config();
const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("MONGO_URI is missing. Set it in .env or in the Railway Variables tab.");
  process.exit(1);
}

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    // 0.0.0.0 makes the app reachable from outside the container
    app.listen(PORT, "0.0.0.0", () => console.log(`Listening on port ${PORT}`));
  })
  .catch((err) => {
    console.error("Could not connect to MongoDB:", err.message);
    process.exit(1);
  });
