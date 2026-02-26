exports.findAlternatives = async (originalProduct) => {
  const basePrice = originalProduct.price;

  const alternatives = [
    {
      title: originalProduct.title,
      platform: "Amazon",
      price: Math.round(basePrice * 0.9)
    },
    {
      title: originalProduct.title,
      platform: "Flipkart",
      price: Math.round(basePrice * 1.05)
    },
    {
      title: originalProduct.title,
      platform: "Meesho",
      price: Math.round(basePrice * 0.85)
    }
  ];

  // Apply ±15% filter
  return alternatives.filter(
    (p) =>
      p.price >= basePrice * 0.85 &&
      p.price <= basePrice * 1.15
  );
};