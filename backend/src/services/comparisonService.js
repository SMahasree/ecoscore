/**
 * Comparison Service
 * Finds alternative products and compares them
 */

const { scrapeProduct } = require("./scraperService");
const { normalizeMaterials, estimateMaterialsFromCategory } = require("./normalizationService");
const { calculateCompleteImpact } = require("./impactService");

// Mock database of alternative products
const alternativeDatabase = [
  {
    platform: "flipkart",
    title: "OnePlus 11 5G Smartphone - 128GB",
    url: "https://flipkart.com/oneplus-11-5g/p/ITMXYZ789",
    price: 42999,
    category: "Mobile Phones",
    weight: 0.161,
    description:
      "5G smartphone, Snapdragon 8 Gen 2, 128GB storage, 8GB RAM, AMOLED display, Li-Ion 5000mAh battery, Gorilla Glass",
    manufacturer: "OnePlus"
  },
  {
    platform: "meesho",
    title: "Mi 12 Pro Smartphone - 256GB",
    url: "https://meesho.com/mi-12-pro/p/MI12PRO256",
    price: 39999,
    category: "Mobile Phones",
    weight: 0.204,
    description:
      "Flagship phone, Snapdragon 8+ Gen 1, 256GB storage, 12GB RAM, AMOLED display, Li-Ion 4600mAh battery",
    manufacturer: "Xiaomi"
  },
  {
    platform: "amazon",
    title: "HP Pavilion 15 Laptop - 512GB SSD",
    url: "https://amazon.in/hp-pavilion-15/p/HPPAV512",
    price: 59999,
    category: "Laptops",
    weight: 1.9,
    description:
      "15.6 FHD display, Intel Core i7-12th Gen, 16GB DDR4, 512GB SSD, Windows 11, Li-Ion battery",
    manufacturer: "HP"
  },
  {
    platform: "flipkart",
    title: "Dell Inspiron 15 Laptop - 256GB SSD",
    url: "https://flipkart.com/dell-inspiron-15/p/DELINS256",
    price: 49999,
    category: "Laptops",
    weight: 1.75,
    description:
      "15.6 FHD, Intel Core i5-12th Gen, 8GB DDR4, 256GB SSD, Windows 11",
    manufacturer: "Dell"
  },
  {
    platform: "amazon",
    title: "H&M Organic Cotton Shirt",
    url: "https://amazon.in/hm-organic-cotton-shirt/p/HMSHIRT001",
    price: 799,
    category: "Clothing",
    weight: 0.22,
    description:
      "100% organic cotton, sustainable sourcing, machine washable",
    manufacturer: "H&M"
  },
  {
    platform: "meesho",
    title: "Decathlon Sustainable T-Shirt",
    url: "https://meesho.com/decathlon-tshirt/p/DECA12345",
    price: 449,
    category: "Clothing",
    weight: 0.18,
    description:
      "Made from organic cotton blend, eco-friendly dyes, certified sustainable",
    manufacturer: "Decathlon"
  }
];

/**
 * Calculate price range for alternatives
 * ±30% of original price
 */
function calculatePriceRange(originalPrice) {
  const tolerance = originalPrice * 0.3;
  return {
    min: originalPrice - tolerance,
    max: originalPrice + tolerance
  };
}

/**
 * Find alternative products
 */
async function findAlternatives(product, maxCount = 5) {
  const priceRange = calculatePriceRange(product.price);

  // Filter candidates that match category and price range
  const candidates = alternativeDatabase.filter(
    (alt) =>
      alt.category === product.category &&
      alt.price >= priceRange.min &&
      alt.price <= priceRange.max &&
      alt.url !== product.url // Don't include original
  );

  // If not enough candidates, relax price constraint
  if (candidates.length < 3) {
    const relaxedRange = calculatePriceRange(product.price * 1.5);
    return alternativeDatabase.filter(
      (alt) =>
        alt.category === product.category &&
        alt.price >= relaxedRange.min &&
        alt.price <= relaxedRange.max &&
        alt.url !== product.url
    );
  }

  return candidates.slice(0, maxCount);
}

/**
 * Prepare alternative product with impact analysis
 */
async function analyzeAlternative(alternativeData) {
  const product = {
    ...alternativeData,
    createdAt: new Date()
  };

  // Normalize materials
  const extractedMaterials = []; // Would normally extract from product page
  const estimatedMaterials = estimateMaterialsFromCategory(
    product.category,
    product.weight
  );
  product.materials = estimatedMaterials;

  // Calculate impact
  const impact = calculateCompleteImpact(product);

  return {
    ...product,
    impact
  };
}

/**
 * Compare multiple products
 */
async function compareProducts(productIds) {
  // In production, would fetch actual products from database
  // For now, use first product + alternatives
  const products = [];

  // This would normally query the database
  return products;
}

/**
 * Rank alternatives by eco score
 */
function rankAlternatives(alternatives) {
  return alternatives.sort((a, b) => {
    // Higher eco score is better
    return (b.impact?.ecoScore || 0) - (a.impact?.ecoScore || 0);
  });
}

/**
 * Calculate impact saved by choosing better alternative
 */
function calculateImpactSaved(originalProduct, recommendedAlternative) {
  const originalImpact = originalProduct.impact;
  const altImpact = recommendedAlternative.impact;

  const savedCarbon = Math.max(
    0,
    originalImpact.totalCarbon - altImpact.totalCarbon
  );
  const savedWater = Math.max(
    0,
    originalImpact.totalWater - altImpact.totalWater
  );
  const savedWaste = Math.max(
    0,
    originalImpact.totalWaste - altImpact.totalWaste
  );

  return {
    individual: {
      carbon: parseFloat(savedCarbon.toFixed(2)),
      water: parseFloat(savedWater.toFixed(2)),
      waste: parseFloat(savedWaste.toFixed(2))
    },
    // Scaled to 1000 users
    scaled1000: {
      carbon: parseFloat((savedCarbon * 1000).toFixed(2)),
      water: parseFloat((savedWater * 1000).toFixed(2)),
      waste: parseFloat((savedWaste * 1000).toFixed(2))
    },
    percentageSaved: {
      carbon: originalImpact.totalCarbon > 0 
        ? parseFloat(((savedCarbon / originalImpact.totalCarbon) * 100).toFixed(1))
        : 0,
      water: originalImpact.totalWater > 0
        ? parseFloat(((savedWater / originalImpact.totalWater) * 100).toFixed(1))
        : 0,
      waste: originalImpact.totalWaste > 0
        ? parseFloat(((savedWaste / originalImpact.totalWaste) * 100).toFixed(1))
        : 0
    }
  };
}

/**
 * Get comprehensive comparison analysis
 */
async function getComparisonAnalysis(originalProduct) {
  try {
    // Find alternatives
    const alternativesData = await findAlternatives(originalProduct, 5);

    // Analyze each alternative
    const analyzedAlternatives = await Promise.all(
      alternativesData.map((alt) => analyzeAlternative(alt))
    );

    // Rank by eco score
    const ranked = rankAlternatives(analyzedAlternatives);

    // Calculate impact saved
    const impactSaved =
      ranked.length > 0
        ? calculateImpactSaved(originalProduct, ranked[0])
        : null;

    return {
      originalProduct: {
        id: originalProduct.id,
        title: originalProduct.title,
        price: originalProduct.price,
        impact: originalProduct.impact
      },
      alternatives: ranked.map((alt, index) => ({
        title: alt.title,
        price: alt.price,
        platform: alt.platform,
        manufacturer: alt.manufacturer,
        impact: alt.impact,
        rank: index + 1
      })),
      recommendation: ranked.length > 0 ? ranked[0] : null,
      impactSaved
    };
  } catch (error) {
    console.error("Error in comparison analysis:", error);
    throw error;
  }
}

module.exports = {
  findAlternatives,
  analyzeAlternative,
  compareProducts,
  rankAlternatives,
  calculateImpactSaved,
  getComparisonAnalysis
};
