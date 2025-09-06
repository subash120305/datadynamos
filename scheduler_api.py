# Simple Web API for Real-Time Scheduler Control
from flask import Flask, jsonify, request
import json
import os
from datetime import datetime
import threading
import time

app = Flask(__name__)

# Global scheduler instance
scheduler_instance = None
scheduler_thread = None

@app.route('/api/status', methods=['GET'])
def get_status():
    """Get current scheduler status"""
    try:
        if scheduler_instance:
            status = scheduler_instance.get_status()
        else:
            status = {
                'running': False,
                'next_run': None,
                'last_log': 'Scheduler not started'
            }
        
        # Also check if data update notification exists
        notification_file = 'data_update_notification.json'
        if os.path.exists(notification_file):
            with open(notification_file, 'r') as f:
                notification = json.load(f)
            status['last_data_update'] = notification.get('last_update')
            status['data_status'] = notification.get('status')
        else:
            status['last_data_update'] = None
            status['data_status'] = 'unknown'
        
        return jsonify(status)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/start', methods=['POST'])
def start_scheduler():
    """Start the scheduler"""
    global scheduler_instance, scheduler_thread
    
    try:
        if scheduler_instance and scheduler_instance.running:
            return jsonify({'message': 'Scheduler is already running'}), 400
        
        from realtime_scheduler import RealTimeCampusScheduler
        scheduler_instance = RealTimeCampusScheduler()
        
        # Start scheduler in a separate thread
        scheduler_thread = threading.Thread(target=scheduler_instance.start_scheduler, daemon=True)
        scheduler_thread.start()
        
        return jsonify({'message': 'Scheduler started successfully'})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/stop', methods=['POST'])
def stop_scheduler():
    """Stop the scheduler"""
    global scheduler_instance
    
    try:
        if scheduler_instance:
            scheduler_instance.stop_scheduler()
            return jsonify({'message': 'Scheduler stopped successfully'})
        else:
            return jsonify({'message': 'Scheduler was not running'}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/run-cycle', methods=['POST'])
def run_single_cycle():
    """Run a single cycle of data generation and AI processing"""
    try:
        from realtime_scheduler import RealTimeCampusScheduler
        temp_scheduler = RealTimeCampusScheduler()
        temp_scheduler.run_cycle()
        
        return jsonify({'message': 'Single cycle completed successfully'})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/data-update', methods=['GET'])
def check_data_update():
    """Check if new data is available"""
    try:
        notification_file = 'data_update_notification.json'
        if os.path.exists(notification_file):
            with open(notification_file, 'r') as f:
                notification = json.load(f)
            return jsonify(notification)
        else:
            return jsonify({'status': 'no_data', 'message': 'No data updates available'})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/logs', methods=['GET'])
def get_logs():
    """Get recent scheduler logs"""
    try:
        log_file = 'scheduler.log'
        if os.path.exists(log_file):
            with open(log_file, 'r') as f:
                lines = f.readlines()
            # Return last 50 lines
            recent_logs = lines[-50:] if len(lines) > 50 else lines
            return jsonify({'logs': [line.strip() for line in recent_logs]})
        else:
            return jsonify({'logs': []})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    print("🌐 Starting Scheduler API Server")
    print("📡 API endpoints available at http://localhost:5000")
    print("🔗 Use /api/status to check scheduler status")
    print("🚀 Use /api/start to start the scheduler")
    print("🛑 Use /api/stop to stop the scheduler")
    
    app.run(host='0.0.0.0', port=5000, debug=True)
