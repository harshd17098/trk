const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

mongoose.connect("mongodb://localhost:27017/crud_demo", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

const productRoutes = require("./routes/productRoutes");
app.use("/api/products", productRoutes);

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
