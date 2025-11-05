#!/bin/bash

# CodeClarity Launch Script
# Starts the Next.js dev server and opens the app in browsers

set -e  # Exit on error

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 CodeClarity Launch Script${NC}"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${YELLOW}⚠️  Node.js not found. Installing via Homebrew...${NC}"
    if ! command -v brew &> /dev/null; then
        echo "❌ Homebrew not found. Please install Homebrew first:"
        echo "   /bin/bash -c \"\$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)\""
        exit 1
    fi
    brew install node
fi

echo -e "${GREEN}✓ Node.js found: $(node --version)${NC}"
echo -e "${GREEN}✓ npm found: $(npm --version)${NC}"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}📦 Installing dependencies...${NC}"
    npm install
    echo ""
fi

# Kill any existing process on port 9002
if lsof -Pi :9002 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    echo -e "${YELLOW}⚠️  Port 9002 is in use. Killing existing process...${NC}"
    lsof -ti:9002 | xargs kill -9 2>/dev/null || true
    sleep 1
fi

# Start the dev server in the background
echo -e "${BLUE}🔧 Starting Next.js dev server on port 9002...${NC}"
node node_modules/next/dist/bin/next dev --turbopack -p 9002 > /dev/null 2>&1 &
SERVER_PID=$!

# Wait for server to be ready
echo -e "${YELLOW}⏳ Waiting for server to start...${NC}"
for i in {1..30}; do
    if curl -s http://localhost:9002 > /dev/null 2>&1; then
        echo -e "${GREEN}✓ Server is ready!${NC}"
        break
    fi
    if [ $i -eq 30 ]; then
        echo "❌ Server failed to start within 30 seconds"
        kill $SERVER_PID 2>/dev/null || true
        exit 1
    fi
    sleep 1
done

echo ""
echo -e "${GREEN}✅ CodeClarity is running!${NC}"
echo ""
echo -e "   🌐 Local:   ${BLUE}http://localhost:9002${NC}"
echo -e "   🔗 Network: ${BLUE}http://$(ipconfig getifaddr en0 2>/dev/null || echo "N/A"):9002${NC}"
echo ""

# Open in Chrome if available
if command -v open &> /dev/null; then
    echo -e "${BLUE}🌍 Opening in Chrome...${NC}"
    open -a "Google Chrome" http://localhost:9002 2>/dev/null || echo "   (Chrome not found, skipping)"
fi

echo ""
echo -e "${YELLOW}Press Ctrl+C to stop the server${NC}"
echo ""

# Wait for the server process
wait $SERVER_PID
