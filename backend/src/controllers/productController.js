const alternativeService = require("../services/alternativeService");
const ecoService = require("../services/ecoService");

// Helper: Safe async wrapper
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// ===============================
// ANALYZE PRODUCT
// ===============================
exports.analyzeProduct = asyncHandler(async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({
      success: false,
      message: "Product URL is required"
    });
  }

  // 🔎 Step 1: Extract Product Identity (Keyword-based)
  const titleFromUrl = decodeURIComponent(
    url.split("/").pop().replace(/-/g, " ")
  );

  const product = {
    title: titleFromUrl,
    brand: "Unknown",
    category: "general",
    price: 1000 // default fallback (you can improve later)
  };

  // 🌱 Step 2: Generate Eco Score
  const ecoData = ecoService.calculateEcoScore(product);

  // 🔁 Step 3: Find Alternatives
  const alternatives = await alternativeService.findAlternatives(product);

  // 🏆 Step 4: Rank Alternatives
  const ranked = alternatives.map((item) => {
    const eco = ecoService.calculateEcoScore(item);

    return {
      ...item,
      ecoScore: eco.score,
      carbon: eco.carbon
    };
  });

  ranked.sort((a, b) => b.ecoScore - a.ecoScore);

  // 📦 Final Response
  res.json({
    success: true,
    originalProduct: {
      ...product,
      ecoScore: ecoData.score,
      carbon: ecoData.carbon
    },
    alternatives: ranked
  });
});