const router = require("express").Router();
const Event = require("../models/Event");
const User = require("../models/User");

// CREATE EVENT
router.post("/create", async (req, res) => {
  try {
    const event = await Event.create({
      name: req.body.name,
      club: req.body.club,
      date: req.body.date,
      participants: [],
    });

    res.json(event);
  } catch (err) {
    console.log(err);
    res.status(500).json("Create error");
  }
});

// GET EVENTS
router.get("/", async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).json("Fetch error");
  }
});

// REGISTER
router.post("/register/:id", async (req, res) => {
  try {
    const { userId } = req.body;

    const event = await Event.findById(req.params.id);
    const user = await User.findById(userId);

    if (!event || !user) return res.status(400).json("Invalid");

    // prevent duplicate
    const exists = event.participants.find(p => p.userId === userId);
    if (exists) return res.json("Already registered");

    event.participants.push({
      userId,
      name: user.name, // ✅ name visible in admin
      status: "pending",
      points: 0,
    });

    user.events.push({
      eventId: event._id,
      name: event.name,
      date: event.date,
      status: "pending",
      points: 0,
    });

    await event.save();
    await user.save();

    res.json("Registered");
  } catch (err) {
    console.log(err);
    res.status(500).json("Register error");
  }
});

// APPROVE
router.post("/approve/:eventId/:userId", async (req, res) => {
  try {
    const { points } = req.body;

    const event = await Event.findById(req.params.eventId);
    const user = await User.findById(req.params.userId);

    if (!event || !user) return res.status(400).json("Invalid");

    const participant = event.participants.find(
      p => p.userId === req.params.userId
    );

    if (participant) {
      participant.status = "approved";
      participant.points = points;
    }

    const uEvent = user.events.find(
      e => e.eventId.toString() === req.params.eventId
    );

    if (uEvent) {
      uEvent.status = "approved";
      uEvent.points = points;
    }

    user.points = (user.points || 0) + points;

    await event.save();
    await user.save();

    res.json("Approved");
  } catch (err) {
    console.log(err);
    res.status(500).json("Approve error");
  }
});

module.exports = router;