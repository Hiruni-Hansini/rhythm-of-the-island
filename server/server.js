const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const traditionRoutes = require("./routes/traditionRoutes");
const instrumentRoutes = require("./routes/instrumentRoutes");
const rhythmRoutes = require("./routes/rhythmRoutes");
const anatomyRoutes = require("./routes/anatomyRoutes");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/traditions", traditionRoutes);
app.use("/api/traditions", traditionRoutes);
app.use("/api/instruments", instrumentRoutes);
app.use("/api/traditions", traditionRoutes);
app.use("/api/instruments", instrumentRoutes);
app.use("/api/rhythms", rhythmRoutes);
app.use("/api/traditions", traditionRoutes);
app.use("/api/instruments", instrumentRoutes);
app.use("/api/rhythms", rhythmRoutes);
app.use("/api/anatomy", anatomyRoutes);
// Test API route
app.get("/", (req, res) => {
  res.send("Rhythm of the Island API is running!");
});

// Server port
const PORT = process.env.PORT || 5000;

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, {
    dbName: "rhythm_of_the_island"
  })
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  });