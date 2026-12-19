const mongoose = require("mongoose");
const Anatomy = require("../models/Anatomy");

// Get all anatomy parts
const getAllAnatomy = async (req, res) => {
  try {
    const anatomy = await Anatomy.find()
      .populate("instrumentId");

    res.status(200).json(anatomy);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to retrieve anatomy parts"
    });
  }
};

// Get anatomy parts by instrument
const getAnatomyByInstrument = async (req, res) => {
  try {
    const { instrumentId } = req.params;

    if (!mongoose.isValidObjectId(instrumentId)) {
      return res.status(400).json({
        message: "Invalid instrument ID"
      });
    }

    const anatomy = await Anatomy.find({
      instrumentId: instrumentId
    }).populate("instrumentId");

    res.status(200).json(anatomy);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to retrieve anatomy parts"
    });
  }
};

// Get a specific anatomy part
const getAnatomyPart = async (req, res) => {
  try {
    const { instrumentId, slug } = req.params;

    if (!mongoose.isValidObjectId(instrumentId)) {
      return res.status(400).json({
        message: "Invalid instrument ID"
      });
    }

    const part = await Anatomy.findOne({
      instrumentId: instrumentId,
      slug: slug
    }).populate("instrumentId");

    if (!part) {
      return res.status(404).json({
        message: "Anatomy part not found"
      });
    }

    res.status(200).json(part);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to retrieve anatomy part"
    });
  }
};

module.exports = {
  getAllAnatomy,
  getAnatomyByInstrument,
  getAnatomyPart
};