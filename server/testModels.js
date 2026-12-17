const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");
require("dotenv").config();

const Tradition = require("./models/Tradition");
const Instrument = require("./models/Instrument");
const Rhythm = require("./models/Rhythm");
const Anatomy = require("./models/Anatomy");

async function testModels() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "rhythm_of_the_island",
      autoIndex: false
    });

    console.log("MongoDB connected successfully");

    const traditions = await Tradition.find();
    const instruments = await Instrument.find();
    const rhythms = await Rhythm.find();
    const anatomy = await Anatomy.find();

    console.log("Traditions:", traditions.length);
    console.log("Instruments:", instruments.length);
    console.log("Rhythms:", rhythms.length);
    console.log("Anatomy:", anatomy.length);

    console.log("Model testing completed successfully!");

  } catch (error) {
    console.error("Testing failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

testModels();