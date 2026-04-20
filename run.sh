#!/bin/bash

# Define colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}=== CEUAMI Web Platform ===${NC}"

# Check for .env file
if [ ! -f .env ]; then
    echo -e "${YELLOW}WARNING: .env file not found!${NC}"
    echo "Please copy .env.example to .env and configure your database."
    echo "Some features (database, auth) will not work without it."
fi

# Check for node_modules
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}Installing dependencies...${NC}"
    npm install
fi

echo -e "${GREEN}Starting development server...${NC}"
npm run dev
