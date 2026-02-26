/**
 * Material Normalization Service
 * Normalizes extracted materials to standard material categories
 */

const { getMaterialByKeyword, materials } = require("../data/materialDictionary");

/**
 * Normalize a single material
 */
function normalizeMaterial(materialName, materialDescription = "") {
  if (!materialName) return null;

  // Try direct lookup first
  let result = getMaterialByKeyword(materialName);

  // If not found, try with description
  if (!result && materialDescription) {
    result = getMaterialByKeyword(materialDescription);
  }

  // If still not found, try to infer from keywords
  if (!result) {
    const combined = `${materialName} ${materialDescription}`.toLowerCase();

    // Check for common material patterns
    if (
      combined.includes("battery") ||
      combined.includes("li-ion") ||
      combined.includes("lithium")
    ) {
      result = getMaterialByKeyword("lithium-ion battery");
    } else if (combined.includes("glass")) {
      result = getMaterialByKeyword("glass");
    } else if (combined.includes("plastic") || combined.includes("polymer")) {
      // Default to polyethylene for generic plastic
      result = getMaterialByKeyword("polyethylene");
    } else if (combined.includes("metal") || combined.includes("aluminum")) {
      result = getMaterialByKeyword("aluminum");
    } else if (combined.includes("cotton")) {
      result = getMaterialByKeyword("cotton");
    } else if (combined.includes("polyester") || combined.includes("fabric")) {
      result = getMaterialByKeyword("polyester");
    }
  }

  return result;
}

/**
 * Normalize a list of materials with weights
 * Distributes total weight proportionally
 */
function normalizeMaterials(materialList, totalWeight = 1.0) {
  if (!materialList || materialList.length === 0) {
    return [];
  }

  const normalized = [];
  let totalExtractedWeight = 0;

  // First pass: normalize and collect weights
  const withWeights = materialList.map((material) => {
    const normalized = normalizeMaterial(
      material.name,
      material.description || ""
    );

    if (normalized) {
      const weight = material.weight || 1.0;
      totalExtractedWeight += weight;

      return {
        original: material.name,
        normalized: normalized.name,
        normalizedId: Object.entries(materials).find(
          ([_, m]) => m.name === normalized.name
        )?.[0],
        weight,
        ...normalized
      };
    }

    return null;
  });

  // Second pass: adjust weights
  for (const item of withWeights) {
    if (item) {
      // Scale weight based on total
      const scaledWeight = totalExtractedWeight > 0 
        ? (item.weight / totalExtractedWeight) * totalWeight 
        : totalWeight / withWeights.filter(Boolean).length;

      normalized.push({
        originalName: item.original,
        name: item.normalized,
        normalizedId: item.normalizedId,
        weight: scaledWeight,
        carbonFootprint: item.carbonFootprint,
        waterUsage: item.waterUsage,
        wasteGeneration: item.wasteGeneration,
        category: item.category,
        confidence: 0.8 // Extracted materials have lower confidence
      });
    }
  }

  return normalized;
}

/**
 * Detect material from common keywords
 */
function detectMaterialCategory(text) {
  if (!text) return null;

  const lower = text.toLowerCase();

  const categories = {
    metal: ["aluminum", "steel", "copper", "iron", "titanium", "gold", "silver"],
    plastic: ["plastic", "pe", "pp", "pet", "pvc", "abs", "polyethylene", "polypropylene"],
    textile: ["cotton", "wool", "leather", "silk", "nylon", "polyester", "linen"],
    glass: ["glass", "tempered glass", "gorilla glass"],
    wood: ["wood", "bamboo", "timber"],
    rubber: ["rubber", "latex"],
    ceramic: ["ceramic", "porcelain"],
    electronic: ["battery", "circuit board", "pcb", "processor", "chip"]
  };

  for (const [category, keywords] of Object.entries(categories)) {
    if (keywords.some((keyword) => lower.includes(keyword))) {
      return category;
    }
  }

  return null;
}

/**
 * Estimate material composition from category
 * Used when material extraction fails
 */
function estimateMaterialsFromCategory(category, weight = 1.0) {
  const categoryMaterials = {
    "Mobile Phones": [
      { name: "Li-Ion Battery", percentage: 25 },
      { name: "Circuit Board", percentage: 10 },
      { name: "Glass", percentage: 35 },
      { name: "Aluminum", percentage: 15 },
      { name: "Plastic", percentage: 15 }
    ],
    "Laptops": [
      { name: "Li-Ion Battery", percentage: 15 },
      { name: "Circuit Board", percentage: 20 },
      { name: "Aluminum", percentage: 35 },
      { name: "Glass", percentage: 15 },
      { name: "Plastic", percentage: 15 }
    ],
    "Clothing": [
      { name: "Cotton", percentage: 80 },
      { name: "Synthetic Fiber", percentage: 15 },
      { name: "Polyester", percentage: 5 }
    ],
    "Footwear": [
      { name: "Leather", percentage: 40 },
      { name: "Rubber", percentage: 30 },
      { name: "Polyester", percentage: 20 },
      { name: "Cotton", percentage: 10 }
    ],
    "Accessories": [
      { name: "Plastic", percentage: 40 },
      { name: "Metal", percentage: 30 },
      { name: "Leather", percentage: 20 },
      { name: "Cotton", percentage: 10 }
    ],
    "Home & Kitchen": [
      { name: "Stainless Steel", percentage: 50 },
      { name: "Glass", percentage: 25 },
      { name: "Plastic", percentage: 25 }
    ],
    "Furniture": [
      { name: "Wood", percentage: 70 },
      { name: "Fabric", percentage: 20 },
      { name: "Metal", percentage: 10 }
    ],
    "Sports": [
      { name: "Synthetic Fiber", percentage: 40 },
      { name: "Rubber", percentage: 30 },
      { name: "Plastic", percentage: 20 },
      { name: "Metal", percentage: 10 }
    ],
    "Wearables": [
      { name: "Li-Ion Battery", percentage: 30 },
      { name: "Display", percentage: 20 },
      { name: "Plastic", percentage: 30 },
      { name: "Metal", percentage: 20 }
    ],
    "Audio": [
      { name: "Plastic", percentage: 40 },
      { name: "Metal", percentage: 30 },
      { name: "Electronic Components", percentage: 20 },
      { name: "Speaker", percentage: 10 }
    ],
    "Drinkware": [
      { name: "Stainless Steel", percentage: 60 },
      { name: "Plastic", percentage: 20 },
      { name: "Silicone", percentage: 20 }
    ],
    "Electronics": [
      { name: "Plastic", percentage: 35 },
      { name: "Metal", percentage: 30 },
      { name: "Electronic Components", percentage: 20 },
      { name: "Glass", percentage: 15 }
    ],
    "General": [
      { name: "Plastic", percentage: 35 },
      { name: "Metal", percentage: 30 },
      { name: "Electronic Components", percentage: 20 },
      { name: "Glass", percentage: 15 }
    ]
  };

  const materials = categoryMaterials[category] || categoryMaterials["Electronics"];

  return materials.map((material) => {
    const normalized = normalizeMaterial(material.name);
    const calculatedWeight = (material.percentage / 100) * weight;

    return {
      originalName: material.name,
      name: normalized ? normalized.name : material.name,
      weight: calculatedWeight,
      carbonFootprint: normalized ? normalized.carbonFootprint : 5.0,
      waterUsage: normalized ? normalized.waterUsage : 100.0,
      wasteGeneration: normalized ? normalized.wasteGeneration : 0.2,
      category: normalized ? normalized.category : "Unknown",
      confidence: 0.6, // Estimated from category has lower confidence
      source: "category-estimate"
    };
  });
}

module.exports = {
  normalizeMaterial,
  normalizeMaterials,
  detectMaterialCategory,
  estimateMaterialsFromCategory
};
