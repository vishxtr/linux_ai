#!/bin/bash

# Setup script for Groq Automation Assistant
# This script installs dependencies and prepares the application for development

echo "================================================"
echo "Groq Automation Assistant - Setup"
echo "================================================"

# Check for Node.js
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "Node.js version: $(node --version)"
echo "npm version: $(npm --version)"

# Install system dependencies for native modules
echo ""
echo "Installing system dependencies..."
if command -v apt-get &> /dev/null; then
    echo "Detected Debian/Ubuntu system"
    sudo apt-get update
    sudo apt-get install -y build-essential libsecret-1-dev python3
elif command -v yum &> /dev/null; then
    echo "Detected RHEL/CentOS system"
    sudo yum install -y gcc-c++ make libsecret-devel python3
elif command -v pacman &> /dev/null; then
    echo "Detected Arch system"
    sudo pacman -S --noconfirm base-devel libsecret python
fi

# Install npm dependencies
echo ""
echo "Installing npm dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "Error: npm install failed"
    exit 1
fi

echo ""
echo "================================================"
echo "Setup completed successfully!"
echo "================================================"
echo ""
echo "To start development:"
echo "  npm run dev"
echo ""
echo "To build AppImage:"
echo "  npm run build:linux"
echo ""
