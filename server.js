const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const createSuperAdmin = require("./utils/seed");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

mongoose
  .connect(process.env.MONGO_URI)
  .then(async() =>{ 
      console.log("MongoDB Connected")
      await createSuperAdmin()
})
  .catch(err => console.error(err));

if (process.env.NODE_VALUE !== 'test') {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;
