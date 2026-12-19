const express = require("express");

const router = express.Router();

const {
  getAllInstruments,
  getInstrumentBySlug,
  getInstrumentsByTradition
} = require("../controllers/instrumentController");

// Get all instruments
router.get("/", getAllInstruments);

// Get instruments by tradition
router.get("/tradition/:traditionId", getInstrumentsByTradition);

// Get instrument by slug
router.get("/:slug", getInstrumentBySlug);

module.exports = router;