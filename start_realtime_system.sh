#!/bin/bash

echo "🏛️  REAL-TIME SMART CAMPUS AI SYSTEM"
echo "🤖 Automated Data Generation & AI Analysis"
echo "============================================================"

# Check if Python 3 is available
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is required but not installed."
    exit 1
fi

# Check if required Python packages are installed
echo "📦 Checking Python dependencies..."
python3 -c "import pandas, numpy, schedule, flask" 2>/dev/null
if [ $? -ne 0 ]; then
    echo "📥 Installing required Python packages..."
    pip3 install pandas numpy schedule flask
fi

# Create initial data if it doesn't exist
if [ ! -f "campus_metric_output.json" ]; then
    echo "🚀 Running initial AI processing..."
    python3 "script (1).py"
fi

echo "🌐 Starting services..."
echo ""

# Function to cleanup background processes
cleanup() {
    echo ""
    echo "🛑 Shutting down services..."
    jobs -p | xargs -r kill
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

# Start the scheduler API server in background
echo "📡 Starting Scheduler API Server on http://localhost:5000"
python3 scheduler_api.py &
API_PID=$!

# Wait a moment for API to start
sleep 3

# Start the main web server in background
echo "🌐 Starting Web Server on http://localhost:8000"
python3 -m http.server 8000 &
WEB_PID=$!

# Wait a moment for web server to start
sleep 2

echo ""
echo "✅ All services started successfully!"
echo ""
echo "🔗 Access Points:"
echo "   📊 Main Dashboard: http://localhost:8000"
echo "   📡 Scheduler API: http://localhost:5000"
echo ""
echo "🎮 Controls:"
echo "   • Use the 'Scheduler' tab in the dashboard to control real-time data generation"
echo "   • Click 'Start Scheduler' to begin 15-minute data generation cycles"
echo "   • Click 'Run Single Cycle' to test the system immediately"
echo ""
echo "📋 Features:"
echo "   • Real-time synthetic data generation every 15 minutes"
echo "   • AI analysis with historical learning and trend analysis"
echo "   • Automatic dashboard updates with new data"
echo "   • Scheduler control and monitoring"
echo ""
echo "🛑 Press Ctrl+C to stop all services"
echo ""

# Keep the script running and show status
while true; do
    sleep 10
    # Check if processes are still running
    if ! kill -0 $API_PID 2>/dev/null; then
        echo "❌ API server stopped unexpectedly"
        break
    fi
    if ! kill -0 $WEB_PID 2>/dev/null; then
        echo "❌ Web server stopped unexpectedly"
        break
    fi
done

cleanup
