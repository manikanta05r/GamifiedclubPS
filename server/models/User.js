const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String,

  // ✅ IMPORTANT
  points: { type: Number, default: 0 },

  // ✅ STORE EVENTS
  events: [
    {
      eventId: String,
      name: String,
      date: String,
      status: String,
      points: Number,
    },
  ],
});

module.exports = mongoose.model("User", userSchema);