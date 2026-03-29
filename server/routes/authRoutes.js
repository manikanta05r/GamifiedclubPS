const router = require("express").Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");

// SIGNUP
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const exist = await User.findOne({ email });
    if (exist) return res.status(400).json("User exists");

    const hash = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hash,
      role,
      points: 0,
      events: [],
    });

    res.json(user);
  } catch (err) {
    res.status(500).json("Signup error");
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json("User not found");

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json("Wrong password");

    res.json(user);
  } catch (err) {
    res.status(500).json("Login error");
  }
});

module.exports = router;