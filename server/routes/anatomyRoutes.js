const express = require("express");

const router = express.Router();

const {
  getAllAnatomy,
  getAnatomyByInstrument,
  getAnatomyPart
} = require("../controllers/anatomyController");

// Get all anatomy parts
router.get("/", getAllAnatomy);

// Get anatomy parts by instrument
router.get("/instrument/:instrumentId", getAnatomyByInstrument);

// Get a specific anatomy part
router.get("/instrument/:instrumentId/:slug", getAnatomyPart);

module.exports = router;