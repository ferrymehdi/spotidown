#!/bin/bash

# Spotify Downloader Client Launcher
echo "🎵 Starting Spotify Downloader Client..."
echo ""

# Check if Python 3 is available
if command -v python3 &> /dev/null; then
    echo "Using Python 3 to serve the client..."
    echo "Client will be available at: http://localhost:8080"
    echo "Press Ctrl+C to stop the server"
    echo ""
    python3 -m http.server 8080
elif command -v python &> /dev/null; then
    echo "Using Python 2 to serve the client..."
    echo "Client will be available at: http://localhost:8080"
    echo "Press Ctrl+C to stop the server"
    echo ""
    python -m SimpleHTTPServer 8080
else
    echo "❌ Error: Python is not installed or not in PATH"
    echo "Please install Python or use another method to serve the files"
    echo ""
    echo "Alternative methods:"
    echo "1. Use Node.js: npx http-server -p 8080"
    echo "2. Use PHP: php -S localhost:8080"
    echo "3. Use any web server to serve the files"
    exit 1
fi