# Smart Campus AI Energy & Facility Optimization Demo

## Overview
This is a comprehensive smart campus management system that integrates AI-powered analysis with a modern web interface. The system processes campus sensor data through advanced AI algorithms and presents actionable insights through an intuitive dashboard.

## Features

### 🤖 AI Processing Engine
- **Energy Consumption Analysis**: Real-time power monitoring and efficiency scoring
- **Anomaly Detection**: AI-powered detection of system anomalies with confidence scoring
- **HVAC & Lighting Optimization**: Intelligent recommendations for energy savings
- **Room Booking Intelligence**: Auto-release system with occupancy-based decisions
- **Sustainability Compliance**: Green building scoring and carbon footprint analysis

### 📊 Dashboard Features
- **Real-time Monitoring**: Live energy consumption, costs, and efficiency metrics
- **Interactive Controls**: HVAC temperature adjustments and room booking management
- **AI Recommendations**: Prioritized action items with confidence scores
- **Anomaly Management**: Critical alerts with AI-suggested resolutions
- **Compliance Tracking**: Green building certification progress and sustainability metrics

## File Structure

```
smart-campus-demo/
├── campus_metric_input.json          # Input sensor data (updated every 15 min)
├── campus_metric_output.json         # AI processing results (updated every 15 min)
├── historical_ai_data.json          # Historical data for trend analysis
├── data_update_notification.json    # Frontend update notifications
├── scheduler.log                    # Scheduler activity logs
├── script (1).py                     # Original AI processing engine
├── data_generator.py                 # Real-time synthetic data generator
├── ai_processor_realtime.py          # Enhanced AI processor with learning
├── realtime_scheduler.py             # 15-minute scheduler
├── scheduler_api.py                  # Web API for scheduler control
├── start_realtime_system.sh          # Complete system startup script
├── index.html                        # Main dashboard interface
├── style.css                         # Modern responsive styling
├── app.js                           # Interactive JavaScript application
└── README.md                        # This documentation
```

## How It Works

### 1. Data Input
The system starts with `campus_metric_input.json` containing:
- Energy meter readings from 3 buildings
- Environmental sensor data (temperature, humidity, CO2, lighting)
- Occupancy sensor data with utilization metrics
- HVAC controller status and settings
- Room booking information
- Device status and maintenance alerts

### 2. Real-Time Data Generation
The `data_generator.py` creates realistic synthetic data every 15 minutes:
- **Energy Meters**: Time-based power consumption with daily patterns
- **Environmental Sensors**: Temperature, humidity, CO2, lighting variations
- **Occupancy Sensors**: Realistic occupancy patterns based on time of day
- **HVAC Controllers**: Dynamic temperature and efficiency adjustments
- **Device Status**: Simulated maintenance alerts and connectivity issues

### 3. AI Processing
The `ai_processor_realtime.py` processes data with enhanced learning:
- **LSTM Networks**: For energy consumption prediction with trend analysis
- **Isolation Forest**: For anomaly detection with historical context
- **Genetic Algorithm**: For optimization recommendations with learning
- **Clustering**: For pattern recognition and trend identification
- **Historical Learning**: Continuous improvement based on past data

### 4. Automated Scheduling
The `realtime_scheduler.py` orchestrates the entire process:
- **15-minute cycles**: Automatic data generation and AI processing
- **Historical tracking**: Maintains trend data for learning algorithms
- **Error handling**: Robust error recovery and logging
- **API integration**: Web API for remote control and monitoring

### 5. Output Generation
Results are saved to `campus_metric_output.json` with:
- Energy management insights and building efficiency scores
- Detected anomalies with AI recommendations
- HVAC/lighting optimization actions
- Room booking intelligence and auto-release decisions
- Sustainability metrics and green building scores
- Comprehensive AI recommendations with priority levels

### 6. Frontend Display
The web interface (`index.html`, `style.css`, `app.js`) provides:
- **Dashboard**: Overview of key metrics and alerts
- **Energy Management**: Building-specific energy data and controls
- **Room Booking**: Interactive room management with auto-release
- **Anomaly Detection**: AI-detected issues with resolution actions
- **Compliance**: Sustainability tracking and certification progress
- **AI Analysis**: Detailed breakdown of AI processing results with historical trends
- **Scheduler Control**: Real-time data generation control and monitoring

## Key AI Insights

### Energy Management
- Current campus power: 67.4 kW
- Daily consumption: 809.8 kWh
- Daily cost: ₹3,239.20
- Next peak prediction: 15:00 (38.7 kW)

### Anomaly Detection
- 3 anomalies detected (1 Critical, 1 High priority)
- AI confidence levels: 79-92%
- Specific recommendations for each anomaly
- Estimated resolution times: 2-4 hours for critical issues

### Optimization Opportunities
- 1 optimization action identified
- Estimated daily savings: ₹27.00
- Annual savings potential: ₹9,855
- Power savings: 0.5 kW

### Sustainability Metrics
- Green building score: 56/100 (Not Certified)
- Daily carbon footprint: 664.0 kg CO2
- Air quality score: 75/100
- Room utilization: 44.0%

## Running the Demo

### Quick Start (Recommended)
1. **Start the complete real-time system**:
   ```bash
   ./start_realtime_system.sh
   ```

2. **Open your browser** and navigate to:
   ```
   http://localhost:8000
   ```

3. **Start real-time data generation**:
   - Go to the "Scheduler" tab
   - Click "Start Scheduler" to begin 15-minute data generation cycles
   - Or click "Run Single Cycle" to test immediately

### Manual Setup
1. **Start the HTTP server**:
   ```bash
   python3 -m http.server 8000
   ```

2. **Start the scheduler API** (in another terminal):
   ```bash
   python3 scheduler_api.py
   ```

3. **Open your browser** and navigate to:
   ```
   http://localhost:8000
   ```

4. **Explore the dashboard**:
   - Click through different tabs to see various features
   - View real AI processing results in the "AI Analysis" tab
   - Use the "Scheduler" tab to control real-time data generation
   - Interact with HVAC controls and room booking system
   - Review anomaly detection and AI recommendations

## Technical Implementation

### AI Models Used
- **LSTM**: Long Short-Term Memory networks for time-series prediction
- **Isolation Forest**: Unsupervised anomaly detection
- **Genetic Algorithm**: Optimization problem solving
- **Clustering**: Pattern recognition and grouping

### Frontend Technologies
- **HTML5**: Semantic structure with accessibility features
- **CSS3**: Modern design system with CSS custom properties
- **JavaScript ES6+**: Async/await, classes, and modern APIs
- **Responsive Design**: Mobile-first approach with flexible layouts

### Data Flow
1. Input JSON → AI Processing → Output JSON → Frontend Display
2. Real-time updates through JavaScript intervals
3. Interactive controls that simulate system responses
4. Comprehensive error handling and fallback data

## Future Enhancements

- **Real-time Data Integration**: Connect to actual IoT sensors
- **Machine Learning Training**: Continuous model improvement
- **Mobile App**: Native iOS/Android applications
- **Advanced Analytics**: Predictive maintenance and forecasting
- **Integration APIs**: Connect with existing building management systems

## License
This is a demonstration project showcasing AI-powered smart campus management capabilities.
