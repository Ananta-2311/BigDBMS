#!/bin/bash

echo "🚀 Starting Backend Server..."

# Navigate to backend directory
cd backend

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    npm install
fi

# Start the server
echo "🔧 Starting backend server on port 5000..."
node simple-server.js

