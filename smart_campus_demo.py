#!/usr/bin/env python3
"""
Smart Campus AI Energy & Facility Optimization - Demo Script
============================================================

This script demonstrates how the Smart Campus AI system processes real metric data
and performs all specified tasks including energy optimization, anomaly detection,
room booking management, and sustainability compliance.

Usage:
    python smart_campus_demo.py [input_file]

Example:
    python smart_campus_demo.py campus_metric_input.json
"""

import json
import sys
import os
from datetime import datetime

def display_results(output_data):
    """Display key results in a user-friendly format"""
    print("\n" + "="*80)
    print("🎯 SMART CAMPUS AI ANALYSIS RESULTS")
    print("="*80)

    # Dashboard Summary
    ui_data = output_data['ui_display_data']['dashboard_cards']
    print(f"\n📊 CAMPUS PERFORMANCE DASHBOARD")
    print(f"   Energy Consumption: {ui_data['total_energy_consumption']}")
    print(f"   Energy Cost Today: {ui_data['energy_cost_today']}")  
    print(f"   Active Anomalies: {ui_data['active_anomalies']}")
    print(f"   Room Utilization: {ui_data['room_utilization']}")
    print(f"   Green Score: {ui_data['green_score']}")
    print(f"   Daily Savings Potential: {ui_data['daily_savings_potential']}")

    # Key AI Findings
    print(f"\n🤖 AI ANALYSIS FINDINGS")
    energy = output_data['energy_management']
    print(f"   Next Peak Hour: {energy['next_peak_prediction']['hour']}:00")
    print(f"   Peak Consumption: {energy['next_peak_prediction']['predicted_consumption_kw']} kW")

    anomalies = output_data['anomaly_detection']
    print(f"   Critical Anomalies: {anomalies['critical_count']}")
    print(f"   High Priority Issues: {anomalies['high_count']}")

    # Optimization Results
    print(f"\n⚡ OPTIMIZATION OPPORTUNITIES") 
    hvac = output_data['hvac_lighting_optimization']
    print(f"   Power Savings Available: {hvac['estimated_power_savings_kw']} kW")
    print(f"   Daily Cost Savings: ₹{hvac['estimated_daily_cost_savings']}")
    print(f"   Optimization Actions: {hvac['total_optimization_actions']}")

    # Booking Management
    print(f"\n🏢 ROOM MANAGEMENT")
    booking = output_data['room_booking_management']
    print(f"   Active Bookings: {booking['total_active_bookings']}")
    print(f"   Average Utilization: {booking['average_utilization_percent']}%")
    print(f"   Auto-Release Actions: {len(booking['auto_release_actions'])}")

    # Sustainability
    print(f"\n🌱 SUSTAINABILITY METRICS")
    sustain = output_data['sustainability_compliance']
    print(f"   Daily Carbon Footprint: {sustain['energy_metrics']['daily_carbon_footprint_kg']} kg CO2")
    print(f"   Green Building Score: {sustain['green_building_score']['overall_score']}/100")
    print(f"   Certification Level: {sustain['green_building_score']['certification_level']}")

    # Top AI Recommendations
    print(f"\n💡 TOP AI RECOMMENDATIONS")
    recommendations = output_data['ai_recommendations']['recommendations']
    for i, rec in enumerate(recommendations[:3], 1):
        print(f"   {i}. [{rec['priority']}] {rec['recommendation']}")
        print(f"      Expected Impact: {rec.get('expected_impact', rec.get('expected_savings', 'N/A'))}")

    # Alerts
    print(f"\n🚨 SYSTEM ALERTS")
    alerts = output_data['ui_display_data']['alerts']
    for alert in alerts:
        icon = "🚨" if alert['type'] == 'Critical' else "⚠️" if alert['type'] == 'Warning' else "✅"
        print(f"   {icon} {alert['message']}")

    print(f"\n" + "="*80)
    print(f"✅ Analysis completed successfully!")
    print(f"📊 Output data available in: campus_ai_output.json")
    print(f"🌐 Ready for UI integration and real-time deployment")

def main():
    """Main execution function"""
    # Check if input file is provided
    if len(sys.argv) > 1:
        input_file = sys.argv[1]
    else:
        input_file = 'campus_metric_input.json'

    # Check if input file exists
    if not os.path.exists(input_file):
        print(f"❌ Error: Input file '{input_file}' not found!")
        print(f"Please ensure the metric input file is available.")
        print(f"Expected format: campus_metric_input.json")
        return

    print(f"🏛️  SMART CAMPUS AI ENERGY & FACILITY OPTIMIZATION DEMO")
    print(f"📁 Processing input file: {input_file}")
    print(f"🕒 Started at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")

    try:
        # Import and run the AI engine (this should be the previous code)
        from smart_campus_ai_engine import SmartCampusAIEngine

        # Initialize and run AI processing
        ai_engine = SmartCampusAIEngine()
        ai_engine.load_input_data(input_file)
        output_data = ai_engine.generate_comprehensive_output()

        # Display results
        display_results(output_data)

        return output_data

    except ImportError:
        print("❌ Error: smart_campus_ai_engine module not found!")
        print("Please ensure all required files are in the same directory.")
    except Exception as e:
        print(f"❌ Error during processing: {str(e)}")
        return None

if __name__ == "__main__":
    result = main()
