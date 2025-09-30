import React, { Component } from 'react';
import Layout from './Layout';

class Packagelist extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeFilter: 'All',
      searchTerm: '',
      activeNav: '',
      batches: [
        {
          id: 1,
          badge: 'Popular',
          name: 'Morning Batch',
          duration: '30 Days',
          level: 'Beginner',
          seats: '12/15',
          price: '₹1,999',
        },
        {
          id: 2,
          badge: 'Filling Fast',
          badgeColor: 'var(--paytm-teal)',
          name: 'Evening Batch',
          duration: '60 Days',
          level: 'Intermediate',
          seats: '8/12',
          price: '₹3,499',
        },
        {
          id: 3,
          name: 'Weekend Batch',
          duration: '90 Days',
          level: 'Advanced',
          seats: '5/10',
          price: '₹5,999',
        },
      ],
    };
  }

  // 🔹 Handle filter button click
  handleFilterClick = (filter) => {
    this.setState({ activeFilter: filter });
  };

  // 🔹 Handle quick actions
  handleQuickAction = (actionName) => {
    alert(`Navigating to ${actionName} section`);
  };

  // 🔹 Handle batch actions
  handleBatchAction = (batch, type) => {
    if (type === 'enroll') {
      alert(`Enrolling in ${batch.name} - Redirecting to payment...`);
    } else {
      alert(`Showing details for ${batch.name}`);
    }
  };

  // 🔹 Handle search
  handleSearch = (e) => {
    this.setState({ searchTerm: e.target.value.toLowerCase() });
  };

  render() {
    const { activeFilter, searchTerm, batches } = this.state;

    // Filter + search logic
    const filteredBatches = batches.filter((batch) => {
      const matchesSearch = batch.name.toLowerCase().includes(searchTerm);
      if (activeFilter === 'All') return matchesSearch;
      return (
        matchesSearch &&
        (batch.level.toLowerCase() === activeFilter.toLowerCase() ||
          batch.name.toLowerCase().includes(activeFilter.toLowerCase()))
      );
    });

    return (
        <><Layout/>
      <div className="bodypackage">
        {/* <!-- PayTM Style Header --> */}
        <div className="paytm-headerpackage">
          <div className="headerpackage-top">
            <div>
              <i className="fas fa-bars"></i>
            </div>
            <div className="text-center">
              <div style={{ fontWeight: 700, fontSize: '18px' }}>
                Sports Academy
              </div>
              <div style={{ fontSize: '12px', opacity: 0.9 }}>
                Train Like a Champion
              </div>
            </div>
            <div>
              <i className="fas fa-qrcode"></i>
            </div>
          </div>

          <div className="balance-sectionpackage">
            <i className="fas fa-wallet"></i>
            <div className="balance-amountpackage">₹5,247</div>
          </div>

          <div className="search-sectionpackage">
            <div className="paytm-searchpackage">
              <i className="fas fa-search text-muted"></i>
              <input
                type="text"
                placeholder="Search batches, courses..."
                onChange={this.handleSearch}
              />
            </div>
          </div>
        </div>

        {/* <!-- Quick Actions --> */}
        <div className="quick-actionspackage">
          {['Home', 'Batches', 'Schedule', 'Coaches'].map((action) => (
            <div
              key={action}
              className="action-itempackage"
              onClick={() => this.handleQuickAction(action)}
            >
              <div className="action-iconpackage">
                <i
                  className={
                    action === 'Home'
                      ? 'fas fa-home'
                      : action === 'Batches'
                      ? 'fas fa-dumbbell'
                      : action === 'Schedule'
                      ? 'fas fa-calendar-alt'
                      : 'fas fa-user-friends'
                  }
                ></i>
              </div>
              <div>{action}</div>
            </div>
          ))}
        </div>

        {/* <!-- Main Content --> */}
        <div className="main-contentpackage">
          {/* <!-- Promotional Banner --> */}
          <div className="promo-bannerpackage">
            <i className="fas fa-gift promo-iconpackage"></i>
            <div className="promo-textpackage">
              <div className="promo-titlepackage">Special Summer Discount!</div>
              <div className="promo-descpackage">
                Get 20% off on all beginner batches. Limited time offer!
              </div>
            </div>
            <i className="fas fa-chevron-right"></i>
          </div>

          {/* <!-- Available Batches Section --> */}
          <div className="section-titlepackage">
            <span>Available Batches</span>
            {/* <span className="view-allpackage">
              View All <i className="fas fa-chevron-right"></i>
            </span> */}
          </div>

          {/* <!-- Filter Section --> */}
          <div className="filter-sectionpackage">
            <div className="filter-titlepackage">Filter By</div>
            <div className="filter-optionspackage">
              {['All', 'Active', 'Upcoming', 'Beginner', 'Advanced'].map(
                (filter) => (
                  <button
                    key={filter}
                    className={`filter-btnpackage ${
                      activeFilter === filter ? 'active' : ''
                    }`}
                    onClick={() => this.handleFilterClick(filter)}
                  >
                    {filter}
                  </button>
                )
              )}
            </div>
          </div>

          {/* <!-- Batches List --> */}
          <div className="batches-list">
            {filteredBatches.map((batch) => (
              <div key={batch.id} className="batch-card">
                {batch.badge && (
                  <div
                    className="batch-badge"
                    style={{ background: batch.badgeColor }}
                  >
                    {batch.badge}
                  </div>
                )}
                <div className="batch-name">
                  <div className="batch-icon" style={{color:"red"}}>
                    <i
                      className={
                        batch.name.includes('Morning')
                          ? 'fas fa-sun'
                          : batch.name.includes('Evening')
                          ? 'fas fa-moon'
                          : 'fas fa-calendar-weekend'
                      }
                    ></i>
                  </div>
                  {batch.name}
                </div>

                <div className="batch-details">
                  <div className="detail-item">
                    <div className="detail-label">Duration</div>
                    <div className="detail-value">{batch.duration}</div>
                  </div>
                  <div className="detail-item">
                    <div className="detail-label">Level</div>
                    <div className="detail-value">{batch.level}</div>
                  </div>
                  <div className="detail-item">
                    <div className="detail-label">Seats</div>
                    <div className="detail-value">{batch.seats}</div>
                  </div>
                </div>

                <div className="batch-price">{batch.price}</div>

                <div className="batch-actions">
                  <button
                    className="paytm-btn btn-outline text-black"
                    onClick={() => this.handleBatchAction(batch, 'details')}
                  >
                    <i className="fas fa-info-circle" style={{color:"black"}}></i> Details
                  </button>
                  {/* <button
                    className="paytm-btn btn-success text-white" style={{backgroundColor:"green",}}
                    onClick={() => this.handleBatchAction(batch, 'enroll')}
                  >
                    <i className="fas fa-wallet" style={{color:"white"}}></i> Enroll Now
                  </button> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      </>
    );
  }
}

export default Packagelist;
