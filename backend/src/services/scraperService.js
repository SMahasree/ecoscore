const axios = require("axios");
const cheerio = require("cheerio");

async function scrapeProduct(url) {
  try {
    new URL(url);
    const platform = identifyPlatform(url);

    if (platform === "unknown") {
      throw new Error(
        "Unsupported platform. Please use Amazon, Flipkart, Meesho, or Ajio."
      );
    }

    // 🔥 Try real scraping first (Amazon example)
    if (platform === "amazon") {
      try {
        const { data } = await axios.get(url, {
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
          }
        });

        const $ = cheerio.load(data);

        const title = $("#productTitle").text().trim();
        const priceText = $(".a-price-whole")
          .first()
          .text()
          .replace(/,/g, "");

        const price = parseFloat(priceText) || 0;

        if (title) {
          const category = detectCategory(title);
          const weight = getCategoryWeight(category);

          return {
            platform,
            title,
            url,
            price,
            category,
            weight,
            description: title,
            searchUrls: generateSearchUrls(title),
            manufacturer: "Amazon",
            warranty: "1 year",
            image:
              $("#landingImage").attr("src") ||
              "https://via.placeholder.com/300"
          };
        }
      } catch (scrapeError) {
        console.log("⚠️ Amazon HTML scraping failed, using fallback...");
      }
    }

    // 🔄 Fallback (your existing URL-based logic)
    const product = extractProductFromUrl(url, platform);

    console.log("Scraped product (fallback):", product);
    return product;

  } catch (error) {
    console.error("Scraping error:", error.message);
    throw new Error(`Failed to scrape product: ${error.message}`);
  }
}