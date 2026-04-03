#!/bin/bash
# ClientFlow — Local development server (Mac / Linux)

PORT=5000
URL="http://localhost:$PORT"

echo ""
echo "  ClientFlow Agency — Local Server"
echo "  ================================"
echo "  Starting on $URL"
echo "  Press Ctrl+C to stop."
echo ""

# Open browser after a short delay
(sleep 1.2 && open "$URL" 2>/dev/null || xdg-open "$URL" 2>/dev/null) &

# Prefer Python 3, fall back to Python 2
if command -v python3 &>/dev/null; then
  python3 -m http.server $PORT
elif command -v python &>/dev/null; then
  python -m SimpleHTTPServer $PORT
else
  echo "Python not found. Install Python from https://python.org"
  exit 1
fi
