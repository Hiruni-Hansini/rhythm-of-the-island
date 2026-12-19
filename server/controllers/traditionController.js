const Tradition = require("../models/Tradition");

// Get all traditions
const getAllTraditions = async (req, res) => {
  try {
    const traditions = await Tradition.find();

    res.status(200).json(traditions);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to retrieve traditions"
    });
  }
};

module.exports = {
  getAllTraditions
};