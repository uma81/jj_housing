import React from 'react'
import Layout from './Layout'

function Playersattendance() {
  return (
    <div>
     <Layout/>


    <div class="containerplayerattend">
        {/* <!-- Header --> */}
        <div class="headerplayerattend">
            <div class="headerplayerattend-content">
                <a href="#" class="back-btn">
                    <i class="fas fa-arrow-left"></i>
                </a>
                <div class="headerplayerattend-title">July 2025 Attendance</div>
                <div class="headerplayerattend-icons">
                    <i class="fas fa-download"></i>
                    <i class="fas fa-ellipsis-v"></i>
                </div>
            </div>
        </div>
        
        {/* <!-- Search Bar --> */}
        <div class="search-container">
            <div class="search-bar">
                <i class="fas fa-search"></i>
                <input type="text" placeholder="Search player..."/>
            </div>
        </div>
        
        {/* <!-- Filter Section --> */}
        <div class="filter-section">
            <div class="month-display">July 2025</div>
            <div class="filter-btn">
                <i class="fas fa-filter"></i>
                <span>Filter</span>
            </div>
        </div>
        
        {/* <!-- Attendance List --> */}
        <div class="attendance-list">
            {/* <!-- Player 1 --> */}
            <div class="attendance-card">
                <div class="player-header">
                    <div class="player-name">Arun Kumar</div>
                    <div class="player-id">#STD001</div>
                </div>
                <div class="attendance-stats">
                    <div class="stat-item">
                        <span class="stat-value">18 days</span>
                        <span class="stat-label">Present</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">2 days</span>
                        <span class="stat-label">Absent</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">3 days</span>
                        <span class="stat-label">Late</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">23 days</span>
                        <span class="stat-label">Total</span>
                    </div>
                </div>
                <div class="attendance-percentage high-percentage">
                    Attendance: 85%
                </div>
                <div class="last-attended">
                    <span>Last attended: 07 May 2025</span>
                    <span class="package-badge">Standard (Monthly)</span>
                </div>
            </div>
            
            {/* <!-- Player 2 --> */}
            <div class="attendance-card">
                <div class="player-header">
                    <div class="player-name">Sneha Ramesh</div>
                    <div class="player-id">#BSY002</div>
                </div>
                <div class="attendance-stats">
                    <div class="stat-item">
                        <span class="stat-value">20 days</span>
                        <span class="stat-label">Present</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">0 days</span>
                        <span class="stat-label">Absent</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">1 day</span>
                        <span class="stat-label">Late</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">21 days</span>
                        <span class="stat-label">Total</span>
                    </div>
                </div>
                <div class="attendance-percentage high-percentage">
                    Attendance: 95%
                </div>
                <div class="last-attended">
                    <span>Last attended: 07 May 2025</span>
                    <span class="package-badge">Basic (Yearly)</span>
                </div>
            </div>
            
            {/* <!-- Player 3 --> */}
            <div class="attendance-card">
                <div class="player-header">
                    <div class="player-name">Naveen Joseph</div>
                    <div class="player-id">#PQ003</div>
                </div>
                <div class="attendance-stats">
                    <div class="stat-item">
                        <span class="stat-value">15 days</span>
                        <span class="stat-label">Present</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">5 days</span>
                        <span class="stat-label">Absent</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">3 days</span>
                        <span class="stat-label">Late</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">23 days</span>
                        <span class="stat-label">Total</span>
                    </div>
                </div>
                <div class="attendance-percentage medium-percentage">
                    Attendance: 65%
                </div>
                <div class="last-attended">
                    <span>Last attended: 06 May 2025</span>
                    <span class="package-badge">Premium (Quarterly)</span>
                </div>
            </div>
            
            {/* <!-- Player 4 --> */}
            <div class="attendance-card">
                <div class="player-header">
                    <div class="player-name">Priya Selvam</div>
                    <div class="player-id">#STD004</div>
                </div>
                <div class="attendance-stats">
                    <div class="stat-item">
                        <span class="stat-value">12 days</span>
                        <span class="stat-label">Present</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">8 days</span>
                        <span class="stat-label">Absent</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">3 days</span>
                        <span class="stat-label">Late</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">23 days</span>
                        <span class="stat-label">Total</span>
                    </div>
                </div>
                <div class="attendance-percentage low-percentage">
                    Attendance: 52%
                </div>
                <div class="last-attended">
                    <span>Last attended: 03 May 2025</span>
                    <span class="package-badge">Standard (Monthly)</span>
                </div>
            </div>
            
            {/* <!-- Player 5 --> */}
            <div class="attendance-card">
                <div class="player-header">
                    <div class="player-name">Deepak Raj</div>
                    <div class="player-id">#PY005</div>
                </div>
                <div class="attendance-stats">
                    <div class="stat-item">
                        <span class="stat-value">19 days</span>
                        <span class="stat-label">Present</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">1 day</span>
                        <span class="stat-label">Absent</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">3 days</span>
                        <span class="stat-label">Late</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">23 days</span>
                        <span class="stat-label">Total</span>
                    </div>
                </div>
                <div class="attendance-percentage high-percentage">
                    Attendance: 83%
                </div>
                <div class="last-attended">
                    <span>Last attended: 07 May 2025</span>
                    <span class="package-badge">Premium (Yearly)</span>
                </div>
            </div>
        </div>
        
        
    </div>

    
    </div>
  )
}

export default Playersattendance
