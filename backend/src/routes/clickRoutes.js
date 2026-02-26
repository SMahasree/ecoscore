const express = require("express");
const router = express.Router();
const ClickTracking = require("../models/ClickTracking");

router.post("/", async (req, res) => {
  const click = await ClickTracking.create(req.body);
  res.json({ success: true });
});

module.exports = router;