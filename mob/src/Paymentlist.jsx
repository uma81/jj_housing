import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "./Layout";
import Dummy from "./Playerslist";
//import Pending from "./Pending";

function Paymentlist() {
    
 
  return (
    <div>
     <Layout/>
         {/* 
                  <!-- Main Content --> */}
      <div class="main-content1">
        {/* <!-- Wallet Card --> */}
        <div class="wallet-card1">
          <div><strong>Total Fee Paid</strong></div>
          <div class="wallet1-balance">₹1,24,500</div>
          <div class="wallet1-actions">
            <div class="wallet1-action">
              <i class="fas fa-plus"></i>
              <div>Players</div>
            </div>
            <div class="wallet1-action">
              <i class="fas fa-exchange-alt"></i>
              <div>Coach</div>
            </div>
            <Link to="/paymentlist/pending" style={{textDecoration:"none",color:"inherit"}}>
            <div class="wallet1-action" >
              
              <i class="fas fa-rupee-sign"></i>
              <div>Pending Fee</div>
             
            </div>
             </Link>
          </div>
        </div>

        {/* <!-- Services Grid --> */}
        <h3 class="section-title">Payment Details</h3>
        <div class="coach-card1">
          <div class="coach-name1">Coach Rajesh Kumar (Badminton)</div>
          <div class="coach-contact1">+91 9989776655</div>
          <div class="payment-section1">
            <div class="payment-row1"><span>Paid Date</span><span>15 Apr 2024</span></div>
            <div class="payment-row1"><span>Next Expiry</span><span>14 May 2024</span></div>
          </div>
          <div class="payment-section1">
            <div class="payment-row1"><span>Total Payment</span><span>₹4,500</span></div>
            <div class="payment-row1"><span>GST</span><span>₹810</span></div>
            <div class="payment-row1"><span>Platform Fee</span><span>₹90</span></div>
            <div class="payment-row1 grand-total1"><span>Grand Total</span><span>₹5,400</span></div>
          </div>
        </div>
        <div class="coach-card1">
          <div class="coach-name1">Coach Rajesh Kumar (Badminton)</div>
          <div class="coach-contact1">+91 9989776655</div>
          <div class="payment-section1">
            <div class="payment-row1"><span>Paid Date</span><span>15 Apr 2024</span></div>
            <div class="payment-row1"><span>Next Expiry</span><span>14 May 2024</span></div>
          </div>
          <div class="payment-section">
            <div class="payment-row"><span>Total Payment</span><span>₹4,500</span></div>
            <div class="payment-row"><span>GST</span><span>₹810</span></div>
            <div class="payment-row"><span>Platform Fee</span><span>₹90</span></div>
            <div class="payment-row1 grand-total1"><span>Grand Total</span><span>₹5,400</span></div>
          </div>
        </div>

        <div class="coach-card1">
          <div class="coach-name1">Coach Karthick Kumar (Tennis)</div>
          <div class="coach-contact1">+91 9989776655</div>
          <div class="payment-section1">
            <div class="payment-row1"><span>Paid Date</span><span>15 Apr 2024</span></div>
            <div class="payment-row1"><span>Next Expiry</span><span>14 May 2024</span></div>
          </div>
          <div class="payment-section1">
            <div class="payment-row1"><span>Total Payment</span><span>₹4,500</span></div>
            <div class="payment-row1"><span>GST</span><span>₹810</span></div>
            <div class="payment-row1"><span>Platform Fee</span><span>₹90</span></div>
            <div class="payment-row1 grand-total1"><span>Grand Total</span><span>₹5,400</span></div>
          </div>
        </div>
        <div class="coach-card1">
          <div class="coach-name1">Coach Aswin (Foot Ball)</div>
          <div class="coach-contact1">+91 9989776655</div>
          <div class="payment-section1">
            <div class="payment-row1"><span>Paid Date</span><span>15 Apr 2024</span></div>
            <div class="payment-row1"><span>Next Expiry</span><span>14 May 2024</span></div>
          </div>
          <div class="payment-section1">
            <div class="payment-row1"><span>Total Payment</span><span>₹4,500</span></div>
            <div class="payment-row1"><span>GST</span><span>₹810</span></div>
            <div class="payment-row1"><span>Platform Fee</span><span>₹90</span></div>
            <div class="payment-row1 grand-total1"><span>Grand Total</span><span>₹5,400</span></div>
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

export default Paymentlist
