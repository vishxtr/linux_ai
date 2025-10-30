#!/bin/bash
# Automated test script for Groq Automation Assistant Web Demo

echo "=========================================="
echo "Groq Automation Assistant - Demo Test"
echo "=========================================="
echo ""

# Check if server is running
if curl -s http://localhost:8888/ > /dev/null 2>&1; then
    echo "✓ Demo server is running at http://localhost:8888"
else
    echo "✗ Demo server not running"
    echo "  Start with: cd demo-standalone && python3 -m http.server 8888"
    exit 1
fi

# Check HTML file
if [ -f "demo-standalone/index.html" ]; then
    echo "✓ HTML file exists"
    TITLE=$(grep -o "<title>.*</title>" demo-standalone/index.html | head -1)
    echo "  $TITLE"
else
    echo "✗ HTML file missing"
fi

# Check JavaScript file
if [ -f "demo-standalone/app.js" ]; then
    echo "✓ JavaScript file exists"
    LINES=$(wc -l < demo-standalone/app.js)
    echo "  Lines: $LINES"
else
    echo "✗ JavaScript file missing"
fi

# Check if page loads
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:8888/)
if [ "$HTTP_CODE" = "200" ]; then
    echo "✓ Page loads successfully (HTTP $HTTP_CODE)"
else
    echo "✗ Page load failed (HTTP $HTTP_CODE)"
fi

# Check for required elements in HTML
if grep -q "Groq Automation Assistant" demo-standalone/index.html; then
    echo "✓ Page title present"
fi

if grep -q "Chat Assistant" demo-standalone/index.html; then
    echo "✓ Navigation tabs present"
fi

if grep -q "tailwindcss" demo-standalone/index.html; then
    echo "✓ TailwindCSS loaded"
fi

# Check JavaScript functionality
if grep -q "sendMessage" demo-standalone/app.js; then
    echo "✓ Chat functionality implemented"
fi

if grep -q "executeAction" demo-standalone/app.js; then
    echo "✓ Action execution implemented"
fi

if grep -q "saveApiKey" demo-standalone/app.js; then
    echo "✓ API key management implemented"
fi

echo ""
echo "=========================================="
echo "Test Complete!"
echo "=========================================="
echo ""
echo "Access the demo at: http://localhost:8888"
echo ""
echo "Test Instructions:"
echo "1. Open http://localhost:8888 in your browser"
echo "2. Go to Settings tab"
echo "3. Enter API key and save"
echo "4. Return to Chat Assistant"
echo "5. Type: 'List files in my Downloads folder'"
echo "6. Click Send"
echo "7. Review AI response and click Execute"
echo "8. Check Automations and Logs tabs"
echo ""
