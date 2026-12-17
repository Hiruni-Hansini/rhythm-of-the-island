const mongoose = require("mongoose");

const rhythmSchema = new mongoose.Schema({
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
  instrumentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Instrument",
    required: true,
    index: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  audioUrl: {
    type: String,
    default: ""
  },
  bpm: {
    type: Number,
    default: null
  },
  beatPattern: {
    type: [String],
    default: []
  }
});

module.exports = mongoose.model(
  "Rhythm",
  rhythmSchema,
  "rhythms"
);