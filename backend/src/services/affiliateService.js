function generateAffiliateLink(productUrl, platform) {

  const tags = {
    amazon: "tag=ecolens-21",
    flipkart: "affid=ecolens",
    meesho: "aff_id=eco123"
  };

  return `${productUrl}?${tags[platform]}`;
}