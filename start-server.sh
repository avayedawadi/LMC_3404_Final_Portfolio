#!/bin/bash

# Simple script to start a local server for the portfolio

# Get the directory where this script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Change to that directory
cd "$SCRIPT_DIR"

echo "Starting portfolio server..."
echo "Serving from: $SCRIPT_DIR"
echo "Portfolio will be available at: http://localhost:8000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Start Python's built-in HTTP server
python3 -m http.server 8000
