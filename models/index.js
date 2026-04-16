const Product = require("./product");
const Vendor = require("./vendor");
const Client = require("./client");
const Order = require("./order");

Vendor.hasMany(Order, { foreignKey: "vendorId" });
Client.hasMany(Order, { foreignKey: "clientId" });
Order.belongsTo(Vendor, { foreignKey: "vendorId" });
Order.belongsTo(Client, { foreignKey: "clientId" });

module.exports = {
  Product,
  Vendor,
  Client,
  Order
};
