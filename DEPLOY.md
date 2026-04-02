# 🚀 AI Knowledge Layer - Setup & Deployment Guide

## 🛠️ Local Development Setup

### Prerequisites

- Node.js 16+ and npm
- Chrome or Chromium-based browser
- Git

### Step 1: Clone & Install Dependencies

```bash
# Root directory
npm install

# Or install each component separately
cd extension && npm install
cd ../backend && npm install
cd ../website && npm install
```

### Step 2: Environment Configuration

Create `.env` files for each component:

**`extension/.env`:**
```
VITE_BACKEND_URL=http://localhost:3001
```

**`backend/.env`:**
```
PORT=3001
OPENAI_API_KEY=sk_your_api_key_here
NODE_ENV=development
```

**`website/.env`:**
```
VITE_API_URL=http://localhost:3001
```

### Step 3: Start Services

Open 3 separate terminals:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Runs on http://localhost:3001
```

**Terminal 2 - Website:**
```bash
cd website
npm run dev
# Runs on http://localhost:5173
```

**Terminal 3 - Extension Build:**
```bash
cd extension
npm run build
# Watch for changes: npm run dev
```

### Step 4: Load Extension

1. Go to `chrome://extensions/`
2. Enable **Developer mode** (top right)
3. Click **Load unpacked**
4. Select `extension/dist/` folder

## 🌐 Deployment

### Backend Deployment (Node.js)

#### Option 1: Heroku
```bash
cd backend
heroku create ai-knowledge-layer-api
heroku config:set OPENAI_API_KEY=sk_...
git push heroku main
```

#### Option 2: Railway.app
```bash
railway link
railway up
```

#### Option 3: Docker
```bash
docker build -t ai-knowledge-layer:latest .
docker run -p 3001:3001 -e OPENAI_API_KEY=sk_... ai-knowledge-layer
```

**Dockerfile:**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3001
CMD ["npm", "start"]
```

### Website Deployment

#### Option 1: Vercel
```bash
cd website
npm install -g vercel
vercel --prod
```

#### Option 2: Netlify
```bash
cd website
npm run build
# Drag & drop dist/ folder to Netlify
```

#### Option 3: Traditional Hosting
```bash
cd website
npm run build
# Upload dist/ folder to any web server
```

### Extension Distribution

#### Chrome Web Store
1. Create Chrome developer account
2. Package extension:
```bash
cd extension
npm run build
zip -r ai-knowledge-layer.zip dist/
```
3. Upload to Chrome Web Store
4. Fill metadata and review guidelines

## 📋 Production Checklist

### Security
- [ ] Set `NODE_ENV=production`
- [ ] Add rate limiting middleware
- [ ] Enable CORS for specific domains
- [ ] Use HTTPS everywhere
- [ ] Validate all user inputs
- [ ] Sanitize API responses
- [ ] Add authentication (optional)

### Performance
- [ ] Enable gzip compression
- [ ] Use CDN for static assets
- [ ] Cache API responses
- [ ] Monitor error rates
- [ ] Set up logging (e.g., Sentry)
- [ ] Use connection pooling for DB (future)

### Monitoring
- [ ] Set up uptime monitoring
- [ ] Monitor API response times
- [ ] Track LLM API usage
- [ ] Set up alerts for errors
- [ ] Monitor token consumption

### Scaling
- [ ] Implement request queuing
- [ ] Add caching layer (Redis)
- [ ] Load balance API servers
- [ ] Use database replication (future)
- [ ] Implement cost controls

## 📊 Environment Variables Summary

### All Services
```bash
NODE_ENV=production
```

### Backend
```bash
PORT=3001
OPENAI_API_KEY=sk_...
```

### Extension
```bash
VITE_BACKEND_URL=https://api.example.com
```

### Website
```bash
VITE_API_URL=https://api.example.com
```

## 🔍 Monitoring & Logging

### Recommended Tools
- **Error Tracking**: Sentry
- **Logs**: Winston / Morgan
- **Monitoring**: Datadog / NewRelic
- **Analytics**: Mixpanel / Amplitude

### Example: Add Sentry
```TypeScript
import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
});
```

## 💰 Cost Optimization

### LLM API Costs
- **GPT-3.5 Turbo**: ~$0.0005 per 1K tokens
- **GPT-4**: ~$0.03 per 1K tokens
- Estimated monthly: $50-500 (depends on usage)

### Strategies
1. Use `gpt-3.5-turbo` (cheaper)
2. Implement response caching
3. Limit context window
4. Monitor token usage
5. Set daily spending limits

## 🐛 Troubleshooting Deployment

### Backend won't start
```bash
# Check port is not in use
lsof -i :3001

# Check dependencies
npm ci --only=production
```

### Extension fails to load
- Clear browser cache
- Check manifest.json syntax
- Verify all JS files compile
- Check console for errors

### Website can't reach API
- Verify backend is running
- Check CORS headers
- Verify API URL in env
- Check network in DevTools

## 📚 Additional Resources

- [Node.js Deployment Guide](https://nodejs.org/en/docs/guides/nodejs-web-application-architecture/)
- [Chrome Extension Publishing](https://developer.chrome.com/docs/webstore/publish/)
- [React Deployment](https://create-react-app.dev/deployment/)

---

**Need help?** Check individual guides:
- [Backend Guide](./BACKEND.md)
- [Extension Guide](./EXTENSION.md)
- [Website Guide](./WEBSITE.md)
