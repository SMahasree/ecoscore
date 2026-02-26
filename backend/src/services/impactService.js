/**
 * Impact Service
 * All environmental values are ESTIMATED
 */

const MATERIAL_DATA = {
  plastic: { carbon: 6, water: 50, waste: 2 },
  cotton: { carbon: 4, water: 120, waste: 1.5 },
  steel: { carbon: 8, water: 30, waste: 3 },
  aluminum: { carbon: 10, water: 40, waste: 2.5 },
  polyester: { carbon: 7, water: 60, waste: 2 },
  leather: { carbon: 15, water: 200, waste: 4 },
  glass: { carbon: 5, water: 20, waste: 1 },
  default: { carbon: 5, water: 50, waste: 2 }
};

exports.calculateCompleteImpact = ({ materials = [], weight = 1 }) => {
  let totalCarbon = 0;
  let totalWater = 0;
  let totalWaste = 0;

  const materialList =
    materials.length > 0 ? materials.map(m => m.name?.toLowerCase()) : ["default"];

  materialList.forEach((material) => {
    const impact = MATERIAL_DATA[material] || MATERIAL_DATA.default;

    totalCarbon += impact.carbon * weight;
    totalWater += impact.water * weight;
    totalWaste += impact.waste * weight;
  });

  const ecoScore = Math.max(
    0,
    100 - (totalCarbon * 0.5 + totalWaste * 5 + totalWater * 0.02)
  );

  return {
    totalCarbon: +totalCarbon.toFixed(2),
    totalWater: +totalWater.toFixed(2),
    totalWaste: +totalWaste.toFixed(2),
    ecoScore: +ecoScore.toFixed(1)
  };
};