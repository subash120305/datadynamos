# Smart Campus Real-Time Data Generator
import json
import random
import numpy as np
from datetime import datetime, timedelta
import copy

class CampusDataGenerator:
    def __init__(self, base_file='campus_metric_input.json'):
        self.base_file = base_file
        self.load_base_data()
        
    def load_base_data(self):
        """Load the base campus data"""
        with open(self.base_file, 'r') as f:
            self.base_data = json.load(f)
        print(f"📥 Loaded base data from {self.base_file}")
    
    def generate_realistic_variations(self, base_value, variation_percent=0.1, min_value=None, max_value=None):
        """Generate realistic variations around a base value"""
        variation = base_value * variation_percent * (random.random() - 0.5) * 2
        new_value = base_value + variation
        
        if min_value is not None:
            new_value = max(new_value, min_value)
        if max_value is not None:
            new_value = min(new_value, max_value)
            
        return round(new_value, 2)
    
    def update_energy_meters(self):
        """Update energy meter readings with realistic variations"""
        for meter in self.base_data['sensor_readings']['energy_meters']:
            # Current power varies based on time of day and building usage
            current_hour = datetime.now().hour
            time_factor = 0.8 + 0.4 * np.sin((current_hour - 6) * np.pi / 12)  # Peak around noon
            
            # Update current power with time-based variation
            meter['current_power_kw'] = self.generate_realistic_variations(
                meter['current_power_kw'] * time_factor, 0.15, 5, 50
            )
            
            # Update voltage (more stable)
            meter['voltage'] = self.generate_realistic_variations(
                meter['voltage'], 0.02, 220, 240
            )
            
            # Update current based on power
            meter['current'] = (meter['current_power_kw'] * 1000) / (meter['voltage'] * meter['power_factor'])
            
            # Update power factor (slight variations)
            meter['power_factor'] = self.generate_realistic_variations(
                meter['power_factor'], 0.05, 0.85, 0.98
            )
            
            # Increment daily consumption (simulate 15 minutes of usage)
            hourly_consumption = meter['current_power_kw'] * 0.25  # 15 minutes = 0.25 hours
            meter['total_consumption_today_kwh'] += hourly_consumption
            
            # Update peak demand if current is higher
            if meter['current_power_kw'] > meter['peak_demand_today_kw']:
                meter['peak_demand_today_kw'] = meter['current_power_kw']
            
            # Update cost (assuming ₹4.5 per kWh)
            meter['cost_today_inr'] = meter['total_consumption_today_kwh'] * 4.5
            
            # Update timestamp
            meter['timestamp'] = datetime.now().isoformat()
    
    def update_environmental_sensors(self):
        """Update environmental sensor readings"""
        for sensor in self.base_data['sensor_readings']['environmental_sensors']:
            # Temperature varies with time of day and building activity
            current_hour = datetime.now().hour
            base_temp = 24.0
            
            # Simulate daily temperature cycle
            temp_variation = 2 * np.sin((current_hour - 6) * np.pi / 12)
            sensor['temperature_c'] = self.generate_realistic_variations(
                base_temp + temp_variation, 0.1, 20, 28
            )
            
            # Humidity varies inversely with temperature
            sensor['humidity_percent'] = self.generate_realistic_variations(
                60 - (sensor['temperature_c'] - 24) * 2, 0.15, 30, 80
            )
            
            # CO2 levels vary with occupancy
            occupancy_factor = random.uniform(0.8, 1.2)
            sensor['co2_ppm'] = self.generate_realistic_variations(
                450 * occupancy_factor, 0.2, 350, 1000
            )
            
            # Light levels vary with time of day
            if 6 <= current_hour <= 18:
                sensor['light_level_lux'] = self.generate_realistic_variations(
                    400 + 200 * np.sin((current_hour - 6) * np.pi / 12), 0.2, 200, 800
                )
            else:
                sensor['light_level_lux'] = self.generate_realistic_variations(
                    50, 0.3, 20, 100
                )
            
            # Noise levels vary with activity
            sensor['noise_level_db'] = self.generate_realistic_variations(
                40 + random.uniform(0, 20), 0.2, 30, 70
            )
            
            # Air quality index (inverse relationship with CO2)
            sensor['air_quality_index'] = max(50, 100 - (sensor['co2_ppm'] - 400) / 10)
    
    def update_occupancy_sensors(self):
        """Update occupancy sensor readings"""
        for sensor in self.base_data['sensor_readings']['occupancy_sensors']:
            current_hour = datetime.now().hour
            
            # Simulate occupancy patterns based on time of day
            if 8 <= current_hour <= 17:  # Business hours
                base_occupancy = sensor['max_capacity'] * random.uniform(0.3, 0.8)
            elif 18 <= current_hour <= 22:  # Evening hours
                base_occupancy = sensor['max_capacity'] * random.uniform(0.1, 0.4)
            else:  # Night/early morning
                base_occupancy = random.uniform(0, 3)
            
            sensor['current_occupancy'] = int(base_occupancy)
            sensor['motion_detected'] = sensor['current_occupancy'] > 0
            
            # Update daily statistics
            sensor['entry_count_today'] += random.randint(0, 5)
            sensor['avg_occupancy_today'] = self.generate_realistic_variations(
                sensor['avg_occupancy_today'], 0.1, 0, sensor['max_capacity']
            )
            sensor['utilization_percent'] = (sensor['current_occupancy'] / sensor['max_capacity']) * 100
    
    def update_hvac_controllers(self):
        """Update HVAC controller readings"""
        for hvac in self.base_data['sensor_readings']['hvac_controllers']:
            # Find corresponding environmental data
            env_sensor = next((e for e in self.base_data['sensor_readings']['environmental_sensors'] 
                             if hvac['building_id'] in e['device_id']), None)
            
            if env_sensor:
                # Update actual temperature based on environmental sensor
                hvac['actual_temperature_c'] = env_sensor['temperature_c']
                
                # Adjust setpoint based on occupancy and time
                current_hour = datetime.now().hour
                if 8 <= current_hour <= 17:  # Business hours
                    hvac['current_setpoint_c'] = self.generate_realistic_variations(
                        22.0, 0.05, 20, 24
                    )
                else:  # Off hours - energy saving mode
                    hvac['current_setpoint_c'] = self.generate_realistic_variations(
                        24.0, 0.05, 22, 26
                    )
                
                # Adjust fan speed based on temperature difference
                temp_diff = abs(hvac['actual_temperature_c'] - hvac['current_setpoint_c'])
                if temp_diff > 2:
                    hvac['fan_speed_percent'] = min(100, hvac['fan_speed_percent'] + 10)
                elif temp_diff < 0.5:
                    hvac['fan_speed_percent'] = max(20, hvac['fan_speed_percent'] - 5)
                
                # Update damper position
                hvac['damper_position_percent'] = self.generate_realistic_variations(
                    hvac['damper_position_percent'], 0.1, 20, 80
                )
                
                # Update energy consumption based on fan speed and temperature difference
                hvac['energy_consumption_kw'] = (hvac['fan_speed_percent'] / 100) * 10 + temp_diff * 0.5
                
                # Update operating mode
                if hvac['actual_temperature_c'] > hvac['current_setpoint_c']:
                    hvac['operating_mode'] = 'cooling'
                elif hvac['actual_temperature_c'] < hvac['current_setpoint_c'] - 1:
                    hvac['operating_mode'] = 'heating'
                else:
                    hvac['operating_mode'] = 'idle'
                
                # Update efficiency rating
                hvac['efficiency_rating'] = self.generate_realistic_variations(
                    hvac['efficiency_rating'], 0.05, 0.7, 0.95
                )
    
    def update_room_bookings(self):
        """Update room booking status and times"""
        current_time = datetime.now()
        
        for booking in self.base_data['room_bookings']:
            start_time = datetime.fromisoformat(booking['start_time'].replace('Z', ''))
            end_time = datetime.fromisoformat(booking['end_time'].replace('Z', ''))
            
            # Update minutes past start
            if current_time > start_time:
                minutes_past = (current_time - start_time).total_seconds() / 60
                booking['minutes_past_start'] = round(minutes_past, 1)
                
                # Auto-check-in logic
                if not booking['checked_in'] and minutes_past > 5:
                    # 80% chance of auto-check-in if occupancy detected
                    if random.random() < 0.8:
                        booking['checked_in'] = True
                        booking['check_in_time'] = current_time.isoformat()
            
            # Update minutes to end
            if current_time < end_time:
                minutes_to_end = (end_time - current_time).total_seconds() / 60
                booking['minutes_to_end'] = round(minutes_to_end, 1)
            
            # Update actual attendees based on occupancy
            occ_sensor = next((o for o in self.base_data['sensor_readings']['occupancy_sensors'] 
                             if o['device_id'].endswith(booking['room_id'])), None)
            if occ_sensor:
                booking['actual_attendees'] = min(occ_sensor['current_occupancy'], booking['expected_attendees'])
    
    def update_device_status(self):
        """Update device status and maintenance alerts"""
        for device in self.base_data['device_status']:
            # Update last heartbeat
            device['last_heartbeat'] = datetime.now().isoformat()
            
            # Simulate occasional device issues
            if random.random() < 0.05:  # 5% chance of issue
                if device['status'] == 'online':
                    device['status'] = random.choice(['warning', 'offline'])
                    device['maintenance_due'] = True
                    device['maintenance_reason'] = random.choice([
                        'Low battery warning',
                        'Signal strength low',
                        'Filter replacement due',
                        'Calibration required'
                    ])
            else:
                # Most devices stay online
                if device['status'] != 'online':
                    device['status'] = 'online'
                    device['maintenance_due'] = False
                    device['maintenance_reason'] = None
            
            # Update signal strength
            device['signal_strength'] = self.generate_realistic_variations(
                device['signal_strength'], 0.1, 50, 100
            )
            
            # Update battery level for battery-powered devices
            if device['battery_level'] is not None:
                device['battery_level'] = max(0, device['battery_level'] - random.uniform(0, 2))
    
    def update_anomaly_indicators(self):
        """Update anomaly indicators based on current sensor readings"""
        anomalies = []
        
        # Check energy consumption anomalies
        for meter in self.base_data['sensor_readings']['energy_meters']:
            expected_power = 25.0  # Base expected power
            current_power = meter['current_power_kw']
            deviation = abs(current_power - expected_power) / expected_power * 100
            
            if deviation > 20:  # Significant deviation
                anomalies.append({
                    'device_id': meter['device_id'],
                    'metric': 'power_consumption',
                    'current_value': current_power,
                    'expected_value': expected_power,
                    'deviation_percent': round(deviation, 1),
                    'anomaly_score': min(1.0, deviation / 50),
                    'confidence': random.uniform(0.7, 0.95)
                })
        
        # Check CO2 level anomalies
        for sensor in self.base_data['sensor_readings']['environmental_sensors']:
            if sensor['co2_ppm'] > 600:  # High CO2
                anomalies.append({
                    'device_id': sensor['device_id'],
                    'metric': 'co2_level',
                    'current_value': sensor['co2_ppm'],
                    'expected_value': 450,
                    'deviation_percent': round((sensor['co2_ppm'] - 450) / 450 * 100, 1),
                    'anomaly_score': min(1.0, (sensor['co2_ppm'] - 450) / 300),
                    'confidence': random.uniform(0.8, 0.95)
                })
        
        # Check HVAC efficiency anomalies
        for hvac in self.base_data['sensor_readings']['hvac_controllers']:
            if hvac['efficiency_rating'] < 0.8:  # Low efficiency
                anomalies.append({
                    'device_id': hvac['device_id'],
                    'metric': 'efficiency_rating',
                    'current_value': hvac['efficiency_rating'],
                    'expected_value': 0.9,
                    'deviation_percent': round((hvac['efficiency_rating'] - 0.9) / 0.9 * 100, 1),
                    'anomaly_score': min(1.0, (0.9 - hvac['efficiency_rating']) / 0.3),
                    'confidence': random.uniform(0.75, 0.9)
                })
        
        self.base_data['anomaly_indicators'] = anomalies
    
    def update_external_factors(self):
        """Update external factors like weather and grid status"""
        current_hour = datetime.now().hour
        
        # Update weather
        weather = self.base_data['external_factors']['weather']
        weather['temperature_c'] = self.generate_realistic_variations(
            30 + 5 * np.sin((current_hour - 6) * np.pi / 12), 0.1, 25, 35
        )
        weather['humidity_percent'] = self.generate_realistic_variations(
            65, 0.2, 40, 90
        )
        weather['solar_irradiance'] = self.generate_realistic_variations(
            800 if 6 <= current_hour <= 18 else 0, 0.3, 0, 1000
        )
        weather['wind_speed_kmh'] = self.generate_realistic_variations(
            10, 0.5, 0, 25
        )
        
        # Update grid status
        grid = self.base_data['external_factors']['grid_status']
        grid['grid_frequency'] = self.generate_realistic_variations(
            50.0, 0.01, 49.8, 50.2
        )
        grid['grid_voltage'] = self.generate_realistic_variations(
            230.0, 0.02, 225, 235
        )
        grid['peak_hours'] = 8 <= current_hour <= 20
        grid['tariff_rate_per_kwh'] = 4.5 if grid['peak_hours'] else 3.5
    
    def update_timestamp(self):
        """Update the main timestamp"""
        self.base_data['timestamp'] = datetime.now().isoformat()
    
    def generate_new_data(self):
        """Generate new synthetic data for all sensors"""
        print(f"🔄 Generating new synthetic data at {datetime.now().strftime('%H:%M:%S')}")
        
        self.update_energy_meters()
        self.update_environmental_sensors()
        self.update_occupancy_sensors()
        self.update_hvac_controllers()
        self.update_room_bookings()
        self.update_device_status()
        self.update_anomaly_indicators()
        self.update_external_factors()
        self.update_timestamp()
        
        print("✅ New synthetic data generated successfully")
    
    def save_data(self, filename=None):
        """Save the updated data to file"""
        if filename is None:
            filename = self.base_file
        
        with open(filename, 'w') as f:
            json.dump(self.base_data, f, indent=2, default=str)
        
        print(f"💾 Data saved to {filename}")
        return filename

def main():
    """Main function to generate and save new data"""
    generator = CampusDataGenerator()
    generator.generate_new_data()
    generator.save_data()
    
    print("🎯 Data generation completed!")

if __name__ == "__main__":
    main()
