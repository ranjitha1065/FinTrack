require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const transactionRoutes = require("./routes/transactions");
const authRoutes = require("./routes/auth");

const app = express();

app.use(express.json());
app.use(cors());

// Use routes
app.use("/", transactionRoutes);
app.use("/auth", authRoutes);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/expense_tracker";

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    }).on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use. Please kill the process using this port.`);
        process.exit(1);
      } else {
        console.error('Server error:', err);
      }
    });
  })
  .catch(err => console.error("MongoDB connection error:", err));
