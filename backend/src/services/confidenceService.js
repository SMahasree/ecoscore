function calculateConfidence(product) {
  let score = 0;

  if (product.material) score += 40;
  if (product.weight) score += 25;
  if (product.categoryMapped) score += 20;
  if (product.datasetMatch) score += 15;

  if (score >= 85) return "High";
  if (score >= 65) return "Medium";
  return "Low";
}