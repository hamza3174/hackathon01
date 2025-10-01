const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");

const User = require("./Models/User"); // capital U for model

const app = express();
app.use(cors());          // ✅ allow frontend to talk to backend
app.use(express.json());  // ✅ parse JSON requests

// Connect MongoDB
mongoose.connect("mongodb+srv://hamza:Password123@cluster0.uwumsyf.mongodb.net/hackthon?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("Error:", err));

// ==================== REGISTER ====================
app.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // check if email exists
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ msg: "Email already registered" });

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // save user
    const newUser = new User({ username, email, password: hashedPassword });
    await newUser.save();

    res.json({
      msg: "User registered successfully",
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email
      }
    });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ error: err.message });
  }
});

// ==================== LOGIN ====================
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Invalid email" });

    // Compare Password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid password" });

    res.json({
      msg: "Login successful",
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      }
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: err.message });
  }
});

// ==================== START SERVER ====================
const PORT = 8000;
app.listen(PORT, () => {
  console.log("Server is running on PORT:", PORT);
});
