const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  name: String,
  club: String,
  date: String,
  participants: [
    {
      userId: String,
      status: { type: String, default: "pending" },
      points: { type: Number, default: 0 },
    },
  ],
});

module.exports = mongoose.model("Event", eventSchema);