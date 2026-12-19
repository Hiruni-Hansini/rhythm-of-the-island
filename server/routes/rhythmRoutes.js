const express = require("express");

const router = express.Router();

const {
  getAllRhythms,
  getRhythmBySlug,
  getRhythmsByInstrument
} = require("../controllers/rhythmController");

// Get all rhythms
router.get("/", getAllRhythms);

// Get rhythms by instrument
router.get("/instrument/:instrumentId", getRhythmsByInstrument);

// Get rhythm by slug
router.get("/:slug", getRhythmBySlug);

module.exports = router;