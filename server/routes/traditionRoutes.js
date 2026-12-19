const express = require("express");

const router = express.Router();

const {
  getAllTraditions
} = require("../controllers/traditionController");

// Get all traditions
router.get("/", getAllTraditions);

module.exports = router;