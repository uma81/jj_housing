
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "./Layout";

function Dashboad() {
   
    return (
        <div>
            <Layout/>
           
            {/* <!-- Overlay --> */}
            <div class="overlay" id="overlay"></div>

            {/* <!-- Main Content --> */}
            <div class="main-content">
                {/* <!-- Wallet Card --> */}
                <div class="wallet-card">
                    <div class="wallet-title">Total Revenue</div>
                    <div class="wallet-balance">₹11,12,548.00</div>
                    <div class="wallet-actions">
                        <div class="wallet-action">
                            <i class="fas fa-plus"></i>
                            <div>Total Sports</div>
                        </div>
                        <div class="wallet-action">
                            <i class="fas fa-exchange-alt"></i>
                            <div>Total Coach</div>
                        </div>
                        <div class="wallet-action">
                            <i class="fas fa-rupee-sign"></i>
                            <div>Total Players</div>
                        </div>
                    </div>
                </div>
                {/* 
        <!-- Services Grid --> */}
                <h3 class="section-title">Services</h3>
                <div class="services-grid">
                    <div class="service-item">
                        <Link to="/paymentlist" >
                            <i class="fas fa-mobile-alt"></i>
                            <span>Fees </span></Link>
                    </div>
                    <div class="service-item">
                        <Link to="/attendance" >
                            <i class="fas fa-bolt"></i>
                        <span>Attendance</span>
                        </Link>
                    </div>
                    <div class="service-item">
                        <Link to="/playerslist" >
                        <i class="fas fa-tv"></i>
                        <span>Players</span></Link>
                    </div>
                    <div class="service-item">
                        <Link to="/coachlist" >
                        <i class="fas fa-train"></i>
                        <span>Coach </span></Link>
                    </div>
                    <div class="service-item">
                        <Link to="/sportslist">
                        <i class="fas fa-film"></i>
                        <span>Sports</span></Link>
                    </div>
                    <div class="service-item">
                        <Link to="/batchlist">
                        <i class="fas fa-plane"></i>
                        <span>Batch</span></Link>
                    </div>
                    <div class="service-item">
                        <Link to="/packagelist">
                        <i class="fas fa-shopping-cart"></i>
                        <span>Package</span></Link>
                    </div>
                    <div class="service-item">
                        <Link to="/expenseentry">
                        <i class="fas fa-ellipsis-h"></i>
                        <span>Expenses</span></Link>
                    </div>
                </div>

                {/* <!-- Promo Banner --> */}
                <h3 class="section-title">Reports</h3>
                {/* <div class="promo-banner">
            <img src="https://via.placeholder.com/500x200/203F9C/FFFFFF?text=Special+Offer+20%25+Cashback"
                alt="Promo Offer"/>
            <div class="promo-content">
                <div class="promo-title">

                </div>

            </div>
            <div class="promo-desc">Get 20% cashback on your first electricity bill payment this month.</div>
        </div>  */}
                {/* <!-- jaecko card -->

        <!-- Card Table View --> */}
                <div class="table-view" id="card-view">
                    <div class="card-table">
                        <div class="card-table-item">
                            <div class="card-table-header">January 2025</div>
                            <div class="card-table-content">
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Sports Registered</span>
                                    <span class="card-table-value">23</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Coaches Registered</span>
                                    <span class="card-table-value">10</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Players Registered</span>
                                    <span class="card-table-value">75</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Pending Subsription Payments</span>
                                    <span class="card-table-value">₹5000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Received Subscription Payments</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Sports Payment Received</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>
                            </div>
                        </div>

                        <div class="card-table-item">
                            <div class="card-table-header">February 2025</div>
                            <div class="card-table-content">
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Sports Registered</span>
                                    <span class="card-table-value">23</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Coaches Registered</span>
                                    <span class="card-table-value">10</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Players Registered</span>
                                    <span class="card-table-value">75</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Pending Subsription Payments</span>
                                    <span class="card-table-value">₹5000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Received Subscription Payments</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Sports Payment Received</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>
                            </div>


                        </div>
                        <div class="card-table-item">
                            <div class="card-table-header">March 2025</div>
                            <div class="card-table-content">
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Sports Registered</span>
                                    <span class="card-table-value">23</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Coaches Registered</span>
                                    <span class="card-table-value">10</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Players Registered</span>
                                    <span class="card-table-value">75</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Pending Subsription Payments</span>
                                    <span class="card-table-value">₹5000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Received Subscription Payments</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Sports Payment Received</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>
                            </div>


                        </div>
                        <div class="card-table-item">
                            <div class="card-table-header">April 2025</div>
                            <div class="card-table-content">
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Sports Registered</span>
                                    <span class="card-table-value">23</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Coaches Registered</span>
                                    <span class="card-table-value">10</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Players Registered</span>
                                    <span class="card-table-value">75</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Pending Subsription Payments</span>
                                    <span class="card-table-value">₹5000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Received Subscription Payments</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Sports Payment Received</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>

                            </div>


                        </div>
                        <div class="card-table-item">
                            <div class="card-table-header">May 2025</div>
                            <div class="card-table-content">
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Sports Registered</span>
                                    <span class="card-table-value">23</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Coaches Registered</span>
                                    <span class="card-table-value">10</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Players Registered</span>
                                    <span class="card-table-value">75</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Pending Subsription Payments</span>
                                    <span class="card-table-value">₹5000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Received Subscription Payments</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Sports Payment Received</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>
                            </div>


                        </div>
                        <div class="card-table-item">
                            <div class="card-table-header">June 2025</div>
                            <div class="card-table-content">
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Sports Registered</span>
                                    <span class="card-table-value">23</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Coaches Registered</span>
                                    <span class="card-table-value">10</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Players Registered</span>
                                    <span class="card-table-value">75</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Pending Subsription Payments</span>
                                    <span class="card-table-value">₹5000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Received Subscription Payments</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Sports Payment Received</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>

                            </div>


                        </div>
                        <div class="card-table-item">
                            <div class="card-table-header">July 2025</div>
                            <div class="card-table-content">
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Sports Registered</span>
                                    <span class="card-table-value">23</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Coaches Registered</span>
                                    <span class="card-table-value">10</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Players Registered</span>
                                    <span class="card-table-value">75</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Pending Subsription Payments</span>
                                    <span class="card-table-value">₹5000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Received Subscription Payments</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Sports Payment Received</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>

                            </div>


                        </div>
                        <div class="card-table-item">
                            <div class="card-table-header">August 2025</div>
                            <div class="card-table-content">
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Sports Registered</span>
                                    <span class="card-table-value">23</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Coaches Registered</span>
                                    <span class="card-table-value">10</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Players Registered</span>
                                    <span class="card-table-value">75</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Pending Subsription Payments</span>
                                    <span class="card-table-value">₹5000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Received Subscription Payments</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Sports Payment Received</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>

                            </div>


                        </div>
                        <div class="card-table-item">
                            <div class="card-table-header">September 2025</div>
                            <div class="card-table-content">
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Sports Registered</span>
                                    <span class="card-table-value">23</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Coaches Registered</span>
                                    <span class="card-table-value">10</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Players Registered</span>
                                    <span class="card-table-value">75</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Pending Subsription Payments</span>
                                    <span class="card-table-value">₹5000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Received Subscription Payments</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Sports Payment Received</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>
                            </div>


                        </div>
                        <div class="card-table-item">
                            <div class="card-table-header">October 2025</div>
                            <div class="card-table-content">
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Sports Registered</span>
                                    <span class="card-table-value">23</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Coaches Registered</span>
                                    <span class="card-table-value">10</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Players Registered</span>
                                    <span class="card-table-value">75</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Pending Subsription Payments</span>
                                    <span class="card-table-value">₹5000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Received Subscription Payments</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Sports Payment Received</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>
                            </div>


                        </div>
                        <div class="card-table-item">
                            <div class="card-table-header">November 2025</div>
                            <div class="card-table-content">
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Sports Registered</span>
                                    <span class="card-table-value">23</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Coaches Registered</span>
                                    <span class="card-table-value">10</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Players Registered</span>
                                    <span class="card-table-value">75</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Pending Subsription Payments</span>
                                    <span class="card-table-value">₹5000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Received Subscription Payments</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Sports Payment Received</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>
                            </div>


                        </div>
                        <div class="card-table-item">
                            <div class="card-table-header">December 2025</div>
                            <div class="card-table-content">
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Sports Registered</span>
                                    <span class="card-table-value">23</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Coaches Registered</span>
                                    <span class="card-table-value">10</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Total Players Registered</span>
                                    <span class="card-table-value">75</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Pending Subsription Payments</span>
                                    <span class="card-table-value">₹5000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Received Subscription Payments</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>
                                <div class="card-table-cell">
                                    <span class="card-table-label">Sports Payment Received</span>
                                    <span class="card-table-value">₹15000</span>
                                </div>
                            </div>


                        </div>



                    </div>
                </div>



            </div>





            {/* <!-- Another Promo Banner --> */}



        </div>


    )
}

export default Dashboad
