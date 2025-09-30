import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
//import Pending from "./Pending";

function Layout() {
    // hook function start
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [balance, setBalance] = useState(124500); // initial balance

    // Simulate wallet balance update every 60s
    useEffect(() => {
        const interval = setInterval(() => {
            setBalance((prevBalance) => prevBalance + 0.01);
        }, 60000);

        return () => clearInterval(interval); // cleanup when unmounted
    }, []);
    //   hook functionend
    return (
        <div>
            {/* <!-- Header --> */}
            <div class="header1">
                <div class="header-content">
                    <div class="hamburger-menu1" id="hamburger-menu" onClick={() => setIsSidebarOpen(true)}
                        style={{ cursor: "pointer" }}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                    <div class="logo1">
                        <span>
                            <div class="logo1">
                                <a href="/academy/dashboard" data-discover="true"><img class="main-logo" alt="Logo"
                                    src="/assets/images/logo.png" /></a>

                            </div>
                        </span>
                    </div>
                    <div class="header-icons">
                        <i class="fas fa-search"></i>
                        <i class="fas fa-qrcode"></i>
                    </div>
                </div>
            </div>

            {/* <!-- Sidebar Menu --> */}
            <div className={`sidebar1 ${isSidebarOpen ? "open" : ""}`} id="sidebar1">
                <div class="sidebar-header1">
                    <button onClick={() => setIsSidebarOpen(false)}
                        className="p-2" >
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="sidebar1-menu">
                    <Link to="/" class="sidebar-menu-item">
                        <i class="fas fa-home"></i>
                        <span>Home</span>
                    </Link>
                    <Link to="/paymentlist" class="sidebar-menu-item">
                        <i class="fas fa-wallet"></i>
                        <span>Fees</span>
                    </Link>
                    <Link to="/attendance" class="sidebar-menu-item">
                        <i class="fas fa-money-bill-wave"></i>
                        <span>Attendance</span>
                    </Link>
                    <Link to="/playerslist" class="sidebar-menu-item">
                        <i class="fas fa-mobile-alt"></i>
                        <span>Players</span>
                    </Link>
                    <Link to="/sportslist" class="sidebar-menu-item">
                        <i class="fas fa-ticket-alt"></i>
                        <span>Sports</span>
                    </Link>
                    <Link to="/coachlist" class="sidebar-menu-item">
                        <i class="fas fa-gift"></i>
                        <span>Coach</span>
                    </Link>
                    <Link to="/batchlist" class="sidebar-menu-item">
                        <i class="fas fa-bell"></i>
                        <span>Batch</span>
                    </Link>
                    <Link to="/packagelist" class="sidebar-menu-item">
                        <i class="fas fa-cog"></i>
                        <span>Package</span>
                    </Link>
                    <Link to="/expenseentry" class="sidebar-menu-item">
                        <i class="fas fa-question-circle"></i>
                        <span>Expense</span>
                    </Link>
                    <a href="#" class="sidebar-menu-item">
                        <i class="fas fa-sign-out-alt"></i>
                        <span>Logout</span>
                    </a>
                </div>
            </div>
           




            <div class="footer-nav">
                <a href="#" class="nav-item active">
                    <i class="fas fa-home"></i>
                    <span>Home</span>
                </a>
                <a href="#" class="nav-item">
                    <i class="fas fa-compass"></i>
                    <span>Explore</span>
                </a>
                <a href="#" class="nav-item">
                    <i class="fas fa-qrcode"></i>
                    <span>Scan</span>
                </a>
                <a href="#" class="nav-item">
                    <i class="fas fa-bell"></i>
                    <span>Notifications</span>
                </a>
                <a href="#" class="nav-item">
                    <i class="fas fa-user"></i>
                    <span>Profile</span>
                </a>
            </div>
        </div>



    )
}

export default Layout
