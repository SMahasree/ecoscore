exports.calculateEcoScore = (product) => {
  // Simple mock scoring logic (safe version)
  const baseCarbon = Math.floor(Math.random() * 50) + 20;

  const score = Math.max(100 - baseCarbon, 10);

  return {
    score,
    carbon: baseCarbon
  };
};