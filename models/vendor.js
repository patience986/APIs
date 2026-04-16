const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Vendor = sequelize.define("Vendor", {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  phone: {
    type: DataTypes.STRING
  },
  address: {
    type: DataTypes.STRING
  }
});

module.exports = Vendor;
