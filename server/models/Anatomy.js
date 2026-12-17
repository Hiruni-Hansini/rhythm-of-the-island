const mongoose = require("mongoose");

const anatomySchema = new mongoose.Schema({
  instrumentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Instrument",
    required: true
  },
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
    required: true
  },
  type: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  material: {
    type: String,
    required: true
  },
  positionX: {
    type: Number,
    default: null
  },
  positionY: {
    type: Number,
    default: null
  }
});

anatomySchema.index(
  { instrumentId: 1, slug: 1 },
  { unique: true }
);

module.exports = mongoose.model(
  "Anatomy",
  anatomySchema,
  "anatomy"
);