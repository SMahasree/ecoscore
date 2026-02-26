exports.sortAlternatives = (alternatives, sortBy = "eco") => {
  if (!alternatives || alternatives.length === 0) return [];

  // Eco ranking
  const ecoSorted = [...alternatives].sort(
    (a, b) => b.impact.ecoScore - a.impact.ecoScore
  );

  ecoSorted.forEach((item, index) => {
    item.ecoRank = index + 1;
  });

  // Price ranking
  const priceSorted = [...alternatives].sort(
    (a, b) => a.price - b.price
  );

  priceSorted.forEach((item, index) => {
    item.priceRank = index + 1;
  });

  // Value ranking
  const valueSorted = [...alternatives].sort(
    (a, b) =>
      (b.impact.ecoScore / b.price) -
      (a.impact.ecoScore / a.price)
  );

  valueSorted.forEach((item, index) => {
    item.valueRank = index + 1;
  });

  // Apply requested sorting
  if (sortBy === "price") return priceSorted;
  if (sortBy === "value") return valueSorted;

  return ecoSorted; // default eco
};

exports.generateRankingSummary = (alternatives) => {
  if (!alternatives.length) return null;

  const bestEco = alternatives.reduce((a, b) =>
    a.impact.ecoScore > b.impact.ecoScore ? a : b
  );

  const cheapest = alternatives.reduce((a, b) =>
    a.price < b.price ? a : b
  );

  return {
    bestEco: bestEco.title,
    cheapest: cheapest.title
  };
};