# 🌍 EcoLens - Environmental Impact Analysis Platform

A full-stack web application that helps users make eco-conscious purchasing decisions by analyzing the environmental impact of products from e-commerce platforms.

## 🎯 Features

- **🔗 Instant Product Analysis**: Paste a URL from Amazon, Flipkart, or Meesho
- **📊 Eco Score (0-100)**: Comprehensive environmental impact rating with confidence levels
- **🌱 Impact Breakdown**: Understand what drives the environmental impact:
  - Material extraction & processing (40%)
  - Manufacturing energy (25%)
  - Logistics & transportation (20%)
  - Packaging (10%)
  - End-of-life recycling (5%)
- **💡 Smart Alternatives**: Automatically finds 3-5 comparable eco-friendly alternatives
- **📈 Impact Savings**: Shows how much environmental impact you save by choosing the best option (individual + scaled to 1,000 users)
- **💾 Impact Budget**: Track monthly CO₂e budget and monitor usage
- **🔍 Transparency**: All values labeled as "estimated" with confidence levels and detailed methodology
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

## 🏗️ Architecture

```
ecoscore/
├── backend/
│   ├── src/
│   │   ├── controllers/     # API endpoint handlers
│   │   ├── routes/          # Express route definitions
│   │   ├── services/        # Business logic (scraper, normalization, impact, comparison)
│   │   ├── models/          # MongoDB schemas (Product, User, Analysis)
│   │   ├── data/            # Material dictionary & impact factors
│   │   ├── middleware/      # Express middleware
│   │   ├── utils/           # Helper functions
│   │   └── index.js         # Main server entry point
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── pages/           # React pages (Home, Analysis, Methodology)
    │   ├── components/      # Reusable React components
    │   ├── hooks/           # Custom React hooks
    │   ├── styles/          # Global CSS and Tailwind config
    │   ├── utils/           # Frontend utilities
    │   ├── App.jsx          # Main app component
    │   └── index.js         # React entry point
    ├── package.json
    └── tailwind.config.js
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- MongoDB (local or Atlas)
- Basic knowledge of Node.js and React

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` with your MongoDB connection:
```
MONGO_URI=mongodb://localhost:27017/ecolens
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000
```

Start the backend:
```bash
npm run dev
```

The backend will be available at `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend
npm install
npm start
```

The frontend will open at `http://localhost:3000`

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. Analyze Product
**POST** `/products/analyze`

Analyze a product from URL and get its environmental impact.

**Request:**
```json
{
  "url": "https://amazon.in/product-page"
}
```

**Response:**
```json
{
  "success": true,
  "product": {
    "id": "product_id",
    "title": "Product Title",
    "price": 29999,
    "category": "Mobile Phones",
    "platform": "amazon",
    "weight": 0.171,
    "impact": {
      "totalCarbon": 85.3,
      "totalWater": 250.0,
      "totalWaste": 1.2,
      "ecoScore": 65,
      "confidence": 0.75,
      "confidenceLevel": "Medium"
    }
  },
  "comparison": {
    "alternatives": [...],
    "recommendation": {...},
    "impactSaved": {
      "individual": {"carbon": 15.2, "water": 50, "waste": 0.3},
      "scaled1000": {"carbon": 15200, "water": 50000, "waste": 300},
      "percentageSaved": {"carbon": 18, "water": 20, "waste": 25}
    }
  }
}
```

#### 2. Get Product Details
**GET** `/products/:id`

Retrieve detailed information about a previously analyzed product.

**Response:**
```json
{
  "success": true,
  "product": {
    "_id": "product_id",
    "title": "Product Title",
    "url": "https://...",
    "platform": "amazon",
    "price": 29999,
    "category": "Mobile Phones",
    "materials": [...],
    "impact": {...}
  }
}
```

#### 3. Get Alternatives
**GET** `/products/:id/alternatives`

Get eco-friendly alternative products for a specific product.

**Response:**
```json
{
  "success": true,
  "alternatives": [...],
  "recommendation": {...},
  "impactSaved": {...}
}
```

#### 4. Compare Multiple Products
**POST** `/products/compare`

Compare environmental impact of multiple products.

**Request:**
```json
{
  "urls": [
    "https://amazon.in/product1",
    "https://flipkart.com/product2"
  ]
}
```

**Response:**
```json
{
  "success": true,
  "products": [
    {
      "id": "product_id",
      "title": "Product Title",
      "price": 29999,
      "impact": {...},
      "ecoRank": 1
    }
  ]
}
```

#### 5. Get Budget Status
**GET** `/budget/current`

Get current monthly impact budget status.

**Response:**
```json
{
  "success": true,
  "budget": {
    "monthlyLimit": 100,
    "used": 25.5,
    "remaining": 74.5,
    "usagePercentage": 25.5,
    "month": "February 2026"
  }
}
```

#### 6. Track Purchase
**POST** `/budget/track`

Track a purchase against the impact budget.

**Request:**
```json
{
  "carbon": 85.3
}
```

**Response:**
```json
{
  "success": true,
  "budget": {
    "used": 110.8,
    "remaining": -10.8,
    "usagePercentage": 110.8
  }
}
```

#### 7. Get Methodology
**GET** `/methodology`

Get detailed information about how impact is calculated.

## 🧮 Impact Calculation

### Eco Score Formula
```
EcoScore = 100 - WeightedNormalizedImpact

Where:
WeightedNormalizedImpact = 
  (Material_Impact / 50) × 0.40 +
  (Manufacturing_Impact / 30) × 0.25 +
  (Logistics_Impact / 20) × 0.20 +
  (Packaging_Impact / 5) × 0.10 +
  (EOL_Impact / 5) × 0.05
```

### Material Dictionary
The backend includes a comprehensive material dictionary with 50+ materials:

**Metals:** Aluminum (7.0), Steel (2.5), Copper (3.5), Gold (58.0), etc.
**Plastics:** Polyethylene (1.8), PVC (4.8), ABS (6.8), etc.
**Textiles:** Cotton (8.5), Wool (20.0), Leather (17.0), etc.
**Electronics:** Li-ion Battery (397.0), Circuit Board (156.0), etc.

Each material includes:
- Carbon footprint (kg CO₂e/kg)
- Water usage (liters/kg)
- Waste generation (kg/kg)

## 📊 Sample Data

The application includes mock data for demonstration:

**Products:**
- Samsung Galaxy A52 5G (Amazon)
- Lenovo IdeaPad 3 Laptop (Flipkart)
- Organic Cotton T-Shirt (Amazon)
- Bamboo Cutting Board (Meesho)
- Recycled Polyester Backpack (Amazon)

**Alternatives:**
- 10+ alternative products across different categories
- Comparable prices and categories
- Varied eco-scores for comparison

## 🔐 Legal & Compliance

### Disclaimers
- All impact values are **estimated**
- Based on publicly available LCA datasets
- Actual impacts vary by manufacturer
- No manufacturer-specific claims
- Regional assumptions apply

### Data Sources
- EU Product Environmental Footprint (PEF)
- DEFRA Emission Factors (UK)
- USDA LCA Database
- ecoinvent 3.8
- EPD International

## 🎨 Tech Stack

### Backend
- **Node.js** + **Express.js** - Server framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Axios** - HTTP client
- **Cheerio** - HTML parsing (for future real scraping)

### Frontend
- **React 18** - UI library
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **React Router** - Navigation
- **Axios** - HTTP client

## 📝 File Structure Details

### Backend Key Files

**Services:**
- `scraperService.js` - Product extraction from URLs
- `normalizationService.js` - Material standardization
- `impactService.js` - Impact calculation engine
- `comparisonService.js` - Alternative finding & ranking

**Data:**
- `materialDictionary.js` - 50+ materials with LCA factors
- `impactFactors.js` - Category defaults, platform logistics, scoring

**Models:**
- `Product.js` - Product schema with impact data
- `Analysis.js` - Analysis history
- `User.js` - User preferences and impact budget

### Frontend Key Files

**Pages:**
- `HomePage.jsx` - URL input and hero
- `AnalysisPage.jsx` - Results display
- `MethodologyPage.jsx` - Transparency information

**Components:**
- `EcoScoreCard.jsx` - Score visualization
- `ImpactDrivers.jsx` - Impact breakdown
- `Alternatives.jsx` - Product alternatives
- `ImpactBudget.jsx` - Budget tracking

## 🚢 Deployment

### Backend Deployment (Heroku)
```bash
cd backend
heroku create ecolens-api
git push heroku main
```

### Frontend Deployment (Vercel)
```bash
cd frontend
vercel
```

### Environment Variables

**Backend (.env):**
```
MONGO_URI=your_mongodb_uri
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://your-frontend-url.com
```

**Frontend (.env.local):**
```
REACT_APP_API_URL=https://your-backend-url.com
```

## 📞 Support

For questions or feedback:
- 📧 Email: hello@ecolens.io
- 🐛 Issues: GitHub Issues
- 💬 Discussions: GitHub Discussions

## 📄 License

MIT License - feel free to use this project!

## 🙏 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

**Made with 🌱 for a sustainable future**
