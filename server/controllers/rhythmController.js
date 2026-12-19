const mongoose = require("mongoose");
const Rhythm = require("../models/Rhythm");

// Get all rhythms
const getAllRhythms = async (req, res) => {
  try {
    const rhythms = await Rhythm.find()
      .populate("instrumentId");

    res.status(200).json(rhythms);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to retrieve rhythms"
    });
  }
};

// Get rhythm by slug
const getRhythmBySlug = async (req, res) => {
  try {
    const rhythm = await Rhythm.findOne({
      slug: req.params.slug
    }).populate("instrumentId");

    if (!rhythm) {
      return res.status(404).json({
        message: "Rhythm not found"
      });
    }

    res.status(200).json(rhythm);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to retrieve rhythm"
    });
  }
};

// Get rhythms by instrument
const getRhythmsByInstrument = async (req, res) => {
  try {
    const { instrumentId } = req.params;

    if (!mongoose.isValidObjectId(instrumentId)) {
      return res.status(400).json({
        message: "Invalid instrument ID"
      });
    }

    const rhythms = await Rhythm.find({
      instrumentId: instrumentId
    }).populate("instrumentId");

    res.status(200).json(rhythms);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to retrieve rhythms"
    });
  }
};

module.exports = {
  getAllRhythms,
  getRhythmBySlug,
  getRhythmsByInstrument
};