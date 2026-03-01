require("dotenv").config();
require("./models/User");
require("./models/Application");
require("./models/Reminder");
const startReminderJob = require("./jobs/reminderJob");
const express = require("express");
const path = require("path");
const sequelize = require("./config/database");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));

// Serve uploaded files
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/applications", require("./routes/applicationRoutes"));
app.use("/api/dashboard", require("./routes/dashboardRoutes"));
app.use("/api/reminders", require("./routes/reminderRoutes"));

// Sync DB
sequelize.sync({alter:true}).then(() => {
  console.log("Database Connected");
  startReminderJob();
});

// Start Server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});