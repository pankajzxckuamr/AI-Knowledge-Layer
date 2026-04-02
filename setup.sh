#!/bin/bash

# AI Knowledge Layer - Local Setup Script
# Usage: bash setup.sh

set -e

echo "🧠 AI Knowledge Layer Setup"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is required. Install from https://nodejs.org"
    exit 1
fi

echo "✅ Node.js $(node --version)"

# Backend
echo ""
echo "📦 Setting up backend..."
cd backend
npm install
cp .env.example .env
echo "✅ Backend ready"

# Website
echo ""
echo "🌐 Setting up website..."
cd ../website
npm install
echo "✅ Website ready"

# Extension
echo ""
echo "🔌 Setting up extension..."
cd ../extension
npm install
npm run build
echo "✅ Extension built"

cd ..

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🎉 Setup complete!"
echo ""
echo "📚 Next steps:"
echo "1. Add OPENAI_API_KEY to backend/.env"
echo "2. Run 'bash dev.sh' to start all services"
echo "3. Visit http://localhost:5173"
echo "4. Load extension from extension/dist/"
echo ""
echo "💡 Run 'cat QUICKSTART.md' for detailed instructions"
