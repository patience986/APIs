const express = require("express");
const sequelize = require("./config/db");
const productRoutes = require("./routes/productRoutes");
const vendorRoutes = require("./routes/vendorRoutes");
const clientRoutes = require("./routes/clientRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use("/api/v1/products", productRoutes);
app.use("/api/v1/vendors", vendorRoutes);
app.use("/api/v1/clients", clientRoutes);
app.use("/api/v1/orders", orderRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "API is running",
    endpoints: [
      "/api/v1/products",
      "/api/v1/vendors",
      "/api/v1/clients",
      "/api/v1/orders"
    ]
  });
});

app.use((req, res) => {
  res.status(404).json({ message: "Not Found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Internal Server Error" });
});

async function startServer() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Unable to connect to database:", error);
    process.exit(1);
  }
}

startServer();
