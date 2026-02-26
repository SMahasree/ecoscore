# EcoLens Deployment Guide

## Prerequisites

- Node.js 16+
- MongoDB (local or Atlas)
- Git
- npm or yarn

## Local Development Setup

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/ecolens.git
cd ecolens
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your configuration
nano .env
```

**Environment Variables:**
```
MONGO_URI=mongodb://localhost:27017/ecolens
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000
LOG_LEVEL=debug
```

### 3. Start MongoDB

**Option A: MongoDB Local**
```bash
mongod
```

**Option B: MongoDB Atlas** (Cloud)
1. Create account at [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string
4. Update `MONGO_URI` in `.env`

### 4. Start Backend Server

```bash
npm run dev
```

Server will start at `http://localhost:5000`

### 5. Frontend Setup (New Terminal)

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

Frontend will open at `http://localhost:3000`

## Production Deployment

### Heroku Deployment (Backend)

#### 1. Install Heroku CLI

```bash
npm install -g heroku
heroku login
```

#### 2. Create Heroku App

```bash
cd backend
heroku create ecolens-api
```

#### 3. Set Environment Variables

```bash
heroku config:set MONGO_URI=your_mongodb_atlas_uri
heroku config:set NODE_ENV=production
heroku config:set FRONTEND_URL=https://your-frontend-url.com
```

#### 4. Deploy

```bash
git push heroku main
```

#### 5. Verify

```bash
heroku logs --tail
heroku open
```

### Vercel Deployment (Frontend)

#### 1. Install Vercel CLI

```bash
npm i -g vercel
```

#### 2. Deploy

```bash
cd frontend
vercel
```

#### 3. Configure Environment

In Vercel dashboard:
- Go to Settings → Environment Variables
- Add `REACT_APP_API_URL` pointing to your Heroku backend

#### 4. Redeploy

```bash
vercel --prod
```

### AWS EC2 Deployment (Both)

#### 1. Launch EC2 Instance

- Select Ubuntu 22.04 LTS
- Instance type: t3.small (minimum)
- Security group: Open ports 22, 80, 443, 5000

#### 2. Connect & Setup

```bash
ssh -i your-key.pem ubuntu@your-ec2-ip

# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt install -y nodejs

# Install MongoDB
curl -fsSL https://www.mongodb.org/static/pgp/server-5.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/5.0 multiline" | sudo tee /etc/apt/sources.list.d/mongodb-org-5.0.list
sudo apt update
sudo apt install -y mongodb-org
```

#### 3. Clone & Setup

```bash
git clone your-repo-url
cd ecolens/backend

npm install
cp .env.example .env
nano .env  # Edit with production values

# Start backend with PM2
npm install -g pm2
pm2 start npm --name "ecolens-api" -- start
pm2 startup
pm2 save
```

#### 4. Nginx Reverse Proxy

```bash
sudo apt install -y nginx

# Create config
sudo nano /etc/nginx/sites-available/ecolens
```

**Config:**
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable:
```bash
sudo ln -s /etc/nginx/sites-available/ecolens /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### 5. SSL Certificate (Let's Encrypt)

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot certonly --nginx -d your-domain.com
```

### Docker Deployment

#### 1. Create Dockerfile (backend)

```dockerfile
FROM node:16-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .

EXPOSE 5000
CMD ["npm", "start"]
```

#### 2. Build & Run

```bash
docker build -t ecolens-api .
docker run -p 5000:5000 \
  -e MONGO_URI=your-uri \
  -e NODE_ENV=production \
  ecolens-api
```

#### 3. Docker Compose

```yaml
version: '3.8'

services:
  api:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      MONGO_URI: mongodb://mongo:27017/ecolens
      NODE_ENV: production
    depends_on:
      - mongo

  mongo:
    image: mongo:5.0
    volumes:
      - mongo-data:/data/db

volumes:
  mongo-data:
```

Run:
```bash
docker-compose up -d
```

## Monitoring & Maintenance

### Logs

**Heroku:**
```bash
heroku logs --tail
```

**PM2:**
```bash
pm2 logs ecolens-api
```

**Docker:**
```bash
docker logs container-id
```

### Database Backups

**MongoDB Atlas:** Automatic daily backups

**Local MongoDB:**
```bash
mongodump --uri "mongodb://..." --out ./backup
mongostore --uri "mongodb://..." --dir ./backup
```

### Performance Monitoring

- **Heroku**: Built-in metrics
- **New Relic**: APM monitoring
- **Datadog**: Infrastructure monitoring
- **MongoDB Atlas**: Built-in metrics

### Security

1. **Secrets Management**
   - Never commit `.env` files
   - Use environment variables
   - Rotate API keys regularly

2. **Database Security**
   - Enable MongoDB authentication
   - Use strong passwords
   - Whitelist IP addresses

3. **HTTPS**
   - Enable SSL/TLS certificates
   - Use HSTS headers
   - Regular security audits

4. **Rate Limiting**
   - Set up rate limits on API
   - Monitor for DDoS attacks
   - Enable CORS properly

## Scaling

### Horizontal Scaling

Using Heroku:
```bash
heroku ps:scale web=2
```

Using AWS:
- Load balancer (ELB)
- Auto-scaling group
- CloudFront CDN

### Database Scaling

**MongoDB Atlas:**
- Increase cluster tier
- Enable sharding for large datasets
- Use read replicas

### Caching

Add Redis:
```bash
docker run -p 6379:6379 redis
```

Update backend:
```javascript
const redis = require('redis');
const client = redis.createClient();
```

## Continuous Integration/Deployment

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      
      - name: Install dependencies
        run: npm install
      
      - name: Run tests
        run: npm test
      
      - name: Deploy to Heroku
        run: git push https://heroku:${{ secrets.HEROKU_API_KEY }}@git.heroku.com/ecolens-api.git main
```

## Troubleshooting

### MongoDB Connection Issues

```bash
# Test connection
mongosh "mongodb+srv://..."

# Check credentials
echo $MONGO_URI
```

### Port Already in Use

```bash
# Find process on port 5000
lsof -i :5000

# Kill process
kill -9 <PID>
```

### Frontend Can't Connect to Backend

1. Check CORS enabled in backend
2. Verify backend URL in frontend
3. Check network tab in browser DevTools
4. Ensure backend is running

### Deployment Failures

1. Check logs
2. Verify environment variables
3. Run locally first
4. Check database connection
5. Review error messages

## Support

- **Documentation**: [docs.ecolens.io](docs.ecolens.io)
- **Issues**: [github.com/yourrepo/issues](github.com/yourrepo/issues)
- **Email**: support@ecolens.io

---

**Happy Deploying! 🚀**
