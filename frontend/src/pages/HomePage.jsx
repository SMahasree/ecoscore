/**
 * Home Page
 * Main entry point - URL input and analysis start
 */

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Leaf, ArrowRight, Zap } from "lucide-react";

const HomePage = () => {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post("/api/products/analyze", { url });

      if (response.data.success) {
        // Store result and navigate to analysis page
        sessionStorage.setItem(
          "analysisResult",
          JSON.stringify(response.data)
        );
        navigate("/analysis", {
          state: { productId: response.data.data?.product?.id }
        });
      }
    } catch (err) {
      setError(
        err.response?.data?.error ||
          err.response?.data?.message ||
          err.message ||
          "Failed to analyze product. Please check the URL and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 flex flex-col">
      {/* Navigation */}
      <nav className="backdrop-blur-md bg-white/5 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-emerald-500" />
            <h1 className="text-2xl font-bold text-gradient">EcoLens</h1>
          </div>
          <a
            href="/methodology"
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            Methodology
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-2xl w-full space-y-12">
          {/* Headline */}
          <div className="text-center space-y-4">
            <h2 className="text-5xl font-bold text-white leading-tight">
              Make Eco-Conscious
              <br />
              <span className="text-gradient">Purchasing Decisions</span>
            </h2>
            <p className="text-xl text-gray-400">
              Analyze environmental impact of products from Amazon, Flipkart &
              Meesho instantly
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="p-4 rounded-lg bg-white/5 border border-white/10 text-center">
              <span className="text-2xl mb-2 block">⚡</span>
              <p className="text-sm text-gray-300">Instant Analysis</p>
            </div>
            <div className="p-4 rounded-lg bg-white/5 border border-white/10 text-center">
              <span className="text-2xl mb-2 block">🌍</span>
              <p className="text-sm text-gray-300">Real Impact</p>
            </div>
            <div className="p-4 rounded-lg bg-white/5 border border-white/10 text-center">
              <span className="text-2xl mb-2 block">🎯</span>
              <p className="text-sm text-gray-300">Better Choices</p>
            </div>
          </div>

          {/* Input Form */}
          <form onSubmit={handleAnalyze} className="space-y-4">
            <div className="relative">
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste product URL (Amazon, Flipkart, Meesho)"
                className="input text-lg py-4 pl-5 pr-16"
                required
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !url}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-gray-600 p-3 rounded-lg transition-colors"
              >
                {loading ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <ArrowRight className="w-6 h-6 text-white" />
                )}
              </button>
            </div>

            {error && (
              <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-200 text-sm">
                {error}
              </div>
            )}

            <p className="text-xs text-gray-500 text-center">
              Supports: amazon.in • flipkart.com • meesho.com
            </p>
          </form>

          {/* Info Section */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-lg glassmorphism space-y-3">
              <h3 className="font-semibold text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-emerald-400" />
                How It Works
              </h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>✓ Paste product URL</li>
                <li>✓ Get instant eco score</li>
                <li>✓ See impact breakdown</li>
                <li>✓ Find alternatives</li>
                <li>✓ Track savings</li>
              </ul>
            </div>

            <div className="p-6 rounded-lg glassmorphism space-y-3">
              <h3 className="font-semibold text-white flex items-center gap-2">
                <Leaf className="w-5 h-5 text-emerald-400" />
                Impact Metrics
              </h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>📊 Eco Score (0-100)</li>
                <li>🌍 Carbon Footprint</li>
                <li>💧 Water Usage</li>
                <li>♻️ Waste Generation</li>
                <li>🎯 Data Confidence</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="backdrop-blur-md bg-white/5 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center text-sm text-gray-500">
          <p>
            Impact values are estimated. See{" "}
            <a href="/methodology" className="text-emerald-400 hover:text-emerald-300">
              methodology
            </a>{" "}
            for details.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
