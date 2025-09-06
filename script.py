# Create comprehensive input data file for Smart Campus AI demonstration
import pandas as pd
import numpy as np
import json
from datetime import datetime, timedelta
import random

# Set random seed for reproducible results
np.random.seed(42)
random.seed(42)

# Generate comprehensive campus metric data for demonstration
campus_input_data = {
    "timestamp": datetime.now().isoformat(),
    "campus_info": {
        "name": "Aptean Smart Campus",
        "total_buildings": 3,
        "total_rooms": 45,
        "total_area_sqft": 35000,
        "operating_hours": "06:00-22:00",
        "timezone": "IST"
    },
    
    # Real-time sensor readings from all IoT devices
    "sensor_readings": {
        "energy_meters": [
            {
                "device_id": "EM_B001_MAIN",
                "building_id": "B001",
                "timestamp": datetime.now().isoformat(),
                "current_power_kw": 28.5,
                "voltage": 230.2,
                "current": 123.5,
                "power_factor": 0.92,
                "total_consumption_today_kwh": 342.8,
                "peak_demand_today_kw": 45.2,
                "cost_today_inr": 1371.2
            },
            {
                "device_id": "EM_B002_MAIN", 
                "building_id": "B002",
                "timestamp": datetime.now().isoformat(),
                "current_power_kw": 22.1,
                "voltage": 229.8,
                "current": 96.2,
                "power_factor": 0.94,
                "total_consumption_today_kwh": 265.4,
                "peak_demand_today_kw": 38.7,
                "cost_today_inr": 1061.6
            },
            {
                "device_id": "EM_B003_MAIN",
                "building_id": "B003", 
                "timestamp": datetime.now().isoformat(),
                "current_power_kw": 16.8,
                "voltage": 231.1,
                "current": 72.7,
                "power_factor": 0.93,
                "total_consumption_today_kwh": 201.6,
                "peak_demand_today_kw": 29.3,
                "cost_today_inr": 806.4
            }
        ],
        
        "environmental_sensors": [
            {
                "device_id": "ENV_R001",
                "room_id": "R001",
                "building_id": "B001",
                "temperature_c": 24.2,
                "humidity_percent": 58.3,
                "co2_ppm": 680,
                "light_level_lux": 420,
                "noise_level_db": 42.1,
                "air_quality_index": 85
            },
            {
                "device_id": "ENV_R002", 
                "room_id": "R002",
                "building_id": "B001",
                "temperature_c": 23.8,
                "humidity_percent": 61.2,
                "co2_ppm": 520,
                "light_level_lux": 380,
                "noise_level_db": 38.5,
                "air_quality_index": 92
            },
            {
                "device_id": "ENV_R003",
                "room_id": "R003", 
                "building_id": "B001",
                "temperature_c": 25.1,
                "humidity_percent": 55.7,
                "co2_ppm": 750,
                "light_level_lux": 450,
                "noise_level_db": 45.3,
                "air_quality_index": 78
            }
        ],
        
        "occupancy_sensors": [
            {
                "device_id": "OCC_R001",
                "room_id": "R001", 
                "current_occupancy": 12,
                "max_capacity": 20,
                "motion_detected": True,
                "entry_count_today": 48,
                "avg_occupancy_today": 8.2,
                "utilization_percent": 41.0
            },
            {
                "device_id": "OCC_R002",
                "room_id": "R002",
                "current_occupancy": 0,
                "max_capacity": 50,
                "motion_detected": False,
                "entry_count_today": 156,
                "avg_occupancy_today": 22.1,
                "utilization_percent": 44.2
            },
            {
                "device_id": "OCC_R003",
                "room_id": "R003",
                "current_occupancy": 8,
                "max_capacity": 30,
                "motion_detected": True,
                "entry_count_today": 72,
                "avg_occupancy_today": 15.3,
                "utilization_percent": 51.0
            }
        ],
        
        "hvac_controllers": [
            {
                "device_id": "HVAC_Z001",
                "zone": "Zone_1_B001",
                "building_id": "B001",
                "current_setpoint_c": 22.0,
                "actual_temperature_c": 24.2,
                "fan_speed_percent": 75,
                "damper_position_percent": 60,
                "energy_consumption_kw": 8.5,
                "operating_mode": "cooling",
                "efficiency_rating": 0.82
            },
            {
                "device_id": "HVAC_Z002", 
                "zone": "Zone_2_B001",
                "building_id": "B001",
                "current_setpoint_c": 23.0,
                "actual_temperature_c": 23.8,
                "fan_speed_percent": 60,
                "damper_position_percent": 45,
                "energy_consumption_kw": 6.2,
                "operating_mode": "cooling",
                "efficiency_rating": 0.89
            }
        ]
    },
    
    # Historical data for pattern analysis (last 7 days hourly averages)
    "historical_patterns": {
        "energy_consumption_hourly": [
            {"hour": 0, "avg_consumption_kw": 8.2, "std_deviation": 1.5},
            {"hour": 1, "avg_consumption_kw": 7.8, "std_deviation": 1.2},
            {"hour": 6, "avg_consumption_kw": 15.5, "std_deviation": 3.2},
            {"hour": 9, "avg_consumption_kw": 35.8, "std_deviation": 8.1},
            {"hour": 12, "avg_consumption_kw": 42.3, "std_deviation": 9.5},
            {"hour": 15, "avg_consumption_kw": 38.7, "std_deviation": 7.8},
            {"hour": 18, "avg_consumption_kw": 25.2, "std_deviation": 5.1},
            {"hour": 22, "avg_consumption_kw": 12.1, "std_deviation": 2.8}
        ],
        
        "occupancy_patterns": [
            {"day_of_week": "Monday", "peak_hour": 14, "avg_peak_occupancy": 78.5},
            {"day_of_week": "Tuesday", "peak_hour": 11, "avg_peak_occupancy": 82.1},
            {"day_of_week": "Wednesday", "peak_hour": 13, "avg_peak_occupancy": 85.3},
            {"day_of_week": "Thursday", "peak_hour": 10, "avg_peak_occupancy": 79.8},
            {"day_of_week": "Friday", "peak_hour": 15, "avg_peak_occupancy": 71.2}
        ]
    },
    
    # Current room bookings and status
    "room_bookings": [
        {
            "booking_id": "BK001",
            "room_id": "R001",
            "room_name": "Conference Room A",
            "user_id": "faculty_001",
            "user_name": "Dr. Ramesh Kumar",
            "start_time": "2025-09-06T13:00:00",
            "end_time": "2025-09-06T14:30:00",
            "purpose": "PhD Defense Committee",
            "expected_attendees": 12,
            "actual_attendees": 12,
            "status": "active",
            "checked_in": True,
            "check_in_time": "2025-09-06T12:58:00",
            "auto_release_enabled": True,
            "grace_period_minutes": 15
        },
        {
            "booking_id": "BK002",
            "room_id": "R002", 
            "room_name": "Lecture Hall 1",
            "user_id": "faculty_002",
            "user_name": "Prof. Sunita Sharma",
            "start_time": "2025-09-06T13:00:00",
            "end_time": "2025-09-06T14:00:00", 
            "purpose": "Data Structures Lecture",
            "expected_attendees": 45,
            "actual_attendees": 0,
            "status": "scheduled",
            "checked_in": False,
            "check_in_time": None,
            "auto_release_enabled": True,
            "grace_period_minutes": 15,
            "minutes_past_start": 21
        },
        {
            "booking_id": "BK003",
            "room_id": "R003",
            "room_name": "Lab 101", 
            "user_id": "faculty_003",
            "user_name": "Dr. Anil Patel",
            "start_time": "2025-09-06T14:00:00",
            "end_time": "2025-09-06T16:00:00",
            "purpose": "Machine Learning Lab",
            "expected_attendees": 25,
            "actual_attendees": 8,
            "status": "scheduled", 
            "checked_in": False,
            "check_in_time": None,
            "auto_release_enabled": True,
            "grace_period_minutes": 10,
            "minutes_past_start": -39
        }
    ],
    
    # Equipment and device status
    "device_status": [
        {
            "device_id": "EM_B001_MAIN",
            "device_type": "Energy Meter",
            "status": "online",
            "last_heartbeat": datetime.now().isoformat(),
            "battery_level": None,
            "signal_strength": 95,
            "maintenance_due": False
        },
        {
            "device_id": "HVAC_Z001", 
            "device_type": "HVAC Controller",
            "status": "online",
            "last_heartbeat": datetime.now().isoformat(),
            "battery_level": None,
            "signal_strength": 88,
            "maintenance_due": True,
            "maintenance_reason": "Filter replacement due"
        },
        {
            "device_id": "ENV_R002",
            "device_type": "Environmental Sensor", 
            "status": "warning",
            "last_heartbeat": (datetime.now() - timedelta(minutes=8)).isoformat(),
            "battery_level": 15,
            "signal_strength": 72,
            "maintenance_due": True,
            "maintenance_reason": "Low battery warning"
        }
    ],
    
    # Anomalous readings and alerts
    "anomaly_indicators": [
        {
            "device_id": "EM_B001_MAIN",
            "metric": "power_consumption",
            "current_value": 28.5,
            "expected_value": 22.1,
            "deviation_percent": 28.9,
            "anomaly_score": 0.85,
            "confidence": 0.92
        },
        {
            "device_id": "ENV_R001",
            "metric": "co2_level", 
            "current_value": 680,
            "expected_value": 450,
            "deviation_percent": 51.1,
            "anomaly_score": 0.73,
            "confidence": 0.88
        },
        {
            "device_id": "HVAC_Z001",
            "metric": "efficiency_rating",
            "current_value": 0.82,
            "expected_value": 0.92,
            "deviation_percent": -10.9,
            "anomaly_score": 0.67,
            "confidence": 0.79
        }
    ],
    
    # Current weather and external factors
    "external_factors": {
        "weather": {
            "temperature_c": 32.5,
            "humidity_percent": 68,
            "solar_irradiance": 850,
            "wind_speed_kmh": 12.3,
            "weather_condition": "partly_cloudy"
        },
        "grid_status": {
            "grid_frequency": 50.02,
            "grid_voltage": 230.5,
            "power_quality": "good",
            "tariff_rate_per_kwh": 4.50,
            "peak_hours": True
        },
        "calendar_info": {
            "day_type": "weekday",
            "semester_status": "active",
            "exam_period": False,
            "holiday": False,
            "special_events": []
        }
    },
    
    # System configuration and thresholds
    "system_config": {
        "optimization_settings": {
            "energy_optimization_enabled": True,
            "auto_hvac_adjustment": True, 
            "lighting_control_enabled": True,
            "peak_demand_management": True,
            "optimization_interval_minutes": 15,
            "energy_saving_target_percent": 25
        },
        "anomaly_detection": {
            "sensitivity_level": "medium",
            "confidence_threshold": 0.75,
            "alert_thresholds": {
                "energy_spike_percent": 25,
                "temperature_deviation_c": 3.0,
                "co2_level_ppm": 800,
                "humidity_deviation_percent": 15
            }
        },
        "auto_release_settings": {
            "default_grace_period_minutes": 15,
            "check_in_methods": ["mobile_app", "nfc", "qr_code", "manual"],
            "auto_extend_based_on_occupancy": True,
            "notification_enabled": True
        }
    }
}

# Save the comprehensive input data file
with open('campus_metric_input.json', 'w') as f:
    json.dump(campus_input_data, f, indent=2, default=str)

print("✅ Created comprehensive campus metric input file")
print(f"📊 Input data includes:")
print(f"   • {len(campus_input_data['sensor_readings']['energy_meters'])} Energy meters")
print(f"   • {len(campus_input_data['sensor_readings']['environmental_sensors'])} Environmental sensors") 
print(f"   • {len(campus_input_data['sensor_readings']['occupancy_sensors'])} Occupancy sensors")
print(f"   • {len(campus_input_data['room_bookings'])} Room bookings")
print(f"   • {len(campus_input_data['anomaly_indicators'])} Anomaly indicators")
print(f"   • Historical patterns and system configuration")
print(f"\n📁 File size: {len(json.dumps(campus_input_data, indent=2, default=str))} characters")
print(f"💾 Saved as: campus_metric_input.json")