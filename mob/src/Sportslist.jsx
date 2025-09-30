import React, { Component } from "react";
import Layout from "./Layout";

class Sportslist extends Component {
    constructor(props) {
        super(props);
        this.state = {
            activeCategory: "All",
            activeFilter: "All Sports",
            detailSport: null, // null means list view, otherwise show detail view
        };
    }

    // Sports data
    sportsData = {
        swimming: {
            name: "Swimming",
            image:
                "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            badge: "Popular",
            duration: "60 mins",
            age: "8-12 years",
            level: "Beginner to Advanced",
            classSize: "8-10 students",
            description:
                "Our swimming program is designed to teach water safety and proper swimming techniques. Students will learn various strokes including freestyle, backstroke, breaststroke, and butterfly. The program focuses on building confidence in water while improving strength and endurance.",
            coachName: "Michael Phelps",
            coachExp: "15 years of experience",
            coachBio: "Olympic gold medalist with extensive coaching experience",
            schedule: (
                <>
                    <p>
                        <strong>Monday & Wednesday:</strong> 4:00 PM - 5:00 PM
                    </p>
                    <p>
                        <strong>Tuesday & Thursday:</strong> 5:30 PM - 6:30 PM
                    </p>
                    <p>
                        <strong>Saturday:</strong> 10:00 AM - 11:00 AM (Advanced only)
                    </p>
                </>
            ),
            price: "₹1,200/month",
        },
        tennis: {
            name: "Tennis",
            image:
                "https://images.unsplash.com/photo-1511882150382-421056c89033?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            badge: "New",
            duration: "90 mins",
            age: "10-16 years",
            level: "Intermediate",
            classSize: "12-15 students",
            description:
                "Our basketball program focuses on fundamental skills including dribbling, shooting, passing, and defense. Players will develop teamwork and sportsmanship while improving their physical fitness and basketball IQ.",
            coachName: "LeBron James",
            coachExp: "12 years of experience",
            coachBio: "NBA champion with a passion for youth development",
            schedule: (
                <>
                    <p>
                        <strong>Monday & Wednesday:</strong> 5:00 PM - 6:30 PM
                    </p>
                    <p>
                        <strong>Friday:</strong> 4:30 PM - 6:00 PM
                    </p>
                    <p>
                        <strong>Saturday:</strong> 9:00 AM - 10:30 AM
                    </p>
                </>
            ),
            price: "₹2,500/month",
        },

        basketball: {
            name: "Basketball",
            image:
                "https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            badge: "New",
            duration: "90 mins",
            age: "10-16 years",
            level: "Intermediate",
            classSize: "12-15 students",
            description:
                "Our basketball program focuses on fundamental skills including dribbling, shooting, passing, and defense. Players will develop teamwork and sportsmanship while improving their physical fitness and basketball IQ.",
            coachName: "LeBron James",
            coachExp: "12 years of experience",
            coachBio: "NBA champion with a passion for youth development",
            schedule: (
                <>
                    <p>
                        <strong>Monday & Wednesday:</strong> 5:00 PM - 6:30 PM
                    </p>
                    <p>
                        <strong>Friday:</strong> 4:30 PM - 6:00 PM
                    </p>
                    <p>
                        <strong>Saturday:</strong> 9:00 AM - 10:30 AM
                    </p>
                </>
            ),
            price: "₹1,500/month",
        },

    };

    handleCategoryClick = (category) => {
        this.setState({ activeCategory: category });
    };

    handleFilterClick = (filter) => {
        this.setState({ activeFilter: filter });
    };

    handleDetailsClick = (sportId) => {
        this.setState({ detailSport: sportId });
    };

    handleBackClick = () => {
        this.setState({ detailSport: null });
    };

    handleEnrollClick = (sportName) => {
        alert(`Enrollment process initiated for ${sportName}`);
    };

    render() {
        const { activeCategory, activeFilter, detailSport } = this.state;
        const { sportsData } = this;

        // If detailSport is selected, show detailed view
        if (detailSport) {
            const sport = sportsData[detailSport];
            return (
                <div className="detail-page active">
                    <div className="detail-header" >
                        <button className="back-btn" onClick={this.handleBackClick}>
                            <i className="fas fa-arrow-left"></i>
                        </button>
                        <h2 className="detail-title">{sport.name}</h2>
                    </div>

                    <div
                        className="detail-image"
                        style={{ backgroundImage: `url(${sport.image})` }}
                    >
                        <span className="detail-badge">{sport.badge}</span>
                    </div>

                    <div className="detail-content">
                        <div className="detail-section">
                            <h3 className="detail-section-title">Overview</h3>
                            <div className="detail-info-grid">
                                <div className="info-item">
                                    <span className="info-label">Duration</span>
                                    <span className="info-value">{sport.duration}</span>
                                </div>
                                <div className="info-item">
                                    <span className="info-label">Age Group</span>
                                    <span className="info-value">{sport.age}</span>
                                </div>
                                <div className="info-item">
                                    <span className="info-label">Level</span>
                                    <span className="info-value">{sport.level}</span>
                                </div>
                                <div className="info-item">
                                    <span className="info-label">Class Size</span>
                                    <span className="info-value">{sport.classSize}</span>
                                </div>
                            </div>

                            <div className="description">{sport.description}</div>
                        </div>

                        <div className="detail-section">
                            <h3 className="detail-section-title">Coach</h3>
                            <div className="coach-detail">
                                <div className="coach-avatar-large">
                                    <i className="fas fa-user"></i>
                                </div>
                                <div className="coach-info">
                                    <h4>{sport.coachName}</h4>
                                    <p>{sport.coachExp}</p>
                                    <p>{sport.coachBio}</p>
                                </div>
                            </div>
                        </div>

                        <div className="detail-section">
                            <h3 className="detail-section-title">Schedule</h3>
                            <div>{sport.schedule}</div>
                        </div>

                        <div className="detail-section">
                            <h3 className="detail-section-title">Pricing</h3>
                            <div className="info-item">
                                <span className="info-label">Monthly Fee</span>
                                <span className="info-value">{sport.price}</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Registration Fee</span>
                                <span className="info-value">₹500 (one-time)</span>
                            </div>
                        </div>

                        <div className="detail-actions">
                            <button className="btn btn-outline btn-large">
                                Add to Wishlist
                            </button>
                            <button
                                className="btn btn-danger btn-large"
                                onClick={() => this.handleEnrollClick(sport.name)}
                            >
                                Enroll Now
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        // Otherwise, show sports listing
        return (
            <><Layout/>
            <div className="bodysports">
                <div className="containersports">
                    {/* Header */}
                    <div className="headersports">
                        <div className="headersports-top">
                            <div className="logosports">
                                <i className="fas fa-dumbbell"></i>
                                <span>SportsPro</span>
                            </div>
                            <div className="headersports-icons">
                                <i className="fas fa-wallet"></i>
                                <i className="fas fa-bell"></i>
                            </div>
                        </div>
                        <div className="search-bar">
                            <i className="fas fa-search" style={{color:"white"}}></i>
                            <input
                                type="text"
                                placeholder="Search for sports, coaches..."
                            />
                        </div>
                    </div>

                    {/* Filters */}
                    <div className="filters">
                        {["All Sports", "Beginner", "Intermediate", "Advanced"].map(
                            (filter) => (
                                <button
                                    key={filter}
                                    className={`filter-btn ${activeFilter === filter ? "active" : ""
                                        }`}
                                    onClick={() => this.handleFilterClick(filter)}
                                >
                                    {filter}
                                </button>
                            )
                        )}
                    </div>

                    {/* Sports List */}
                    <div className="sports-section">
                        <div className="section-title">
                            <h2>Popular Sports</h2>
                        </div>
                        <div className="sports-grid">
                            {Object.keys(sportsData).map((sportId) => {
                                const sport = sportsData[sportId];
                                return (
                                    <div className="sport-card" key={sportId}>
                                        <div
                                            className="sport-image"
                                            style={{ backgroundImage: `url(${sport.image})` }}
                                        >
                                            <span className="sport-badge">{sport.badge}</span>
                                        </div>
                                        <div className="sport-details">
                                            <h3 className="sport-name">{sport.name}</h3>
                                            <div className="sport-info">
                                                <span>
                                                    <i className="far fa-clock"></i> {sport.duration}
                                                </span>
                                                <span>
                                                    <i className="fas fa-user-friends"></i> {sport.age}
                                                </span>
                                            </div>
                                            <div className="sport-coach">
                                                <div className="coach-avatar"></div>
                                                <span>Coach: {sport.coachName}</span>
                                            </div>
                                           <div className="sport-actions">
  <span className="sport-price">{sport.price}</span>

  <div className="btn-group-custom">
    <button
      className="btn btn-outline details-btn"
      onClick={() => this.handleDetailsClick(sportId)}
    >
      Details
    </button>
    {/* <button
      className="btn btn-danger"
      onClick={() => this.handleEnrollClick(sport.name)}
    >
      Enroll
    </button> */}
  </div>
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

export default Sportslist;
