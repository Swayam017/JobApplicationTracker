const express = require("express");
const Reminder = require("../models/Reminder");
const Application = require("../models/Application");
const auth = require("../middleware/auth");

const router = express.Router();

// Create reminder
router.post("/", auth, async (req, res) => {
  try {
    const { applicationId, reminderDate } = req.body;

    const reminder = await Reminder.create({
      reminderDate,
      ApplicationId: applicationId
    });

    res.json(reminder);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating reminder" });
  }
});

// Get reminders
router.get("/", auth, async (req, res) => {
  const reminders = await Reminder.findAll({
    include: Application
  });

  res.json(reminders);
});

module.exports = router;