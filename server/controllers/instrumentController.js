const Instrument = require("../models/Instrument");
const mongoose = require("mongoose");

// Get all instruments
const getAllInstruments = async (req, res) => {
  try {
    const instruments = await Instrument.find()
      .populate("traditionId");

    res.status(200).json(instruments);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to retrieve instruments"
    });
  }
};

// Get instrument by slug
const getInstrumentBySlug = async (req, res) => {
  try {
    const instrument = await Instrument.findOne({
      slug: req.params.slug
    }).populate("traditionId");

    if (!instrument) {
      return res.status(404).json({
        message: "Instrument not found"
      });
    }

    res.status(200).json(instrument);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to retrieve instrument"
    });
  }
};
// Get instruments by tradition
const getInstrumentsByTradition = async (req, res) => {
  try {
    const { traditionId } = req.params;

    if (!mongoose.isValidObjectId(traditionId)) {
      return res.status(400).json({
        message: "Invalid tradition ID"
      });
    }

    const instruments = await Instrument.find({
      traditionId: traditionId
    }).populate("traditionId");

    res.status(200).json(instruments);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to retrieve instruments"
    });
  }
};
module.exports = {
  getAllInstruments,
  getInstrumentBySlug,
  getInstrumentsByTradition
};