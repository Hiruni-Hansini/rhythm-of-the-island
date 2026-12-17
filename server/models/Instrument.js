const mongoose = require("mongoose");

const instrumentSchema = new mongoose.Schema({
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
  traditionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Tradition",
    required: true,
    index: true
  },
  type: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  materials: {
    type: [String],
    default: []
  },
  playingMethod: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String,
    default: ""
  },
  leftSoundUrl: {
    type: String,
    default: ""
  },
  rightSoundUrl: {
    type: String,
    default: ""
  }
});

module.exports = mongoose.model(
  "Instrument",
  instrumentSchema,
  "instruments"
);