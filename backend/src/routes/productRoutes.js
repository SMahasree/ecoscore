const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");

router.post("/analyze", productController.analyzeProduct);

module.exports = router;