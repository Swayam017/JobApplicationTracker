const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Application = require("./Application");

const Reminder = sequelize.define("Reminder", {
  reminderDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  isSent: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
});

Application.hasMany(Reminder);
Reminder.belongsTo(Application);

module.exports = Reminder;