import React, { Component } from "react";
import Layout from "./Layout";
import { Link } from "react-router-dom";

class Coachlist extends Component {
  constructor(props) {
    super(props);
    this.state = {
      playersData: [
        { id: 1, name: "Rajesh Kumar", sport: "cricket", coach: "Vikram Singh", age: 22, avatar: "https://randomuser.me/api/portraits/men/32.jpg" },
        { id: 2, name: "Priya Sharma", sport: "tennis", coach: "Anita Desai", age: 19, avatar: "https://randomuser.me/api/portraits/women/44.jpg" },
        { id: 3, name: "Amit Patel", sport: "cricket", coach: "Rahul Verma", age: 24, avatar: "https://randomuser.me/api/portraits/men/67.jpg" },
        { id: 4, name: "Neha Gupta", sport: "badminton", coach: "Sanjay Mehta", age: 20, avatar: "https://randomuser.me/api/portraits/women/67.jpg" },
        { id: 5, name: "Rohan Malhotra", sport: "football", coach: "Deepak Sharma", age: 21, avatar: "https://randomuser.me/api/portraits/men/28.jpg" },
        { id: 6, name: "Sonia Reddy", sport: "swimming", coach: "Pooja Reddy", age: 18, avatar: "https://randomuser.me/api/portraits/women/45.jpg" },
        { id: 7, name: "Vikram Joshi", sport: "basketball", coach: "Suresh Kumar", age: 23, avatar: "https://randomuser.me/api/portraits/men/23.jpg" },
        { id: 8, name: "Anjali Mehta", sport: "tennis", coach: "Anita Desai", age: 17, avatar: "https://randomuser.me/api/portraits/women/32.jpg" }
      ],
      currentFilter: "all",
      searchTerm: "",
      coachesBySport: {
        cricket: ["Vikram Singh", "Rahul Verma"],
        football: ["Deepak Sharma", "Rohit Gupta"],
        tennis: ["Anita Desai", "Priya Kapoor"],
        basketball: ["Suresh Kumar", "Raj Malhotra"],
        badminton: ["Sanjay Mehta", "Neha Sharma"],
        swimming: ["Pooja Reddy", "Amit Kumar"]
      }
    };
  }

  // 🔎 Search handler
  handleSearch = (e) => {
    this.setState({ searchTerm: e.target.value });
  };

  // 📌 Filter handler
  handleFilter = (filter) => {
    this.setState({ currentFilter: filter });
  };

  // 🆕 Add new player
  addPlayer = (player) => {
    this.setState((prev) => ({
      playersData: [...prev.playersData, { ...player, id: prev.playersData.length + 1 }]
    }));
  };

  // 📋 Get filtered players
  getFilteredPlayers() {
    const { playersData, currentFilter, searchTerm } = this.state;
    let filtered = playersData;

    if (currentFilter !== "all") {
      filtered = filtered.filter((p) => p.sport === currentFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  }

  render() {
    const { currentFilter, searchTerm, playersData } = this.state;
    const filteredPlayers = this.getFilteredPlayers();

    return (
      <><Layout />

        <div className="bodyplayers">
          {/* Header Section */}
          <div className="headerplayers">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h5 className="mb-0">Coach Directory</h5>
                <small>Sports Academy</small>
              </div>
              <Link to="/coachlist/coachregform " style={{ color:"white",textDecoration: "none" }} >
                <div style={{ fontSize: "40px" }}>
                  <i className="fas fa-plus" ></i>
                </div>
              </Link>
              {/* <div>
                <i className="fas fa-bell"></i>
              </div> */}
            </div>

            {/* Stats Card */}
            <div className="stats-card">
              <div className="stat-itemplayers">
                <div className="stat-valueplayers" style={{ color: "red" }}>{playersData.length}</div>
                <div className="stat-labelplayers">Total Coaches</div>
              </div>
              <div className="stat-itemplayers">
                <div className="stat-valueplayers" style={{ color: "red" }}>6</div>
                <div className="stat-labelplayers">Sports</div>
              </div>
              <div className="stat-itemplayers">
                <div className="stat-valueplayers" style={{ color: "red" }}>8</div>
                <div className="stat-labelplayers">Total Players</div>
              </div>
            </div>
          </div>

          {/* Search & Filter */}
          <div className="container mt-3">
            <div className="search-bar">
              <i className="fas fa-search text-muted"></i>
              <input
                type="text"
                placeholder="Search Coaches..."
                value={searchTerm}
                onChange={this.handleSearch}
              />
            </div>

            <div className="filter-options">
              {["all", "cricket", "football", "tennis", "basketball"].map((sport) => (
                <div
                  key={sport}
                  className={`filter-option ${currentFilter === sport ? "active" : ""}`}
                  onClick={() => this.handleFilter(sport)}
                >
                  {sport === "all"
                    ? "All Coaches"
                    : sport.charAt(0).toUpperCase() + sport.slice(1)}
                </div>
              ))}
            </div>

            {/* Players List */}
            <div className="players-list">
              <div className="list-header">
                <span>Coach Details</span>
                <span>Sport </span>
              </div>

              {filteredPlayers.length === 0 ? (
                <div className="empty-state">
                  <i className="fas fa-user-slash"></i>
                  <p>No players found</p>
                </div>
              ) : (
                filteredPlayers.map((player) => (
                  <div className="player-item" key={player.id}>
                    <div className="player-info">
                      <img
                        src={player.avatar}
                        alt={player.name}
                        className="player-avatar"
                      />
                      <div className="player-details">
                        <h6>{player.name}</h6>
                        <small>Age: {player.age}</small>
                      </div>
                    </div>
                    <div className="sportcoach-info">
                      <div className="sportcoach-name">
                        {player.sport.charAt(0).toUpperCase() + player.sport.slice(1)}
                      </div>
                      {/* {<div className="coach-name">Coach: {player.coach}</div> } */}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>


        </div>
      </>
    );
  }
}

export default Coachlist;
