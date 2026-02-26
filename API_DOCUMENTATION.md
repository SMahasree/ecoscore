# API Documentation

## Overview

EcoLens API provides endpoints for product analysis, environmental impact calculation, and budget tracking.

## Base URL

```
Development:  http://localhost:5000/api
Production:   https://api.ecolens.io/api
```

## Authentication

Currently, no authentication is required (mock mode). Future versions will include JWT authentication.

## Response Format

All responses follow this format:

```json
{
  "success": boolean,
  "data": {...},
  "error": "error message" (if success=false)
}
```

## Error Handling

| Status Code | Meaning |
|-------------|---------|
| 200 | Success |
| 400 | Bad Request |
| 404 | Not Found |
| 500 | Server Error |

## Endpoints

### Products

#### POST /products/analyze

Analyze a product from its e-commerce URL.

**Parameters:**
- `url` (string, required): Product URL from Amazon, Flipkart, or Meesho

**Example Request:**
```bash
curl -X POST http://localhost:5000/api/products/analyze \
  -H "Content-Type: application/json" \
  -d '{"url": "https://amazon.in/Samsung-Galaxy-A52-5G/dp/..." }'
```

**Example Response:**
```json
{
  "success": true,
  "product": {
    "id": "507f1f77bcf86cd799439011",
    "title": "Samsung Galaxy A52 5G - 128GB",
    "url": "https://amazon.in/...",
    "platform": "amazon",
    "price": 29999,
    "category": "Mobile Phones",
    "weight": 0.171,
    "image": "https://...",
    "impact": {
      "totalCarbon": 85.3,
      "totalWater": 250.0,
      "totalWaste": 1.2,
      "ecoScore": 65,
      "confidence": 0.75,
      "confidenceLevel": "Medium",
      "breakdown": {
        "material": {
          "carbon": 45.0,
          "confidence": 0.8
        },
        "manufacturing": {
          "carbon": 20.0,
          "confidence": 0.6
        },
        "logistics": {
          "carbon": 15.0,
          "confidence": 0.75
        },
        "packaging": {
          "carbon": 3.0,
          "confidence": 0.7
        },
        "eol": {
          "carbon": 2.3,
          "confidence": 0.5
        }
      },
      "percentageBreakdown": {
        "material": 52.8,
        "manufacturing": 23.4,
        "logistics": 17.6,
        "packaging": 3.5,
        "eol": 2.7
      }
    }
  },
  "comparison": {
    "alternatives": [
      {
        "id": "507f1f77bcf86cd799439012",
        "title": "OnePlus 11 5G - 128GB",
        "price": 42999,
        "platform": "flipkart",
        "impact": {
          "ecoScore": 72,
          "totalCarbon": 78.5
        }
      }
    ],
    "recommendation": {
      "id": "507f1f77bcf86cd799439012",
      "title": "OnePlus 11 5G - 128GB",
      "ecoScore": 72
    },
    "impactSaved": {
      "individual": {
        "carbon": 6.8,
        "water": 50,
        "waste": 0.2
      },
      "scaled1000": {
        "carbon": 6800,
        "water": 50000,
        "waste": 200
      },
      "percentageSaved": {
        "carbon": 8,
        "water": 20,
        "waste": 17
      }
    }
  }
}
```

---

#### GET /products/:id

Get detailed information about a product.

**Parameters:**
- `id` (string, required): Product MongoDB ID

**Example Request:**
```bash
curl http://localhost:5000/api/products/507f1f77bcf86cd799439011
```

**Response:** Full product object with all fields

---

#### GET /products/:id/alternatives

Get alternative products for a specific product.

**Parameters:**
- `id` (string, required): Product MongoDB ID

**Example Response:**
```json
{
  "success": true,
  "alternatives": [...],
  "recommendation": {...},
  "impactSaved": {...}
}
```

---

#### POST /products/compare

Compare environmental impact of multiple products.

**Parameters:**
- `urls` (array of strings, required): Array of product URLs (minimum 2)

**Example Request:**
```bash
curl -X POST http://localhost:5000/api/products/compare \
  -H "Content-Type: application/json" \
  -d '{
    "urls": [
      "https://amazon.in/product1",
      "https://flipkart.com/product2"
    ]
  }'
```

**Response:**
```json
{
  "success": true,
  "products": [
    {
      "id": "507f1f77bcf86cd799439011",
      "title": "Product 1",
      "price": 29999,
      "impact": {...},
      "ecoRank": 1
    },
    {
      "id": "507f1f77bcf86cd799439012",
      "title": "Product 2",
      "price": 42999,
      "impact": {...},
      "ecoRank": 2
    }
  ]
}
```

---

#### GET /products/trending/analyses

Get trending/recent product analyses.

**Response:**
```json
{
  "success": true,
  "trending": [
    {
      "_id": "...",
      "productTitle": "...",
      "platform": "amazon",
      "impact": {...},
      "createdAt": "2026-02-24T..."
    }
  ]
}
```

---

### Budget

#### GET /budget/current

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

---

#### POST /budget/track

Track a purchase in the impact budget.

**Parameters:**
- `carbon` (number, required): Carbon footprint in kg CO₂e

**Example Request:**
```bash
curl -X POST http://localhost:5000/api/budget/track \
  -H "Content-Type: application/json" \
  -d '{"carbon": 85.3}'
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

---

#### PUT /budget/limit

Update monthly budget limit.

**Parameters:**
- `limit` (number, required): New monthly limit in kg CO₂e

**Example Request:**
```bash
curl -X PUT http://localhost:5000/api/budget/limit \
  -H "Content-Type: application/json" \
  -d '{"limit": 150}'
```

---

#### GET /budget/history

Get historical budget data.

**Response:**
```json
{
  "success": true,
  "history": [
    {
      "year": 2026,
      "month": 1,
      "limit": 100,
      "used": 95
    }
  ],
  "current": {
    "year": 2026,
    "month": 2,
    "used": 25.5,
    "remaining": 74.5
  }
}
```

---

### General

#### GET /health

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-02-24T...",
  "database": "connected"
}
```

---

#### GET /methodology

Get detailed methodology and data sources.

**Response:**
```json
{
  "disclaimer": "Impact values are estimated...",
  "dataSources": [
    "EU Product Environmental Footprint (PEF)",
    "DEFRA Emission Factors",
    "USDA LCA Database",
    "ecoinvent 3.8"
  ],
  "methodology": {
    "ecoScore": {...},
    "carbonFootprint": {...},
    "confidence": {...}
  },
  "limitations": [...]
}
```

---

## Data Types

### Product Object
```typescript
{
  id: string
  title: string
  url: string
  platform: "amazon" | "flipkart" | "meesho"
  price: number
  category: string
  weight: number (kg)
  image: string (URL)
  materials: [{
    name: string
    weight: number
    carbonFootprint: number
    waterUsage: number
    wasteGeneration: number
  }]
  impact: ImpactObject
  analysisCount: number
  createdAt: ISO8601
  updatedAt: ISO8601
}
```

### Impact Object
```typescript
{
  totalCarbon: number (kg CO₂e)
  totalWater: number (liters)
  totalWaste: number (kg)
  ecoScore: number (0-100)
  confidence: number (0-1)
  confidenceLevel: "High" | "Medium" | "Low"
  breakdown: {
    material: {carbon, water, waste, confidence}
    manufacturing: {carbon, confidence}
    logistics: {carbon, breakdown: {road, air, lastMile}, confidence}
    packaging: {carbon, materials[], confidence}
    eol: {carbon, recyclingRate, confidence}
  }
  percentageBreakdown: {
    material: number
    manufacturing: number
    logistics: number
    packaging: number
    eol: number
  }
  lastUpdated: ISO8601
}
```

---

## Rate Limiting

Currently unlimited (development mode).
Production will implement rate limiting: 100 requests/minute per IP.

---

## Pagination

Not currently implemented. Future versions will support pagination for large datasets.

---

## Caching

Products are cached in MongoDB after first analysis. Subsequent requests return cached data.

---

## Webhooks

Not currently implemented. Future versions may support webhooks for real-time notifications.

---

## SDK / Client Libraries

Coming soon for popular languages:
- Python
- JavaScript/TypeScript
- Ruby
- Go

---

## Support

For API issues, please contact: api-support@ecolens.io
