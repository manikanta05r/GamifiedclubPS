const router = require("express").Router();
const User = require("../models/User");

// ✅ LEADERBOARD (PUT THIS FIRST)
router.get("/leaderboard/all", async (req, res) => {
  try {
    const users = await User.find();

    // safe sorting (no crash)
    const sorted = users.sort((a, b) => (b.points || 0) - (a.points || 0));

    res.json(sorted);
  } catch (err) {
    console.log(err);
    res.status(500).json("Leaderboard error");
  }
});

// ✅ GET USER
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    res.json(user);
  } catch (err) {
    console.log(err);
    res.status(500).json("User fetch error");
  }
});

// ✅ UPDATE NAME
router.put("/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name: req.body.name },
      { new: true }
    );
    res.json(user);
  } catch (err) {
    console.log(err);
    res.status(500).json("Update error");
  }
});

module.exports = router;