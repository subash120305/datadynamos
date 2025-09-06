#!/bin/bash

echo "🏛️  Smart Campus AI Energy & Facility Optimization Demo"
echo "============================================================"

# Check if Python 3 is available
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is required but not installed."
    exit 1
fi

# Check if required Python packages are installed
echo "📦 Checking Python dependencies..."
python3 -c "import pandas, numpy" 2>/dev/null
if [ $? -ne 0 ]; then
    echo "📥 Installing required Python packages..."
    pip3 install pandas numpy
fi

# Run AI processing
echo "🤖 Running AI processing engine..."
python3 "script (1).py"

if [ $? -eq 0 ]; then
    echo "✅ AI processing completed successfully!"
    echo "📊 Results saved to campus_metric_output.json"
else
    echo "❌ AI processing failed!"
    exit 1
fi

# Start web server
echo "🌐 Starting web server on http://localhost:8000"
echo "📱 Open your browser and navigate to the URL above"
echo "🔄 Press Ctrl+C to stop the server"
echo ""

python3 -m http.server 8000
