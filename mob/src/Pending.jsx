import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "./Layout";

function Pending() {
  
  return (
    <div>
        <Layout/>
      {/* 
                  <!-- Overlay --> */}
      <div class="overlay1o" id="overlay"></div>
      {/* 
                  <!-- Main Content --> */}
      <div class="main-content1p">
        {/* <!-- Wallet Card --> */}
        <div class="wallet-card1p">
          <div><strong>Total Pending Fees</strong></div>
          <div class="wallet-balance">₹1,24,500</div>
          <div class="wallet-actions">
            <div class="wallet-action">
              <i class="fas fa-plus"></i>
              <div>Players</div>
            </div>
            <div class="wallet-action">
              <i class="fas fa-exchange-alt"></i>
              <div>Coach</div>
            </div>
            <div class="wallet-action">
              
              <i class="fas fa-rupee-sign"></i>
              <div>Pending Fee</div>
             
            </div>
          </div>
        </div>

        {/* <!-- Services Grid --> */}
        <h3 class="section-title">Pending Fee Details</h3>
        <div class="coachcardp">
          <div class="coach-namep">Coach Rajesh Kumar (Badminton)</div>
          <div class="coach-contactp">+91 9989776655</div>
          <div class="payment-section">
            <div class="payment-rowp"><span>Paid Date</span><span>15 Apr 2024</span></div>
            <div class="payment-rowp"><span>Next Expiry</span><span>14 May 2024</span></div>
          </div>
          <div class="payment-section">
            <div class="payment-rowp"><span>Total Payment</span><span>₹4,500</span></div>
            <div class="payment-rowp"><span>GST</span><span>₹810</span></div>
            <div class="payment-rowp"><span>Platform Fee</span><span>₹90</span></div>
            <div class="payment-rowp grand-totalp"><span>Grand Total</span><span>₹5,400</span></div>
          </div>
        </div>
        <div class="coachcardp">
          <div class="coach-namep">Coach Rajesh Kumar (Badminton)</div>
          <div class="coach-contactp">+91 9989776655</div>
          <div class="payment-section">
            <div class="payment-rowp"><span>Paid Date</span><span>15 Apr 2024</span></div>
            <div class="payment-rowp"><span>Next Expiry</span><span>14 May 2024</span></div>
          </div>
          <div class="payment-section">
            <div class="payment-rowp"><span>Total Payment</span><span>₹4,500</span></div>
            <div class="payment-rowp"><span>GST</span><span>₹810</span></div>
            <div class="payment-rowp"><span>Platform Fee</span><span>₹90</span></div>
            <div class="payment-rowp grand-totalp"><span>Grand Total</span><span>₹5,400</span></div>
          </div>
        </div>

        <div class="coachcardp">
          <div class="coach-namep">Coach Karthick Kumar (Tennis)</div>
          <div class="coach-contactp">+91 9989776655</div>
          <div class="payment-section">
            <div class="payment-rowp"><span>Paid Date</span><span>15 Apr 2024</span></div>
            <div class="payment-rowp"><span>Next Expiry</span><span>14 May 2024</span></div>
          </div>
          <div class="payment-section">
            <div class="payment-rowp"><span>Total Payment</span><span>₹4,500</span></div>
            <div class="payment-rowp"><span>GST</span><span>₹810</span></div>
            <div class="payment-rowp"><span>Platform Fee</span><span>₹90</span></div>
            <div class="payment-rowp grand-totalp"><span>Grand Total</span><span>₹5,400</span></div>
          </div>
        </div>
        <div class="coachcardp">
          <div class="coach-namep">Coach Aswin (Foot Ball)</div>
          <div class="coach-contactp">+91 9989776655</div>
          <div class="payment-section">
            <div class="payment-rowp"><span>Paid Date</span><span>15 Apr 2024</span></div>
            <div class="payment-rowp"><span>Next Expiry</span><span>14 May 2024</span></div>
          </div>
          <div class="payment-section">
            <div class="payment-rowp"><span>Total Payment</span><span>₹4,500</span></div>
            <div class="payment-rowp"><span>GST</span><span>₹810</span></div>
            <div class="payment-rowp"><span>Platform Fee</span><span>₹90</span></div>
            <div class="payment-rowp grand-totalp"><span>Grand Total</span><span>₹5,400</span></div>
          </div>
        </div>



        {/* <!-- Promo Banner -->
                    <!-- <h3 class="section-title">Offers For You</h3> -->
                    <!-- <div class="promo-banner">
                      <img src="https://via.placeholder.com/500x200/203F9C/FFFFFF?text=Special+Offer+20%25+Cashback"
                        alt="Promo Offer">
                        <div class="promo-content">
                          <div class="promo-title">

                          </div>

                        </div>
                        <div class="promo-desc">Get 20% cashback on your first electricity bill payment this month.</div>
                    </div> --> */}
        {/* <!-- jaecko card -->

                    <!-- Card Table View --> */}
        {/* <!-- <div class="table-view" id="card-view">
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
                    </div> --> */}



      </div>






      
    </div>



  )
}

export default Pending
