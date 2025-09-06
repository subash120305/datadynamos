// Smart Campus AI Energy & Facility Optimization Demo Application

class SmartCampusApp {
    constructor() {
        this.currentTab = 'dashboard';
        this.aiData = null;
        this.buildings = [
            {"id": "B001", "name": "Engineering Block", "area": 15000, "floors": 5},
            {"id": "B002", "name": "Academic Block", "area": 12000, "floors": 4}, 
            {"id": "B003", "name": "Admin Block", "area": 8000, "floors": 3}
        ];
        
        this.rooms = [
            {"id": "R001", "name": "Conference Room A", "building": "B001", "capacity": 20, "status": "available"},
            {"id": "R002", "name": "Lecture Hall 1", "building": "B001", "capacity": 50, "status": "occupied"},
            {"id": "R003", "name": "Lab 101", "building": "B001", "capacity": 30, "status": "booked"},
            {"id": "R004", "name": "Meeting Room B", "building": "B002", "capacity": 10, "status": "available"},
            {"id": "R005", "name": "Seminar Hall", "building": "B002", "capacity": 100, "status": "booked"},
            {"id": "R006", "name": "Admin Office", "building": "B003", "capacity": 15, "status": "occupied"}
        ];
        
        // Default data - will be replaced by AI data
        this.energyData = [
            {"building": "B001", "current_consumption": 25.4, "peak_today": 42.1, "savings_today": 8.2},
            {"building": "B002", "current_consumption": 19.8, "peak_today": 35.6, "savings_today": 6.1},
            {"building": "B003", "current_consumption": 14.2, "peak_today": 28.3, "savings_today": 4.7}
        ];
        
        this.anomalies = [
            {"id": 1, "type": "Energy Spike", "building": "B001", "severity": "High", "confidence": 0.94, "time": "08:45", "resolved": false},
            {"id": 2, "type": "HVAC Malfunction", "building": "B002", "severity": "Medium", "confidence": 0.87, "time": "09:20", "resolved": true},
            {"id": 3, "type": "Sensor Drift", "building": "B003", "severity": "Low", "confidence": 0.76, "time": "10:15", "resolved": false}
        ];
        
        this.bookings = [
            {"room": "R001", "user": "Dr. Smith", "time": "09:00-10:00", "purpose": "Team Meeting", "attendees": 8, "status": "active", "autoReleaseMinutes": 15},
            {"room": "R003", "user": "Prof. Johnson", "time": "10:00-12:00", "purpose": "Lab Session", "attendees": 25, "status": "auto-released", "autoReleaseMinutes": 0},
            {"room": "R005", "user": "Admin Team", "time": "14:00-15:30", "purpose": "Budget Review", "attendees": 12, "status": "scheduled", "autoReleaseMinutes": 0}
        ];
        
        this.sustainability = {
            "green_score": 86,
            "energy_saved_today": 145.2,
            "cost_saved_today": 72.6,
            "carbon_reduced_kg": 68.4,
            "leed_progress": 78,
            "igbc_rating": "Gold"
        };
    }
    
    async init() {
        console.log('Initializing Smart Campus App...');
        this.setupEventListeners();
        this.updateCurrentTime();
        
        // Load AI processing data
        await this.loadAIData();
        
        this.renderDashboard();
        this.renderEnergyManagement();
        this.renderRoomBooking();
        this.renderAnomalyDetection();
        this.startRealTimeUpdates();
        
        // Set initial time
        setInterval(() => this.updateCurrentTime(), 1000);
        
        // Start auto-release timers
        this.startAutoReleaseTimers();
        
        console.log('Smart Campus App initialized successfully');
    }
    
    async loadAIData() {
        try {
            console.log('Loading AI processing data...');
            const response = await fetch('campus_metric_output.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            this.aiData = await response.json();
            console.log('AI data loaded successfully:', this.aiData);
            
            // Update data with AI results
            this.updateDataFromAI();
            
            // Check for data updates
            this.checkForDataUpdates();
        } catch (error) {
            console.error('Error loading AI data:', error);
            console.log('Using default data instead');
        }
    }
    
    async checkForDataUpdates() {
        try {
            const response = await fetch('http://localhost:5000/api/data-update');
            if (response.ok) {
                const updateInfo = await response.json();
                if (updateInfo.status === 'success') {
                    console.log('New data available, refreshing...');
                    await this.loadAIData();
                    this.showDataUpdateNotification();
                }
            }
        } catch (error) {
            console.log('Data update check failed (API not available)');
        }
    }
    
    showDataUpdateNotification() {
        // Create a temporary notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--color-success);
            color: var(--color-btn-primary-text);
            padding: 12px 20px;
            border-radius: var(--radius-base);
            box-shadow: var(--shadow-lg);
            z-index: 1000;
            font-weight: var(--font-weight-medium);
        `;
        notification.innerHTML = '🔄 New AI analysis data loaded!';
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
    }
    
    updateDataFromAI() {
        if (!this.aiData) return;
        
        // Update energy data
        if (this.aiData.energy_management) {
            this.energyData = this.aiData.energy_management.building_efficiency.map(building => ({
                building: building.building_id,
                current_consumption: building.current_power_kw,
                peak_today: building.current_power_kw * 1.5, // Estimate peak
                savings_today: building.current_power_kw * 0.1, // Estimate savings
                efficiency_score: building.efficiency_score,
                optimization_potential: building.optimization_potential
            }));
        }
        
        // Update anomalies
        if (this.aiData.anomaly_detection) {
            this.anomalies = this.aiData.anomaly_detection.anomalies.map((anomaly, index) => ({
                id: index + 1,
                type: anomaly.metric.replace('_', ' ').toUpperCase(),
                building: anomaly.device_id.split('_')[1] || 'Unknown',
                severity: anomaly.severity,
                confidence: anomaly.confidence_score,
                time: new Date().toTimeString().slice(0, 5),
                resolved: false,
                ai_recommendation: anomaly.ai_recommendation,
                suggested_action: anomaly.suggested_action
            }));
        }
        
        // Update bookings
        if (this.aiData.room_booking_management) {
            this.bookings = this.aiData.room_booking_management.processed_bookings.map(booking => ({
                room: booking.room_id,
                user: booking.user_name,
                time: `${new Date().toTimeString().slice(0, 5)}-${new Date(Date.now() + 60*60*1000).toTimeString().slice(0, 5)}`,
                purpose: booking.room_name,
                attendees: booking.expected_attendees,
                status: booking.status,
                autoReleaseMinutes: booking.minutes_past_start > 0 ? 0 : 15,
                utilization_efficiency: booking.utilization_efficiency
            }));
        }
        
        // Update sustainability
        if (this.aiData.sustainability_compliance) {
            this.sustainability = {
                green_score: this.aiData.sustainability_compliance.green_building_score.overall_score,
                energy_saved_today: this.aiData.sustainability_compliance.optimization_impact.potential_daily_energy_savings_kwh,
                cost_saved_today: this.aiData.sustainability_compliance.optimization_impact.potential_daily_cost_savings_inr,
                carbon_reduced_kg: this.aiData.sustainability_compliance.optimization_impact.potential_daily_carbon_reduction_kg,
                leed_progress: this.aiData.sustainability_compliance.green_building_score.overall_score,
                igbc_rating: this.aiData.sustainability_compliance.green_building_score.certification_level
            };
        }
    }
    
    setupEventListeners() {
        console.log('Setting up event listeners...');
        
        // Tab navigation - using event delegation for more robust handling
        const navTabs = document.querySelector('.nav-tabs');
        if (navTabs) {
            navTabs.addEventListener('click', (e) => {
                const tabBtn = e.target.closest('.tab-btn');
                if (tabBtn) {
                    e.preventDefault();
                    e.stopPropagation();
                    const tabId = tabBtn.getAttribute('data-tab');
                    console.log(`Tab clicked: ${tabId}`);
                    if (tabId) {
                        this.switchTab(tabId);
                    }
                }
            });
        }
        
        // Also set up individual tab listeners as backup
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const tabId = btn.getAttribute('data-tab');
                console.log(`Direct tab click: ${tabId}`);
                if (tabId) {
                    this.switchTab(tabId);
                }
            });
        });
        
        // HVAC controls
        document.addEventListener('input', (e) => {
            if (e.target.classList.contains('temp-slider')) {
                const building = e.target.getAttribute('data-building');
                const temp = e.target.value;
                const display = e.target.nextElementSibling;
                if (display) {
                    display.textContent = `${temp}°C`;
                }
                this.updateHVAC(building, temp);
            }
        });
        
        // Room booking modal using event delegation
        document.addEventListener('click', (e) => {
            if (e.target.matches('#add-booking-btn') || e.target.closest('#add-booking-btn')) {
                e.preventDefault();
                this.openBookingModal();
            }
            
            if (e.target.matches('#cancel-booking')) {
                e.preventDefault();
                this.closeBookingModal();
            }
            
            if (e.target.matches('.modal-close')) {
                e.preventDefault();
                this.closeBookingModal();
            }
            
            if (e.target.matches('#confirm-booking')) {
                e.preventDefault();
                this.confirmBooking();
            }
            
            if (e.target.matches('#booking-modal')) {
                this.closeBookingModal();
            }
        });
        
        console.log('Event listeners set up successfully');
    }
    
    switchTab(tabId) {
        console.log(`Switching to tab: ${tabId}`);
        
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        const activeBtn = document.querySelector(`[data-tab="${tabId}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
            console.log(`Added active class to button for ${tabId}`);
        } else {
            console.error(`Button not found for tab: ${tabId}`);
        }
        
        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
            content.style.display = 'none';
        });
        
        const activeContent = document.getElementById(tabId);
        if (activeContent) {
            activeContent.classList.add('active');
            activeContent.style.display = 'block';
            console.log(`Showed content for ${tabId}`);
        } else {
            console.error(`Tab content not found: ${tabId}`);
        }
        
        this.currentTab = tabId;
        
        // Re-render content for the active tab to ensure it's up to date
        switch(tabId) {
            case 'dashboard':
                this.renderDashboard();
                break;
            case 'energy':
                this.renderEnergyManagement();
                break;
            case 'booking':
                this.renderRoomBooking();
                break;
            case 'anomaly':
                this.renderAnomalyDetection();
                break;
            case 'ai-analysis':
                this.renderAIAnalysis();
                break;
            case 'scheduler':
                this.renderSchedulerControls();
                break;
        }
        
        console.log(`Successfully switched to tab: ${tabId}`);
    }
    
    updateCurrentTime() {
        const now = new Date();
        const timeString = now.toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        
        const timeElement = document.getElementById('current-time');
        if (timeElement) {
            timeElement.textContent = timeString;
        }
    }
    
    renderDashboard() {
        // Update stats
        const energySavedEl = document.getElementById('energy-saved');
        const costSavedEl = document.getElementById('cost-saved');
        const carbonReducedEl = document.getElementById('carbon-reduced');
        const greenScoreEl = document.getElementById('green-score');
        
        if (energySavedEl) energySavedEl.textContent = `${this.sustainability.energy_saved_today.toFixed(1)} kWh`;
        if (costSavedEl) costSavedEl.textContent = `₹${this.sustainability.cost_saved_today.toFixed(1)}`;
        if (carbonReducedEl) carbonReducedEl.textContent = `${this.sustainability.carbon_reduced_kg.toFixed(1)} kg`;
        if (greenScoreEl) greenScoreEl.textContent = this.sustainability.green_score;
        
        // Update active alerts count
        const activeAlerts = this.anomalies.filter(a => !a.resolved).length;
        const activeAlertsEl = document.getElementById('active-alerts');
        if (activeAlertsEl) activeAlertsEl.textContent = activeAlerts;
        
        // Render live alerts
        this.renderLiveAlerts();
    }
    
    renderLiveAlerts() {
        const alertsContainer = document.getElementById('live-alerts');
        if (!alertsContainer) return;
        
        const activeAnomalies = this.anomalies.filter(a => !a.resolved);
        
        if (activeAnomalies.length === 0) {
            alertsContainer.innerHTML = '<p style="text-align: center; color: var(--color-text-secondary); padding: var(--space-16);">No active alerts - All systems operating normally</p>';
            return;
        }
        
        alertsContainer.innerHTML = activeAnomalies.map(anomaly => `
            <div class="alert-item">
                <div class="alert-icon">
                    <i class="fas fa-exclamation-triangle"></i>
                </div>
                <div class="alert-content">
                    <h5>${anomaly.type} - ${anomaly.building}</h5>
                    <p>Severity: ${anomaly.severity} | Confidence: ${(anomaly.confidence * 100).toFixed(0)}%</p>
                </div>
                <div class="alert-time">${anomaly.time}</div>
            </div>
        `).join('');
    }
    
    renderEnergyManagement() {
        const statusContainer = document.getElementById('building-energy-status');
        if (!statusContainer) return;
        
        statusContainer.innerHTML = this.energyData.map(data => {
            const building = this.buildings.find(b => b.id === data.building);
            return `
                <div class="building-energy-item">
                    <div class="building-info">
                        <h4>${building.name} (${building.id})</h4>
                        <p>${building.area.toLocaleString()} sq ft • ${building.floors} floors</p>
                    </div>
                    <div class="energy-value">
                        <div class="current">${data.current_consumption.toFixed(1)} kW</div>
                        <div class="peak">Peak today: ${data.peak_today.toFixed(1)} kW</div>
                        <div class="savings" style="color: var(--color-success); font-size: var(--font-size-sm);">
                            Saved: ${data.savings_today.toFixed(1)} kWh
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        
        this.renderAIRecommendations();
    }
    
    renderAIRecommendations() {
        const recommendationsContainer = document.getElementById('ai-recommendations');
        if (!recommendationsContainer) return;
        
        let recommendations = [];
        
        // Use AI data if available
        if (this.aiData && this.aiData.ai_recommendations) {
            recommendations = this.aiData.ai_recommendations.recommendations.map(rec => ({
                title: rec.recommendation,
                description: rec.expected_impact,
                savings: `Confidence: ${(rec.confidence * 100).toFixed(0)}%`,
                icon: this.getRecommendationIcon(rec.category),
                priority: rec.priority,
                implementation_time: rec.implementation_time
            }));
        } else {
            // Fallback to default recommendations
            recommendations = [
                {
                    title: "Optimize HVAC Schedule",
                    description: "Reduce AC temperature by 2°C in Building B001 between 2-4 PM when occupancy is lowest.",
                    savings: "Save ₹1,200/month",
                    icon: "fas fa-snowflake",
                    priority: "High"
                },
                {
                    title: "Smart Lighting Control",
                    description: "Implement motion sensors in conference rooms to reduce lighting energy by 30%.",
                    savings: "Save ₹800/month",
                    icon: "fas fa-lightbulb",
                    priority: "Medium"
                },
                {
                    title: "Peak Load Management",
                    description: "Schedule equipment maintenance during off-peak hours to reduce demand charges.",
                    savings: "Save ₹2,100/month",
                    icon: "fas fa-chart-line",
                    priority: "High"
                }
            ];
        }
        
        recommendationsContainer.innerHTML = recommendations.map(rec => `
            <div class="recommendation-item">
                <div class="recommendation-icon">
                    <i class="${rec.icon}"></i>
                </div>
                <div class="recommendation-content">
                    <h4>${rec.title}</h4>
                    <p>${rec.description}</p>
                    <div style="display: flex; gap: 8px; align-items: center; margin-top: 8px;">
                        <span class="savings-estimate">${rec.savings}</span>
                        ${rec.priority ? `<span class="status status--${rec.priority.toLowerCase() === 'critical' ? 'error' : rec.priority.toLowerCase() === 'high' ? 'warning' : 'info'}">${rec.priority}</span>` : ''}
                    </div>
                    ${rec.implementation_time ? `<small style="color: var(--color-text-secondary);">Implementation: ${rec.implementation_time}</small>` : ''}
                </div>
            </div>
        `).join('');
    }
    
    getRecommendationIcon(category) {
        const iconMap = {
            'Critical Maintenance': 'fas fa-exclamation-triangle',
            'Energy Optimization': 'fas fa-bolt',
            'Space Optimization': 'fas fa-building',
            'Sustainability': 'fas fa-leaf',
            'HVAC': 'fas fa-snowflake',
            'Lighting': 'fas fa-lightbulb'
        };
        return iconMap[category] || 'fas fa-cog';
    }
    
    renderRoomBooking() {
        const roomGrid = document.getElementById('room-grid');
        if (!roomGrid) return;
        
        roomGrid.innerHTML = this.rooms.map(room => {
            const building = this.buildings.find(b => b.id === room.building);
            const booking = this.bookings.find(b => b.room === room.id);
            
            let autoReleaseTimer = '';
            if (booking && booking.status === 'active' && booking.autoReleaseMinutes > 0) {
                autoReleaseTimer = `
                    <div class="auto-release-timer">
                        <div class="timer-display" data-room="${room.id}" data-minutes="${booking.autoReleaseMinutes}">
                            Auto-release in: ${booking.autoReleaseMinutes}:00
                        </div>
                        <button class="btn btn--sm btn--primary checkin-btn" onclick="window.app.checkInRoom('${room.id}')">
                            <i class="fas fa-check"></i> Check In
                        </button>
                    </div>
                `;
            }
            
            return `
                <div class="room-card">
                    <div class="room-status">
                        <div>
                            <h4>${room.name}</h4>
                            <p>${building.name} • Capacity: ${room.capacity}</p>
                        </div>
                        <span class="room-status-badge ${room.status}">${room.status.toUpperCase()}</span>
                    </div>
                    ${booking ? `
                        <div class="room-booking-info">
                            <p><strong>Booked by:</strong> ${booking.user}</p>
                            <p><strong>Time:</strong> ${booking.time}</p>
                            <p><strong>Purpose:</strong> ${booking.purpose}</p>
                        </div>
                    ` : ''}
                    ${autoReleaseTimer}
                </div>
            `;
        }).join('');
        
        this.renderCurrentBookings();
    }
    
    renderCurrentBookings() {
        const bookingsContainer = document.getElementById('current-bookings');
        if (!bookingsContainer) return;
        
        const tableHTML = `
            <table class="booking-table">
                <thead>
                    <tr>
                        <th>Room</th>
                        <th>User</th>
                        <th>Time</th>
                        <th>Purpose</th>
                        <th>Attendees</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${this.bookings.map(booking => {
                        const room = this.rooms.find(r => r.id === booking.room);
                        return `
                            <tr>
                                <td>${room ? room.name : 'Unknown Room'}</td>
                                <td>${booking.user}</td>
                                <td>${booking.time}</td>
                                <td>${booking.purpose}</td>
                                <td>${booking.attendees}</td>
                                <td><span class="status status--${booking.status === 'active' ? 'success' : booking.status === 'auto-released' ? 'error' : 'info'}">${booking.status}</span></td>
                                <td>
                                    ${booking.status === 'active' ? 
                                        `<button class="btn btn--sm btn--outline" onclick="window.app.endBooking('${booking.room}')">End</button>` : 
                                        `<button class="btn btn--sm btn--secondary" disabled>-</button>`
                                    }
                                </td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        `;
        
        bookingsContainer.innerHTML = tableHTML;
    }
    
    renderAnomalyDetection() {
        const anomalyList = document.getElementById('anomaly-list');
        if (!anomalyList) return;
        
        anomalyList.innerHTML = this.anomalies.map(anomaly => `
            <div class="anomaly-item">
                <div class="anomaly-severity ${anomaly.severity.toLowerCase()}"></div>
                <div class="anomaly-info">
                    <h4>${anomaly.type}</h4>
                    <div class="anomaly-details">
                        <span class="anomaly-building">Building: ${anomaly.building}</span>
                        <span class="anomaly-time">Time: ${anomaly.time}</span>
                        <span class="anomaly-confidence">
                            Confidence: <span class="confidence-score">${(anomaly.confidence * 100).toFixed(0)}%</span>
                        </span>
                    </div>
                    ${anomaly.ai_recommendation ? `
                        <div style="margin-top: 8px; padding: 8px; background: var(--color-bg-3); border-radius: var(--radius-sm);">
                            <strong>AI Recommendation:</strong> ${anomaly.ai_recommendation}
                        </div>
                    ` : ''}
                    ${anomaly.suggested_action ? `
                        <div style="margin-top: 4px; font-size: var(--font-size-sm); color: var(--color-text-secondary);">
                            <strong>Suggested Action:</strong> ${anomaly.suggested_action}
                        </div>
                    ` : ''}
                </div>
                <div class="anomaly-actions">
                    ${anomaly.resolved ? 
                        '<span class="status status--success">Resolved</span>' :
                        `<button class="btn btn--sm btn--primary" onclick="window.app.resolveAnomaly(${anomaly.id})">Resolve</button>`
                    }
                </div>
            </div>
        `).join('');
    }
    
    updateHVAC(building, temperature) {
        console.log(`Updated HVAC for ${building} to ${temperature}°C`);
        // Simulate energy impact
        const buildingData = this.energyData.find(e => e.building === building);
        if (buildingData) {
            // Simulate temperature change impact on energy consumption
            const tempDiff = temperature - 22; // 22 is baseline
            const impact = tempDiff * 0.5; // 0.5 kW per degree
            buildingData.current_consumption = Math.max(10, buildingData.current_consumption + impact);
            this.renderEnergyManagement();
        }
    }
    
    openBookingModal() {
        const modal = document.getElementById('booking-modal');
        if (modal) {
            modal.classList.remove('hidden');
            
            // Set default time to current time + 1 hour
            const now = new Date();
            now.setHours(now.getHours() + 1);
            const timeString = now.toTimeString().slice(0, 5);
            const timeInput = document.getElementById('booking-time');
            if (timeInput) {
                timeInput.value = timeString;
            }
        }
    }
    
    closeBookingModal() {
        const modal = document.getElementById('booking-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }
    
    confirmBooking() {
        const roomId = document.getElementById('room-select')?.value;
        const time = document.getElementById('booking-time')?.value;
        const duration = document.getElementById('booking-duration')?.value;
        const purpose = document.getElementById('booking-purpose')?.value;
        
        if (!purpose) {
            alert('Please enter a purpose for the booking');
            return;
        }
        
        // Create new booking
        const endTime = new Date();
        endTime.setHours(parseInt(time.split(':')[0]) + parseInt(duration));
        const timeSlot = `${time}-${endTime.toTimeString().slice(0, 5)}`;
        
        const newBooking = {
            room: roomId,
            user: "Current User",
            time: timeSlot,
            purpose: purpose,
            attendees: 1,
            status: "active",
            autoReleaseMinutes: 15
        };
        
        this.bookings.push(newBooking);
        
        // Update room status
        const room = this.rooms.find(r => r.id === roomId);
        if (room) {
            room.status = 'booked';
        }
        
        this.closeBookingModal();
        this.renderRoomBooking();
        
        // Clear form
        const purposeInput = document.getElementById('booking-purpose');
        if (purposeInput) {
            purposeInput.value = '';
        }
        
        alert('Room booked successfully!');
    }
    
    checkInRoom(roomId) {
        const booking = this.bookings.find(b => b.room === roomId);
        if (booking) {
            booking.autoReleaseMinutes = 0;
            this.renderRoomBooking();
            alert('Successfully checked in! Auto-release cancelled.');
        }
    }
    
    endBooking(roomId) {
        const bookingIndex = this.bookings.findIndex(b => b.room === roomId);
        if (bookingIndex !== -1) {
            this.bookings[bookingIndex].status = 'completed';
            
            // Update room status
            const room = this.rooms.find(r => r.id === roomId);
            if (room) {
                room.status = 'available';
            }
            
            this.renderRoomBooking();
            alert('Booking ended successfully!');
        }
    }
    
    resolveAnomaly(anomalyId) {
        const anomaly = this.anomalies.find(a => a.id === anomalyId);
        if (anomaly) {
            anomaly.resolved = true;
            this.renderAnomalyDetection();
            this.renderDashboard(); // Update alerts count
            alert(`Anomaly "${anomaly.type}" marked as resolved.`);
        }
    }
    
    startAutoReleaseTimers() {
        setInterval(() => {
            this.bookings.forEach(booking => {
                if (booking.status === 'active' && booking.autoReleaseMinutes > 0) {
                    booking.autoReleaseMinutes--;
                    
                    if (booking.autoReleaseMinutes <= 0) {
                        booking.status = 'auto-released';
                        
                        // Update room status
                        const room = this.rooms.find(r => r.id === booking.room);
                        if (room) {
                            room.status = 'available';
                        }
                        
                        if (this.currentTab === 'booking') {
                            this.renderRoomBooking();
                        }
                    }
                }
            });
            
            // Update timer displays
            document.querySelectorAll('.timer-display').forEach(display => {
                const roomId = display.getAttribute('data-room');
                const booking = this.bookings.find(b => b.room === roomId);
                if (booking && booking.autoReleaseMinutes > 0) {
                    const minutes = Math.floor(booking.autoReleaseMinutes);
                    display.textContent = `Auto-release in: ${minutes}:00`;
                }
            });
        }, 60000); // Update every minute
    }
    
    startRealTimeUpdates() {
        // Check for data updates every 30 seconds
        setInterval(() => {
            this.checkForDataUpdates();
        }, 30000);
        
        // Update scheduler status every minute if on scheduler tab
        setInterval(() => {
            if (this.currentTab === 'scheduler') {
                this.updateSchedulerStatus();
                this.loadSchedulerLogs();
            }
        }, 60000);
        
        // Simulate real-time energy data updates (fallback when no AI data)
        setInterval(() => {
            if (!this.aiData) {
                this.energyData.forEach(data => {
                    // Add small random variations to simulate real-time data
                    const variation = (Math.random() - 0.5) * 2; // ±1 kW variation
                    data.current_consumption = Math.max(5, data.current_consumption + variation);
                    data.savings_today += Math.random() * 0.1; // Small incremental savings
                });
                
                // Update sustainability metrics
                this.sustainability.energy_saved_today += Math.random() * 0.5;
                this.sustainability.cost_saved_today += Math.random() * 0.2;
                this.sustainability.carbon_reduced_kg += Math.random() * 0.1;
                
                // Only update if we're on the relevant tabs
                if (this.currentTab === 'dashboard') {
                    this.renderDashboard();
                } else if (this.currentTab === 'energy') {
                    this.renderEnergyManagement();
                }
            }
        }, 30000); // Update every 30 seconds
        
        // Simulate new anomalies occasionally (fallback)
        setInterval(() => {
            if (!this.aiData && Math.random() < 0.05) { // 5% chance every interval
                this.generateRandomAnomaly();
            }
        }, 120000); // Check every 2 minutes
    }
    
    generateRandomAnomaly() {
        const anomalyTypes = ['Temperature Spike', 'Power Surge', 'Equipment Vibration', 'Sensor Malfunction'];
        const severities = ['Low', 'Medium', 'High'];
        const buildings = ['B001', 'B002', 'B003'];
        
        const newAnomaly = {
            id: Date.now(),
            type: anomalyTypes[Math.floor(Math.random() * anomalyTypes.length)],
            building: buildings[Math.floor(Math.random() * buildings.length)],
            severity: severities[Math.floor(Math.random() * severities.length)],
            confidence: 0.7 + Math.random() * 0.25, // 70-95% confidence
            time: new Date().toTimeString().slice(0, 5),
            resolved: false
        };
        
        this.anomalies.push(newAnomaly);
        
        if (this.currentTab === 'anomaly') {
            this.renderAnomalyDetection();
        }
        
        this.renderDashboard(); // Update alerts count
    }
    
    renderSchedulerControls() {
        this.updateSchedulerStatus();
        this.loadSchedulerLogs();
        this.setupSchedulerEventListeners();
    }
    
    async updateSchedulerStatus() {
        try {
            const response = await fetch('http://localhost:5000/api/status');
            if (response.ok) {
                const status = await response.json();
                
                // Update status badge
                const statusElement = document.getElementById('scheduler-status');
                if (statusElement) {
                    statusElement.textContent = status.running ? 'Running' : 'Stopped';
                    statusElement.className = `status-badge ${status.running ? 'running' : 'stopped'}`;
                }
                
                // Update next run time
                const nextRunElement = document.getElementById('next-run-time');
                if (nextRunElement) {
                    nextRunElement.textContent = status.next_run || 'Not scheduled';
                }
                
                // Update last update time
                const lastUpdateElement = document.getElementById('last-update-time');
                if (lastUpdateElement) {
                    lastUpdateElement.textContent = status.last_data_update || 'Never';
                }
            }
        } catch (error) {
            console.log('Scheduler API not available');
            const statusElement = document.getElementById('scheduler-status');
            if (statusElement) {
                statusElement.textContent = 'API Unavailable';
                statusElement.className = 'status-badge unknown';
            }
        }
    }
    
    async loadSchedulerLogs() {
        try {
            const response = await fetch('http://localhost:5000/api/logs');
            if (response.ok) {
                const data = await response.json();
                const logsContainer = document.getElementById('scheduler-logs');
                if (logsContainer) {
                    logsContainer.innerHTML = data.logs.map(log => {
                        let logClass = 'log-entry';
                        if (log.includes('❌') || log.includes('failed')) {
                            logClass += ' error';
                        } else if (log.includes('✅') || log.includes('success')) {
                            logClass += ' success';
                        } else if (log.includes('⚠️') || log.includes('warning')) {
                            logClass += ' warning';
                        }
                        return `<div class="${logClass}">${log}</div>`;
                    }).join('');
                }
            }
        } catch (error) {
            console.log('Could not load scheduler logs');
        }
    }
    
    setupSchedulerEventListeners() {
        // Start scheduler
        const startBtn = document.getElementById('start-scheduler');
        if (startBtn) {
            startBtn.onclick = async () => {
                try {
                    const response = await fetch('http://localhost:5000/api/start', { method: 'POST' });
                    if (response.ok) {
                        this.showNotification('Scheduler started successfully!', 'success');
                        setTimeout(() => this.updateSchedulerStatus(), 1000);
                    } else {
                        this.showNotification('Failed to start scheduler', 'error');
                    }
                } catch (error) {
                    this.showNotification('Could not connect to scheduler API', 'error');
                }
            };
        }
        
        // Stop scheduler
        const stopBtn = document.getElementById('stop-scheduler');
        if (stopBtn) {
            stopBtn.onclick = async () => {
                try {
                    const response = await fetch('http://localhost:5000/api/stop', { method: 'POST' });
                    if (response.ok) {
                        this.showNotification('Scheduler stopped successfully!', 'success');
                        setTimeout(() => this.updateSchedulerStatus(), 1000);
                    } else {
                        this.showNotification('Failed to stop scheduler', 'error');
                    }
                } catch (error) {
                    this.showNotification('Could not connect to scheduler API', 'error');
                }
            };
        }
        
        // Run single cycle
        const runCycleBtn = document.getElementById('run-cycle');
        if (runCycleBtn) {
            runCycleBtn.onclick = async () => {
                try {
                    const response = await fetch('http://localhost:5000/api/run-cycle', { method: 'POST' });
                    if (response.ok) {
                        this.showNotification('Single cycle completed!', 'success');
                        setTimeout(() => {
                            this.updateSchedulerStatus();
                            this.loadSchedulerLogs();
                            this.loadAIData(); // Refresh AI data
                        }, 2000);
                    } else {
                        this.showNotification('Failed to run cycle', 'error');
                    }
                } catch (error) {
                    this.showNotification('Could not connect to scheduler API', 'error');
                }
            };
        }
        
        // Refresh status
        const refreshBtn = document.getElementById('refresh-status');
        if (refreshBtn) {
            refreshBtn.onclick = () => {
                this.updateSchedulerStatus();
                this.loadSchedulerLogs();
            };
        }
    }
    
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        const bgColor = type === 'success' ? 'var(--color-success)' : 
                       type === 'error' ? 'var(--color-error)' : 'var(--color-info)';
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${bgColor};
            color: var(--color-btn-primary-text);
            padding: 12px 20px;
            border-radius: var(--radius-base);
            box-shadow: var(--shadow-lg);
            z-index: 1000;
            font-weight: var(--font-weight-medium);
        `;
        notification.innerHTML = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
    }
    
    renderAIAnalysis() {
        this.renderAIProcessingSummary();
        this.renderEnergyAIResults();
        this.renderHVACAIResults();
        this.renderSustainabilityAIResults();
        this.renderBookingAIResults();
    }
    
    renderAIProcessingSummary() {
        const container = document.getElementById('ai-processing-info');
        if (!container || !this.aiData) return;
        
        const summary = this.aiData.processing_summary;
        
        container.innerHTML = `
            <div class="ai-processing-info">
                <div class="ai-metric">
                    <h4>${summary.modules_executed}</h4>
                    <p>AI Modules Executed</p>
                </div>
                <div class="ai-metric">
                    <h4>${summary.total_processing_time_seconds}s</h4>
                    <p>Processing Time</p>
                </div>
                <div class="ai-metric">
                    <h4>${(summary.confidence_level * 100).toFixed(0)}%</h4>
                    <p>AI Confidence</p>
                </div>
                <div class="ai-metric">
                    <h4>${this.aiData.ai_recommendations.total_recommendations}</h4>
                    <p>Recommendations</p>
                </div>
            </div>
            <div class="ai-model-list">
                ${summary.ai_models_used.map(model => `<span class="ai-model-tag">${model}</span>`).join('')}
            </div>
        `;
    }
    
    renderEnergyAIResults() {
        const container = document.getElementById('energy-ai-results');
        if (!container || !this.aiData) return;
        
        const energy = this.aiData.energy_management;
        
        container.innerHTML = `
            <div class="sustainability-metric">
                <h5>Current Campus Power</h5>
                <span class="value">${energy.current_total_power_kw} kW</span>
            </div>
            <div class="sustainability-metric">
                <h5>Today's Consumption</h5>
                <span class="value">${energy.total_consumption_today_kwh} kWh</span>
            </div>
            <div class="sustainability-metric">
                <h5>Today's Cost</h5>
                <span class="value">₹${energy.total_cost_today_inr.toFixed(2)}</span>
            </div>
            <div class="sustainability-metric">
                <h5>Next Peak Prediction</h5>
                <span class="value">${energy.next_peak_prediction.hour}:00 (${energy.next_peak_prediction.predicted_consumption_kw} kW)</span>
            </div>
            <h5 style="margin-top: 16px;">Building Efficiency Analysis</h5>
            ${energy.building_efficiency.map(building => `
                <div class="sustainability-metric">
                    <h5>${building.building_id}</h5>
                    <div style="text-align: right;">
                        <div class="value">${building.efficiency_score}%</div>
                        <small style="color: var(--color-text-secondary);">${building.optimization_potential} Potential</small>
                    </div>
                </div>
            `).join('')}
        `;
    }
    
    renderHVACAIResults() {
        const container = document.getElementById('hvac-ai-results');
        if (!container || !this.aiData) return;
        
        const hvac = this.aiData.hvac_lighting_optimization;
        
        container.innerHTML = `
            <div class="sustainability-metric">
                <h5>Total Optimization Actions</h5>
                <span class="value">${hvac.total_optimization_actions}</span>
            </div>
            <div class="sustainability-metric">
                <h5>Estimated Power Savings</h5>
                <span class="value">${hvac.estimated_power_savings_kw} kW</span>
            </div>
            <div class="sustainability-metric">
                <h5>Daily Cost Savings</h5>
                <span class="value">₹${hvac.estimated_daily_cost_savings.toFixed(2)}</span>
            </div>
            <h5 style="margin-top: 16px;">Optimization Actions</h5>
            ${hvac.actions.map(action => `
                <div class="optimization-action">
                    <div class="optimization-icon">
                        <i class="fas fa-lightbulb"></i>
                    </div>
                    <div class="optimization-details">
                        <h5>${action.action_type.replace('_', ' ')}</h5>
                        <p>Room: ${action.room_id} | Occupancy: ${action.occupancy_percent}% | AI Confidence: ${(action.ai_confidence * 100).toFixed(0)}%</p>
                    </div>
                    <span class="savings-badge">${action.estimated_savings_kw} kW</span>
                </div>
            `).join('')}
        `;
    }
    
    renderSustainabilityAIResults() {
        const container = document.getElementById('sustainability-ai-results');
        if (!container || !this.aiData) return;
        
        const sustainability = this.aiData.sustainability_compliance;
        
        container.innerHTML = `
            <div class="sustainability-metric">
                <h5>Green Building Score</h5>
                <span class="value">${sustainability.green_building_score.overall_score}/100</span>
            </div>
            <div class="sustainability-metric">
                <h5>Certification Level</h5>
                <span class="value">${sustainability.green_building_score.certification_level}</span>
            </div>
            <div class="sustainability-metric">
                <h5>Daily Carbon Footprint</h5>
                <span class="value">${sustainability.energy_metrics.daily_carbon_footprint_kg.toFixed(1)} kg CO2</span>
            </div>
            <div class="sustainability-metric">
                <h5>Air Quality Score</h5>
                <span class="value">${sustainability.indoor_environment.air_quality_score}/100</span>
            </div>
            <div class="sustainability-metric">
                <h5>Potential Annual Savings</h5>
                <span class="value">₹${sustainability.optimization_impact.annual_savings_estimate_inr.toFixed(0)}</span>
            </div>
            <h5 style="margin-top: 16px;">Component Scores</h5>
            ${Object.entries(sustainability.green_building_score.component_scores).map(([key, value]) => `
                <div class="sustainability-metric">
                    <h5>${key.replace('_', ' ').toUpperCase()}</h5>
                    <span class="value">${value}/100</span>
                </div>
            `).join('')}
        `;
    }
    
    renderBookingAIResults() {
        const container = document.getElementById('booking-ai-results');
        if (!container || !this.aiData) return;
        
        const booking = this.aiData.room_booking_management;
        
        container.innerHTML = `
            <div class="booking-intelligence">
                <div class="booking-stat">
                    <span class="booking-stat-label">Total Active Bookings</span>
                    <span class="booking-stat-value">${booking.total_active_bookings}</span>
                </div>
                <div class="booking-stat">
                    <span class="booking-stat-label">Average Utilization</span>
                    <span class="booking-stat-value">${booking.average_utilization_percent}%</span>
                </div>
                <div class="booking-stat">
                    <span class="booking-stat-label">Rooms Auto-Released</span>
                    <span class="booking-stat-value">${booking.rooms_auto_released}</span>
                </div>
                <div class="booking-stat">
                    <span class="booking-stat-label">Auto-Release Actions</span>
                    <span class="booking-stat-value">${booking.auto_release_actions.length}</span>
                </div>
            </div>
            <h5 style="margin-top: 16px;">Auto-Release Actions</h5>
            ${booking.auto_release_actions.map(action => `
                <div class="optimization-action">
                    <div class="optimization-icon">
                        <i class="fas fa-${action.action === 'auto_release' ? 'unlock' : 'bell'}"></i>
                    </div>
                    <div class="optimization-details">
                        <h5>${action.action.replace('_', ' ').toUpperCase()}</h5>
                        <p>Room: ${action.room_id} | ${action.reason}</p>
                    </div>
                </div>
            `).join('')}
        `;
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing Smart Campus App...');
    window.app = new SmartCampusApp();
    // Delay initialization to ensure DOM is fully ready
    setTimeout(() => {
        if (window.app) {
            window.app.init();
        }
    }, 100);
});

// Make sure global functions are available
window.checkInRoom = function(roomId) {
    if (window.app) {
        window.app.checkInRoom(roomId);
    }
};

window.endBooking = function(roomId) {
    if (window.app) {
        window.app.endBooking(roomId);
    }
};

window.resolveAnomaly = function(anomalyId) {
    if (window.app) {
        window.app.resolveAnomaly(anomalyId);
    }
};

// Export for global access
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SmartCampusApp;
}