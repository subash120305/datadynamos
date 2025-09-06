# Real-Time Smart Campus Scheduler
import time
import schedule
import threading
import json
import os
from datetime import datetime
import subprocess
import sys

class RealTimeCampusScheduler:
    def __init__(self):
        self.running = False
        self.data_generator = None
        self.ai_processor = None
        self.log_file = 'scheduler.log'
        self.setup_logging()
        
    def setup_logging(self):
        """Setup logging for the scheduler"""
        if not os.path.exists(self.log_file):
            with open(self.log_file, 'w') as f:
                f.write(f"Scheduler started at {datetime.now().isoformat()}\n")
    
    def log(self, message):
        """Log a message with timestamp"""
        timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        log_message = f"[{timestamp}] {message}"
        print(log_message)
        
        with open(self.log_file, 'a') as f:
            f.write(log_message + '\n')
    
    def run_data_generation(self):
        """Run the data generation script"""
        try:
            self.log("🔄 Starting data generation...")
            
            # Import and run the data generator
            from data_generator import CampusDataGenerator
            
            generator = CampusDataGenerator()
            generator.generate_new_data()
            generator.save_data()
            
            self.log("✅ Data generation completed successfully")
            return True
            
        except Exception as e:
            self.log(f"❌ Data generation failed: {str(e)}")
            return False
    
    def run_ai_processing(self):
        """Run the AI processing script"""
        try:
            self.log("🤖 Starting AI processing...")
            
            # Import and run the AI processor
            from ai_processor_realtime import run_realtime_ai_processing
            
            result = run_realtime_ai_processing()
            
            self.log("✅ AI processing completed successfully")
            return True
            
        except Exception as e:
            self.log(f"❌ AI processing failed: {str(e)}")
            return False
    
    def run_cycle(self):
        """Run a complete cycle of data generation and AI processing"""
        self.log("🚀 Starting real-time cycle...")
        
        # Step 1: Generate new data
        data_success = self.run_data_generation()
        
        if data_success:
            # Step 2: Process with AI
            ai_success = self.run_ai_processing()
            
            if ai_success:
                self.log("🎯 Complete cycle finished successfully")
                
                # Update frontend notification file
                self.update_frontend_notification()
            else:
                self.log("⚠️ Cycle completed with AI processing issues")
        else:
            self.log("⚠️ Cycle failed at data generation step")
    
    def update_frontend_notification(self):
        """Update a notification file for the frontend to know new data is available"""
        notification = {
            'last_update': datetime.now().isoformat(),
            'status': 'success',
            'message': 'New AI analysis data available'
        }
        
        with open('data_update_notification.json', 'w') as f:
            json.dump(notification, f, indent=2)
    
    def start_scheduler(self):
        """Start the scheduler"""
        self.log("🏛️ Starting Real-Time Smart Campus Scheduler")
        self.log("⏰ Scheduling data generation and AI analysis every 15 minutes")
        
        # Schedule the cycle to run every 15 minutes
        schedule.every(15).minutes.do(self.run_cycle)
        
        # Also run immediately on startup
        self.log("🚀 Running initial cycle...")
        self.run_cycle()
        
        self.running = True
        
        # Keep the scheduler running
        while self.running:
            try:
                schedule.run_pending()
                time.sleep(1)  # Check every second
            except KeyboardInterrupt:
                self.log("🛑 Scheduler stopped by user")
                self.running = False
                break
            except Exception as e:
                self.log(f"❌ Scheduler error: {str(e)}")
                time.sleep(5)  # Wait 5 seconds before retrying
    
    def stop_scheduler(self):
        """Stop the scheduler"""
        self.log("🛑 Stopping scheduler...")
        self.running = False
    
    def get_status(self):
        """Get current scheduler status"""
        return {
            'running': self.running,
            'next_run': str(schedule.next_run()) if schedule.jobs else None,
            'last_log': self.get_last_log_entry()
        }
    
    def get_last_log_entry(self):
        """Get the last log entry"""
        try:
            with open(self.log_file, 'r') as f:
                lines = f.readlines()
                return lines[-1].strip() if lines else "No logs available"
        except:
            return "Log file not accessible"

def main():
    """Main function to run the scheduler"""
    print("🏛️  REAL-TIME SMART CAMPUS SCHEDULER")
    print("🤖 Automated Data Generation & AI Analysis")
    print("=" * 50)
    
    scheduler = RealTimeCampusScheduler()
    
    try:
        scheduler.start_scheduler()
    except KeyboardInterrupt:
        print("\n🛑 Scheduler stopped by user")
        scheduler.stop_scheduler()
    except Exception as e:
        print(f"❌ Scheduler failed: {str(e)}")
        scheduler.stop_scheduler()

if __name__ == "__main__":
    main()
