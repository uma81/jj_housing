import React, { Component } from 'react';
import Layout from './Layout';
import { Link } from 'react-router-dom';

class Batchlist extends Component {
  constructor(props) {
    super(props);
    this.state = {
      searchTerm: '',
      filterSport: 'All Sports',
      batches: [
        {
          name: 'Morning Cricket Batch',
          sport: 'Cricket',
          coach: 'John Smith',
          schedule: 'Mon, Wed, Fri (6:00-8:00 AM)',
          players: { enrolled: 15, total: 20 },
          status: 'ACTIVE',
        },
        {
          name: 'Weekend Football',
          sport: 'Football',
          coach: 'Sarah Johnson',
          schedule: 'Sat, Sun (4:00-6:00 PM)',
          players: { enrolled: 12, total: 15 },
          status: 'ACTIVE',
        },
        {
          name: 'Advanced Basketball',
          sport: 'Basketball',
          coach: 'Mike Williams',
          schedule: 'Tue, Thu (7:00-9:00 PM)',
          players: { enrolled: 10, total: 12 },
          status: 'ACTIVE',
        },
        {
          name: 'Summer Tennis Camp',
          sport: 'Tennis',
          coach: 'Emma Davis',
          schedule: 'Mon-Fri (9:00-11:00 AM)',
          players: { enrolled: 8, total: 10 },
          status: 'ACTIVE',
        },
      ],
    };
  }

  handleEdit(batchName) {
    alert(`Edit batch: ${batchName}`);
  }

  handleDelete(batchName) {
    if (window.confirm(`Are you sure you want to delete ${batchName}?`)) {
      this.setState((prevState) => ({
        batches: prevState.batches.filter((b) => b.name !== batchName),
      }));
    }
  }

  handleAddBatch() {
    alert('Add new batch functionality would open a form here');
  }

  handleFilterChange = (e) => {
    this.setState({ filterSport: e.target.value });
  };

  handleSearchChange = (e) => {
    this.setState({ searchTerm: e.target.value });
  };

  render() {
    const { batches, searchTerm, filterSport } = this.state;

    const filteredBatches = batches.filter(
      (batch) =>
        (filterSport === 'All Sports' || batch.sport === filterSport) &&
        batch.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <><Layout/>
      <div className="bodybatch">
        <div className="containerbatch">
          {/* Header */}
          <div className="headerbatch-top">
            <div className="logobatch">
              <i className="fas fa-dumbbell" style={{color:"white"}}></i>
              {/* <span>SportsPro</span> */}
              <div>Batch Management</div>
            </div>
            <div className="headerbatch-icons">
              <i className="fas fa-wallet"></i>
              <i className="fas fa-bell"></i>
            </div>
          </div>
          {/* <h1 className="page-title" style={{paddingBottom:"10px",color:"white",fontSize:"30px"}}>Batch Management</h1> */}
          <div className="search-barbatch" style={{marginTop:"30px",color:"white",fontSize:"30px"}}>
            <i className="fas fa-search"style={{color:"white"}}></i>
            <input
              type="text"
              placeholder="Search batches..."
              value={searchTerm}
              onChange={this.handleSearchChange}
            />
          </div>

          {/* Filters */}
          <div className="filters">
            <div className="filter-group">
              <label className="filter-label">Select Sport</label>
              <select
                className="filter-select"
                value={filterSport}
                onChange={this.handleFilterChange}
              >
                <option>All Sports</option>
                <option>Cricket</option>
                <option>Football</option>
                <option>Basketball</option>
                <option>Tennis</option>
                <option>Swimming</option>
                <option>Martial Arts</option>
              </select>
            </div>
            <button
              className="filter-btn"
              onClick={() => alert(`Filtering by: ${filterSport}`)}
            >
              <i className="fas fa-filter"></i> Filter
            </button>
          </div>

          {/* Batch List */}
          <div className="batch-section">
            <div className="section-title">
              <h2>Batch List</h2>
              <Link to="/batchlist/newbatch"style={{textDecoration:"none"}}>
              <button
                className="add-batch-btn" 
                // onClick={() => this.handleAddBatch()}
              >
                <i className="fas fa-plus"></i> Add Batch
              </button>
              </Link>
            </div>

            <div className="batch-list">
              {filteredBatches.map((batch) => {
                const progress =
                  (batch.players.enrolled / batch.players.total) * 100;
                return (
                  <div className="batch-cardbatch" key={batch.name}>
                    <div className="batch-headerbatch">
                      <div className="batch-namebatch">{batch.name}</div>
                      <div className="batch-status">{batch.status}</div>
                    </div>
                    <div className="batch-detailsbatch">
                      <div className="batch-row">
                        <span className="batch-label">Sport:</span>
                        <span className="batch-value">
                          <span className="sport-badgebatch">{batch.sport}</span>
                        </span>
                      </div>
                      <div className="batch-row">
                        <span className="batch-label">Coach:</span>
                        <span className="batch-value">{batch.coach}</span>
                      </div>
                      <div className="batch-row">
                        <span className="batch-label">Schedule:</span>
                        <span className="batch-value">{batch.schedule}</span>
                      </div>
                      <div className="batch-row">
                        <span className="batch-label">Players:</span>
                        <div className="players-progress">
                          <span className="batch-value">
                            {batch.players.enrolled}/{batch.players.total}
                          </span>
                          <div className="progress-bar">
                            <div
                              className="progress-fill"
                              style={{ width: `${progress}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                      <div className="batch-actions">
                        <button
                          className="action-btn edit-btn"
                          onClick={() => this.handleEdit(batch.name)}
                        >
                          <i className="fas fa-edit"></i> Edit
                        </button>
                        <button
                          className="action-btn delete-btn"
                          onClick={() => this.handleDelete(batch.name)}
                        >
                          <i className="fas fa-trash"></i> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      </>
    );
  }
}

export default Batchlist;
