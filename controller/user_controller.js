
const userModel = require("../models/user");
exports.registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const existingUser = await userModel.findOne({
      $or: [{ username }, { email }]
    });

    if (existingUser) {
      return res.status(400).json({ message: "Username or Email already exists" });
    }

    const user = await userModel.create({ username, email, password });

    res.json({ message: "Registration success", user });

  } catch (err) {
    console.log("Register Error:", err);
    res.status(500).json({
      message: "Registration failed",
      error: err.message
    });
  }
};
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    if (user.password !== password)
      return res.status(400).json({ message: "Incorrect password" });

    res.json({ message: "Login success", user });

  } catch (err) {
    console.log("Login Error:", err);
    res.status(500).json({
      message: "Server error",
      error: err.message
    });
  }
};
