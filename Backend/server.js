const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./Config/db");

dotenv.config();

// Connect Database
connectDB();

// Import User Model
const User = require("./Models/User");

const app = express();

app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("Backend Running Successfully");
});

// Create Dummy User
app.get("/create-user", async (req, res) => {
  try {
    const newUser = new User({
      fullName: "Aarati",
      email: "aarati@gmail.com",
      password: "123456",
      role: "customer",
    });

    await newUser.save();

    res.send("User Created Successfully");
  } catch (error) {
    res.send(error.message);
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});