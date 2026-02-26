// D:\ecoscore\frontend\src\pages\AnalysisPage.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

function AnalysisPage({ productUrl }) {
  const [analysis, setAnalysis] = useState(null);  // stores API response
  const [loading, setLoading] = useState(false);   // loading state
  const [error, setError] = useState(null);        // error state

  useEffect(() => {
    if (!productUrl) return; // don't fetch if URL is empty

    const fetchAnalysis = async () => {
      try {
        setLoading(true);
        const response = await axios.post(
          `${process.env.REACT_APP_API_URL}/api/products/analyze`,
          { url: productUrl }
        );
        setAnalysis(response.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching analysis:", err);
        setError("Failed to fetch product analysis. Please try again.");
        setAnalysis(null);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalysis();
  }, [productUrl]);

  // Loading state
  if (loading) return <p>Loading product analysis...</p>;

  // Error state
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  // If no analysis or ecoScore
  if (!analysis || analysis.ecoScore === undefined) {
    return <p>No eco score available for this product.</p>;
  }

  // Main render
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Product Analysis</h1>
      <p><strong>Eco Score:</strong> {analysis.ecoScore}</p>
      {/* Example: show more fields if available */}
      {analysis.price && <p><strong>Price:</strong> {analysis.price}</p>}
      {analysis.name && <p><strong>Name:</strong> {analysis.name}</p>}
    </div>
  );
}

export default AnalysisPage;