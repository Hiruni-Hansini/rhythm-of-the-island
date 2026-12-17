const mongoose = require("mongoose");

const traditionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  sinhalaName: {
    type: String,
    required: true
  },
  slug: {
    type: String,
    required: true,
    unique: true
  },
  region: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model(
  "Tradition",
  traditionSchema,
  "traditions"
);