import React, { Component } from "react";
// import "./Attendance.css"; // Make sure you move your CSS here
import { Link } from "react-router-dom";
import Layout from "./Layout";
class Attendance extends Component {
  
  constructor(props) {
      
    super(props);
    this.state = {
      attendanceData: [
        { id: 1, name: "Rajesh Kumar", designation: "Senior Player - Cricket", type: "player", status: "present", avatar: "https://randomuser.me/api/portraits/men/32.jpg" },
        { id: 2, name: "Priya Sharma", designation: "Fitness Coach", type: "coach", status: "present", avatar: "https://randomuser.me/api/portraits/women/44.jpg" },
        { id: 3, name: "Vikram Singh", designation: "Bowling Coach", type: "coach", status: "present", avatar: "https://randomuser.me/api/portraits/men/22.jpg" },
        { id: 4, name: "Amit Patel", designation: "Junior Player - Cricket", type: "player", status: "present", avatar: "https://randomuser.me/api/portraits/men/67.jpg" },
        { id: 5, name: "Anita Desai", designation: "Physiotherapist", type: "coach", status: "absent", avatar: "https://randomuser.me/api/portraits/women/32.jpg" },
        { id: 6, name: "Rahul Verma", designation: "Batting Coach", type: "coach", status: "absent", avatar: "https://randomuser.me/api/portraits/men/55.jpg" },
        { id: 7, name: "Neha Gupta", designation: "Junior Player - Cricket", type: "player", status: "present", avatar: "https://randomuser.me/api/portraits/women/67.jpg" },
        { id: 8, name: "Sanjay Mehta", designation: "Senior Player - Cricket", type: "player", status: "present", avatar: "https://randomuser.me/api/portraits/men/41.jpg" },
        { id: 9, name: "Suresh Kumar", designation: "Fielding Coach", type: "coach", status: "present", avatar: "https://randomuser.me/api/portraits/men/23.jpg" },
        { id: 10, name: "Deepak Sharma", designation: "Junior Player - Cricket", type: "player", status: "absent", avatar: "https://randomuser.me/api/portraits/men/45.jpg" },
        { id: 11, name: "Pooja Reddy", designation: "Nutritionist", type: "coach", status: "present", avatar: "https://randomuser.me/api/portraits/women/45.jpg" },
        { id: 12, name: "Rohan Malhotra", designation: "Senior Player - Cricket", type: "player", status: "absent", avatar: "https://randomuser.me/api/portraits/men/28.jpg" },
      ],
      currentFilter: "all",
      searchTerm: "",
      unsavedChanges: false,
      notification: "",
      currentDate: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
    };
  }

  updateAttendance = (id, status) => {
    const updatedData = this.state.attendanceData.map(item =>
      item.id === id ? { ...item, status } : item
    );
    this.setState({ attendanceData: updatedData, unsavedChanges: true });
  };

  handleFilterChange = (filter) => {
    this.setState({ currentFilter: filter });
  };

  handleSearchChange = (event) => {
    this.setState({ searchTerm: event.target.value });
  };

  handleSave = () => {
    if (this.state.unsavedChanges) {
      this.setState({ notification: "Attendance saved successfully!", unsavedChanges: false });
    } else {
      this.setState({ notification: "No changes to save." });
    }
    setTimeout(() => this.setState({ notification: "" }), 3000);
  };

  getFilteredData = () => {
    const { attendanceData, currentFilter, searchTerm } = this.state;
    let filteredData = attendanceData;

    if (currentFilter === "players") filteredData = filteredData.filter(item => item.type === "player");
    if (currentFilter === "coaches") filteredData = filteredData.filter(item => item.type === "coach");
    if (currentFilter === "present") filteredData = filteredData.filter(item => item.status === "present");
    if (currentFilter === "absent") filteredData = filteredData.filter(item => item.status === "absent");

    if (searchTerm) {
      filteredData = filteredData.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.designation.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filteredData;
  };

  render() {
    const { currentFilter, notification, currentDate } = this.state;
    const filteredData = this.getFilteredData();
    const total = this.state.attendanceData.length;
    const present = this.state.attendanceData.filter(item => item.status === "present").length;
    const absent = total - present;
    const attendancePercent = Math.round((present / total) * 100);

    return (
        <><Layout/>
      <div className="bodyattendance">
        {/* Header */}
        <div className="header">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h5 className="mb-0">Attendance Tracker</h5>
              <small>Sports Academy</small>
            </div>
            <div><i className="fas fa-bell"></i></div>
          </div>
          <div className="date-selector">
            <div><i className="fas fa-calendar-alt"></i> <span className="ms-2">{currentDate}</span></div>
            <div><i className="fas fa-chevron-down"></i></div>
          </div>
          <div className="attendance-summary">
            <div className="summary-item"><div className="summary-value" style={{color:"black"}}>{total}</div><div className="summary-label">Total</div></div>
            <div className="summary-item"><div className="summary-value text-success">{present}</div><div className="summary-label">Present</div></div>
            <div className="summary-item"><div className="summary-value text-danger">{absent}</div><div className="summary-label">Absent</div></div>
            <div className="summary-item"><div className="summary-value" style={{color:"black"}}>{attendancePercent}%</div><div className="summary-label">Attendance</div></div>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="container mt-3">
          <div className="search-bar">
            <i className="fas fa-search text-muted"></i>
            <input type="text" placeholder="Search players or coaches..." onChange={this.handleSearchChange} />
          </div>
          <div className="filter-options">
            {["all", "players", "coaches", "present", "absent"].map(f => (
              <div
                key={f}
                className={`filter-option ${currentFilter === f ? "active" : ""}`}
                onClick={() => this.handleFilterChange(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </div>
            ))}
          </div>

          {/* Attendance List */}
          <div className="attendance-list">
            <div className="list-header">
              <span>Name & Designation</span>
              <span>{currentFilter === "all" ? "Mark Attendance" : "Status"}</span>
            </div>

            {filteredData.length === 0 ? (
              <div className="empty-state">
                <i className="fas fa-user-slash"></i>
                <p>No {currentFilter === "all" ? "" : currentFilter} members found</p>
              </div>
            ) : (
              filteredData.map(item => (
                <div className="attendance-item" key={item.id}>
                  <div className="user-info">
                    <img src={item.avatar} alt={item.name} className="user-avatar" />
                    <Link to="/attendance/playerattendance" style={{textDecoration:"none"}}>
                    <div className="user-details">
                      <h6>{item.name}</h6>
                      <small>{item.designation}</small>
                    </div>
                    </Link>
                  </div>
                  {currentFilter === "all" ? (
                    <div className="attendance-actions">
                      <button className={`btn-present ${item.status === "present" ? "active" : ""}`} onClick={() => this.updateAttendance(item.id, "present")}>Present</button>
                      <button className={`btn-absent ${item.status === "absent" ? "active" : ""}`} onClick={() => this.updateAttendance(item.id, "absent")}>Absent</button>
                    </div>
                  ) : (
                    <div className="attendance-status">
                      <div className={`status-icon ${item.status === "present" ? "present-icon" : "absent-icon"}`}>
                        <i className={`fas ${item.status === "present" ? "fa-check text-success" : "fa-times text-danger"}`}></i>
                      </div>
                      <span className={item.status === "present" ? "status-present" : "status-absent"}>{item.status.charAt(0).toUpperCase() + item.status.slice(1)}</span>
                    </div>
                  )}
                </div>
              ))
            )}

            {currentFilter === "all" && (
              <button className="save-button" onClick={this.handleSave}>Save Attendance</button>
            )}
          </div>
        </div>


        {/* Notification */}
        {notification && <div className="notification show">{notification}</div>}
      </div>
      </>
    );
  }
}

export default Attendance;
