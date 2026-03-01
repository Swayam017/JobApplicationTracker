const cron = require("node-cron");
const { Op } = require("sequelize");
const Reminder = require("../models/Reminder");
const Application = require("../models/Application");
const User = require("../models/User");
const transporter = require("../config/email");

function startReminderJob() {

  cron.schedule("* * * * *", async () => {

    console.log("Checking reminders...");

    const reminders = await Reminder.findAll({
      where: {
        isSent: false,
        reminderDate: {
          [Op.lte]: new Date()
        }
      },
      include: {
        model: Application,
        include: User
      }
    });

    for (let reminder of reminders) {

      try {
        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: reminder.Application.User.email,
          subject: "Job Application Reminder",
          text: `Reminder to follow up for ${reminder.Application.jobTitle} at ${reminder.Application.companyName}`
        });

        reminder.isSent = true;
        await reminder.save();

        console.log("Reminder email sent");

      } catch (error) {
        console.error("Email failed:", error);
      }
    }

  });

}

module.exports = startReminderJob;