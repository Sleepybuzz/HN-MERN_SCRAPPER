const express = require("express");
const { runScraper } = require("../controllers/scraperController");

const router = express.Router();

router.post("/", runScraper);

module.exports = router;
