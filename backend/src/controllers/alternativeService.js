const { calculateCompleteImpact } = require("./impactService");
const { sortAlternatives } = require("./rankingService");

// Dummy search functions (replace with real scrapers/APIs)
const searchAmazon = async (identity) => [];
const searchMeesho = async (identity) => [];
const searchAjio = async (identity) => [];

async function findAlternatives(originalProduct) {
  const identity = {
    title: originalProduct.title,
    brand: originalProduct.brand,
    category: originalProduct.category,
    price: originalProduct.price,
    specs: originalProduct.specs || []
  };

  // 1️⃣ Search all platforms
  const amazonResults = await searchAmazon(identity);
  const meeshoResults = await searchMeesho(identity);
  const ajioResults = await searchAjio(identity);

  const allResults = [
    ...amazonResults,
    ...meeshoResults,
    ...ajioResults
  ];

  // 2️⃣ Filter by category match
  const categoryFiltered = allResults.filter(
    (p) =>
      p.category &&
      p.category.toLowerCase() === identity.category.toLowerCase()
  );

  // 3️⃣ Filter by price ±15%
  const priceFiltered = categoryFiltered.filter(
    (p) =>
      p.price >= identity.price * 0.85 &&
      p.price <= identity.price * 1.15
  );

  // 4️⃣ Calculate impact + eco score for each
  const enriched = priceFiltered.map((product) => {
    const impact = calculateCompleteImpact({
      materials: product.materials || [],
      weight: product.weight || 1
    });

    return {
      ...product,
      impact,
      ecoScore: impact.ecoScore,
      ecoValue: impact.ecoScore / product.price
    };
  });

  // 5️⃣ Apply ranking system
  const ranked = sortAlternatives(enriched, "eco");

  return ranked;
}

module.exports = {
  findAlternatives
};