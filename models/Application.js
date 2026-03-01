const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const User = require("./User");

const Application = sequelize.define("Application", {
  jobTitle: {
    type: DataTypes.STRING,
    allowNull: false
  },
  companyName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: "applied"
  },
  applicationDate: {
    type: DataTypes.DATEONLY
  },
  resume: {
    type: DataTypes.STRING
  },
  notes: {
    type: DataTypes.TEXT
  }
});

// Relationships
User.hasMany(Application);
Application.belongsTo(User);

module.exports = Application;