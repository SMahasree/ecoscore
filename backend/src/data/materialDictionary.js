/**
 * Material Dictionary with LCA-based environmental impact factors
 * Data sources: EU PEF, DEFRA Emission Factors, USDA LCA Database, ecoinvent 3.8
 * 
 * Each material includes:
 * - carbonFootprint: kg CO₂e per kg of material
 * - waterUsage: liters per kg of material  
 * - wasteGeneration: kg waste per kg of material
 * - keywords: array of common names/synonyms for the material
 */

const materials = {
  // METALS
  aluminum: {
    name: "Aluminum",
    category: "Metals",
    carbonFootprint: 7.0, // High due to electricity-intensive smelting
    waterUsage: 35.0,
    wasteGeneration: 0.15,
    keywords: ["aluminum", "aluminium", "alu", "al"]
  },
  steel: {
    name: "Steel",
    category: "Metals",
    carbonFootprint: 2.5,
    waterUsage: 20.0,
    wasteGeneration: 0.08,
    keywords: ["steel", "iron", "stainless steel", "mild steel", "carbon steel"]
  },
  copper: {
    name: "Copper",
    category: "Metals",
    carbonFootprint: 3.5,
    waterUsage: 100.0, // Water-intensive mining and processing
    wasteGeneration: 0.25,
    keywords: ["copper", "cu", "brass (if copper-based)"]
  },
  titanium: {
    name: "Titanium",
    category: "Metals",
    carbonFootprint: 13.5,
    waterUsage: 50.0,
    wasteGeneration: 0.3,
    keywords: ["titanium", "ti"]
  },
  gold: {
    name: "Gold",
    category: "Metals",
    carbonFootprint: 58.0, // Extremely energy and water intensive
    waterUsage: 500.0,
    wasteGeneration: 2.0,
    keywords: ["gold", "au", "golden"]
  },
  silver: {
    name: "Silver",
    category: "Metals",
    carbonFootprint: 24.0,
    waterUsage: 200.0,
    wasteGeneration: 1.0,
    keywords: ["silver", "ag"]
  },

  // PLASTICS
  polyethylene: {
    name: "Polyethylene (PE)",
    category: "Plastics",
    carbonFootprint: 1.8,
    waterUsage: 10.0,
    wasteGeneration: 0.05,
    keywords: ["polyethylene", "pe", "hdpe", "ldpe", "plastic bag", "plastic film"]
  },
  polypropylene: {
    name: "Polypropylene (PP)",
    category: "Plastics",
    carbonFootprint: 2.0,
    waterUsage: 12.0,
    wasteGeneration: 0.06,
    keywords: ["polypropylene", "pp"]
  },
  polyethyleneTerephthalate: {
    name: "Polyethylene Terephthalate (PET)",
    category: "Plastics",
    carbonFootprint: 2.5,
    waterUsage: 15.0,
    wasteGeneration: 0.07,
    keywords: ["pet", "polyethylene terephthalate", "pte", "plastic bottle"]
  },
  polystyrene: {
    name: "Polystyrene (PS)",
    category: "Plastics",
    carbonFootprint: 3.2,
    waterUsage: 18.0,
    wasteGeneration: 0.09,
    keywords: ["polystyrene", "ps", "styrofoam", "foam"]
  },
  polyvinylChloride: {
    name: "Polyvinyl Chloride (PVC)",
    category: "Plastics",
    carbonFootprint: 4.8, // Contains chlorine, higher processing emissions
    waterUsage: 22.0,
    wasteGeneration: 0.12,
    keywords: ["pvc", "polyvinyl chloride", "vinyl", "pvc plastic"]
  },
  polyester: {
    name: "Polyester",
    category: "Plastics/Textiles",
    carbonFootprint: 5.5,
    waterUsage: 25.0,
    wasteGeneration: 0.1,
    keywords: ["polyester", "pet fabric", "synthetic fiber"]
  },
  abs: {
    name: "Acrylonitrile Butadiene Styrene (ABS)",
    category: "Plastics",
    carbonFootprint: 6.8,
    waterUsage: 30.0,
    wasteGeneration: 0.15,
    keywords: ["abs", "acrylonitrile butadiene styrene"]
  },
  acrylic: {
    name: "Acrylic",
    category: "Plastics",
    carbonFootprint: 4.5,
    waterUsage: 20.0,
    wasteGeneration: 0.1,
    keywords: ["acrylic", "pmma", "perspex", "plexiglass"]
  },

  // ELECTRONICS/BATTERIES
  liIonBattery: {
    name: "Lithium-ion Battery",
    category: "Electronics",
    carbonFootprint: 397.0, // Per kg - includes mining, processing, manufacturing
    waterUsage: 300.0,
    wasteGeneration: 5.0,
    keywords: ["lithium-ion battery", "li-ion", "lion battery", "lithium battery", "battery"]
  },
  circuitBoard: {
    name: "Circuit Board (PCB)",
    category: "Electronics",
    carbonFootprint: 156.0, // Per kg - manufacturing intensive
    waterUsage: 150.0,
    wasteGeneration: 3.0,
    keywords: ["circuit board", "pcb", "printed circuit board"]
  },
  siliconChip: {
    name: "Silicon Chip",
    category: "Electronics",
    carbonFootprint: 200.0,
    waterUsage: 250.0,
    wasteGeneration: 2.0,
    keywords: ["silicon chip", "processor", "cpu", "gpu"]
  },
  copperWiring: {
    name: "Copper Wiring",
    category: "Electronics",
    carbonFootprint: 3.5, // Same as copper
    waterUsage: 100.0,
    wasteGeneration: 0.25,
    keywords: ["copper wiring", "copper wire", "wiring"]
  },

  // TEXTILES
  cotton: {
    name: "Cotton",
    category: "Textiles",
    carbonFootprint: 8.5, // High water usage in agriculture
    waterUsage: 7000.0, // ~7000L per kg (farming-intensive)
    wasteGeneration: 0.2,
    keywords: ["cotton", "cotton fabric", "cotton cloth"]
  },
  wool: {
    name: "Wool",
    category: "Textiles",
    carbonFootprint: 20.0, // Livestock farming emissions
    waterUsage: 400.0,
    wasteGeneration: 0.3,
    keywords: ["wool", "wool fabric", "woolens"]
  },
  leather: {
    name: "Leather",
    category: "Textiles",
    carbonFootprint: 17.0, // Livestock + tanning chemicals
    waterUsage: 300.0, // Per kg tanned leather
    wasteGeneration: 2.0, // Tanning waste
    keywords: ["leather", "genuine leather", "leather hide"]
  },
  synthethicFiber: {
    name: "Synthetic Fiber (Nylon/Polyester Blend)",
    category: "Textiles",
    carbonFootprint: 6.2,
    waterUsage: 25.0,
    wasteGeneration: 0.1,
    keywords: ["nylon", "synthetic fiber", "polyester blend", "acrylic fiber"]
  },
  silk: {
    name: "Silk",
    category: "Textiles",
    carbonFootprint: 12.0,
    waterUsage: 150.0,
    wasteGeneration: 0.15,
    keywords: ["silk", "silk fabric", "pure silk"]
  },
  linen: {
    name: "Linen",
    category: "Textiles",
    carbonFootprint: 4.0, // Lower than cotton
    waterUsage: 500.0,
    wasteGeneration: 0.1,
    keywords: ["linen", "flax", "linen fabric"]
  },

  // WOOD/NATURAL MATERIALS
  wood: {
    name: "Wood",
    category: "Natural Materials",
    carbonFootprint: 2.0, // Can be negative if sustainably sourced (carbon sink)
    waterUsage: 300.0,
    wasteGeneration: 0.2,
    keywords: ["wood", "wooden", "timber", "pine", "oak", "birch"]
  },
  bamboo: {
    name: "Bamboo",
    category: "Natural Materials",
    carbonFootprint: 1.5, // Fast-growing, lower impact
    waterUsage: 200.0,
    wasteGeneration: 0.1,
    keywords: ["bamboo", "bamboo fiber", "bamboo fabric"]
  },
  cork: {
    name: "Cork",
    category: "Natural Materials",
    carbonFootprint: 0.5, // Renewable, minimal processing
    waterUsage: 50.0,
    wasteGeneration: 0.05,
    keywords: ["cork", "cork material"]
  },

  // RUBBER
  naturalRubber: {
    name: "Natural Rubber",
    category: "Rubber",
    carbonFootprint: 4.0,
    waterUsage: 500.0,
    wasteGeneration: 0.2,
    keywords: ["rubber", "natural rubber", "latex"]
  },
  syntheticRubber: {
    name: "Synthetic Rubber",
    category: "Rubber",
    carbonFootprint: 5.5,
    waterUsage: 100.0,
    wasteGeneration: 0.15,
    keywords: ["synthetic rubber", "sbr", "butadiene rubber"]
  },

  // GLASS
  glass: {
    name: "Glass",
    category: "Glass/Ceramics",
    carbonFootprint: 1.0, // Recyclable, moderate energy
    waterUsage: 50.0,
    wasteGeneration: 0.05,
    keywords: ["glass", "tempered glass", "borosilicate glass"]
  },
  ceramics: {
    name: "Ceramics/Porcelain",
    category: "Glass/Ceramics",
    carbonFootprint: 1.5,
    waterUsage: 100.0,
    wasteGeneration: 0.1,
    keywords: ["ceramic", "porcelain", "pottery", "china"]
  },

  // PAPER/CARDBOARD
  paper: {
    name: "Paper",
    category: "Paper Products",
    carbonFootprint: 1.2,
    waterUsage: 150.0,
    wasteGeneration: 0.1,
    keywords: ["paper", "cardboard", "kraft paper", "paper pulp"]
  },
  recycledPaper: {
    name: "Recycled Paper",
    category: "Paper Products",
    carbonFootprint: 0.6, // 50% lower than virgin paper
    waterUsage: 75.0,
    wasteGeneration: 0.05,
    keywords: ["recycled paper", "recycled cardboard"]
  },

  // SPECIALTY MATERIALS
  foam: {
    name: "Foam (Polyurethane)",
    category: "Foam/Insulation",
    carbonFootprint: 4.0,
    waterUsage: 50.0,
    wasteGeneration: 0.15,
    keywords: ["foam", "polyurethane foam", "pu foam", "memory foam"]
  },
  silicone: {
    name: "Silicone",
    category: "Specialty Materials",
    carbonFootprint: 6.0,
    waterUsage: 80.0,
    wasteGeneration: 0.2,
    keywords: ["silicone", "silicone rubber"]
  }
};

/**
 * Get material by keyword
 * Searches through all materials and returns the closest match
 */
function getMaterialByKeyword(keyword) {
  if (!keyword) return null;

  const normalizedKeyword = keyword.toLowerCase().trim();

  // Direct material ID lookup
  if (materials[normalizedKeyword]) {
    return materials[normalizedKeyword];
  }

  // Search through keywords
  for (const [materialId, material] of Object.entries(materials)) {
    if (
      material.keywords &&
      material.keywords.some(
        (k) =>
          k.toLowerCase().includes(normalizedKeyword) ||
          normalizedKeyword.includes(k.toLowerCase())
      )
    ) {
      return material;
    }
  }

  return null; // Not found
}

/**
 * Get all materials
 */
function getAllMaterials() {
  return Object.entries(materials).map(([id, material]) => ({
    id,
    ...material
  }));
}

/**
 * Get materials by category
 */
function getMaterialsByCategory(category) {
  return Object.entries(materials)
    .filter(([_, material]) => material.category === category)
    .map(([id, material]) => ({
      id,
      ...material
    }));
}

module.exports = {
  materials,
  getMaterialByKeyword,
  getAllMaterials,
  getMaterialsByCategory
};
