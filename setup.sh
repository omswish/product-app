#!/bin/bash

# E-Commerce Full Stack Application - Setup Script
# This script automates the setup process

echo "================================"
echo "E-Commerce App Setup Script"
echo "================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi
echo "✅ Node.js found: $(node --version)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi
echo "✅ npm found: $(npm --version)"

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed. Please install PostgreSQL first."
    exit 1
fi
echo "✅ PostgreSQL found: $(psql --version)"

echo ""
echo "Installing Backend Dependencies..."
cd backend
npm install
cd ..

echo ""
echo "Installing Frontend Dependencies..."
cd frontend
npm install
cd ..

echo ""
echo "================================"
echo "✅ Setup Complete!"
echo "================================"
echo ""
echo "Next steps:"
echo "1. Update backend/.env with your PostgreSQL credentials"
echo "2. Run: psql -U postgres"
echo "3. Run: CREATE DATABASE ecommerce_db;"
echo "4. Run: \\q"
echo ""
echo "Then start the application:"
echo "Terminal 1: cd backend && npm run dev"
echo "Terminal 2: cd frontend && npm start"
echo ""
echo "Open http://localhost:3000 in your browser"
