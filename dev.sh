#!/bin/bash

# AI Knowledge Layer - Development Environment
# Starts all services for local development

echo "🧠 AI Knowledge Layer - Starting All Services"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "Starting:"
echo "  📦 Backend (Port 3001)"
echo "  🌐 Website (Port 5173)"
echo "  🔌 Extension (Watch mode)"
echo ""
echo "Press Ctrl+C to stop all services"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Function to stop all services
cleanup() {
    echo ""
    echo "Shutting down..."
    kill $backend_pid 2>/dev/null || true
    kill $website_pid 2>/dev/null || true
    kill $extension_pid 2>/dev/null || true
    wait 2>/dev/null || true
    echo "✅ All services stopped"
}

trap cleanup EXIT INT TERM

# Start backend
echo "Starting backend..."
(cd backend && npm run dev) &
backend_pid=$!
sleep 2

# Start website
echo "Starting website..."
(cd website && npm run dev) &
website_pid=$!
sleep 2

# Start extension in watch mode
echo "Starting extension (watch mode)..."
(cd extension && npm run dev) &
extension_pid=$!

echo ""
echo "✅ All services running!"
echo ""
echo "📍 URLs:"
echo "   Backend:   http://localhost:3001"
echo "   Website:   http://localhost:5173"
echo "   Extension: chrome://extensions/"
echo ""
echo "💡 To load extension:"
echo "   1. Go to chrome://extensions"
echo "   2. Enable Developer mode"
echo "   3. Click 'Load unpacked'"
echo "   4. Select 'extension/dist'"
echo ""

# Wait for all processes
wait
