import React, { useEffect } from 'react';
import Layout from './Layout';
// import './Expenseentry.css';
import { Link } from 'react-router-dom';

function Expenseentry() {
  useEffect(() => {
    // Filter tab click (consistent class)
    const filterTabs = document.querySelectorAll('.filter-tabexpense');
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        filterTabs.forEach(t => t.classList.remove('activeexpense'));
        tab.classList.add('activeexpense');
      });
    });

    // Floating button click
    const addBtn = document.querySelector('.add-expense-btn');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        alert('Add new expense functionality would open here');
      });
    }

    // Cleanup (clone nodes to remove listeners)
    return () => {
      filterTabs.forEach(tab => {
        tab.replaceWith(tab.cloneNode(true));
      });
      if (addBtn) addBtn.replaceWith(addBtn.cloneNode(true));
    };
  }, []);

  return (
    <>
      <Layout />
      <div className="bodyexpense">
        <div className="paytm-appexpense">
          {/* Header */}
          <div className="paytm-headerexpense">

            <div className="headerexpense-left">
              
              <div className="back-btnexpense"><i className="fas fa-arrow-left"></i></div>
              <div className="header-titleexpense">Expenses</div>
            </div>

            
            
            <Link to="/expenseentry/expenseform" style={{textDecoration:"none" }}>
            <div className="header-rightexpense">
               <i className="fas fa-plus" style={{color:'white',fontSize:"28px"}}></i>
              {/* <i className="fas fa-search header-iconexpense"></i>
              <i className="fas fa-filter header-iconexpense"></i> */}
            </div>
            </Link>
          </div>

          {/* Main Content */}
          <div className="main-contentexpense">
            {/* Stats */}
            <div className="stats-sectionexpense">
              <div className="stat-cardexpense">
                <div className="stat-value income">₹85,430</div>
                <div className="stat-label">Total Income</div>
              </div>
              <div className="stat-cardexpense">
                <div className="stat-value expense">₹62,150</div>
                <div className="stat-label">Total Expenses</div>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="filter-sectionexpense">
              <div className="filter-tabexpense activeexpense">All</div>
              <div className="filter-tabexpense">This Month</div>
              <div className="filter-tabexpense">Equipment</div>
              <div className="filter-tabexpense" style={{backgroundColor:"white"}}>Facilities</div>
              <div className="filter-tabexpense">Coaches</div>
              <div className="filter-tabexpense">Events</div>
            </div>

            {/* Recent Expenses */}
            <div className="paytm-cardexpense">
              <div className="card-headerexpense">
                <span>Recent Expenses</span>
                <span className="view-all">View All</span>
              </div>
              <div className="card-bodyexpense">
                <div className="transaction-list">
                  {[
                    { icon: 'fas fa-dumbbell', title: 'Cricket Bats', date: 'Today, 10:30 AM', amount: '₹12,500', type: 'equipment' },
                    { icon: 'fas fa-user-tie', title: 'Coach Payment', date: 'Yesterday, 3:15 PM', amount: '₹8,000', type: 'coach' },
                    { icon: 'fas fa-building', title: 'Ground Maintenance', date: '15 Oct, 9:45 AM', amount: '₹5,200', type: 'facility' },
                    { icon: 'fas fa-trophy', title: 'Tournament Entry', date: '12 Oct, 2:30 PM', amount: '₹15,000', type: 'event' },
                    { icon: 'fas fa-tshirt', title: 'Team Jerseys', date: '10 Oct, 11:20 AM', amount: '₹21,450', type: 'equipment' },
                  ].map((item, index) => (
                    <div className="expense-item" key={index}>
                      <div className={`expense-icon ${item.type}`}>
                        <i className={item.icon}></i>
                      </div>
                      <div className="expense-details">
                        <div className="expense-title">{item.title}</div>
                        <div className="expense-date">{item.date}</div>
                      </div>
                      <div className="expense-amount expense">{item.amount}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Budget Overview */}
            <div className="paytm-card">
              <div className="card-headerexpense">Budget Overview</div>
              <div className="card-bodyexpense"style={{backgroundColor:"antiquewhite", borderRadius:"15px"}}>
                {[
                  { title: 'Equipment Budget', used: '₹35,000', total: '₹50,000', progress: 'progress-medium' },
                  { title: 'Coaching Staff', used: '₹42,000', total: '₹60,000', progress: 'progress-low' },
                  { title: 'Facility Maintenance', used: '₹18,500', total: '₹20,000', progress: 'progress-high' },
                ].map((item, index) => (
                  <div className="budget-item" key={index}>
                    <div className="budget-header">
                      <div className="budget-title">{item.title}</div>
                      <div className="budget-amount">{item.used} / {item.total}</div>
                    </div>
                    <div className="progress-bar">
                      <div className={`progress-fill ${item.progress}`}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Income Sources */}
            <div className="paytm-card">
              <div className="card-headerexpense">Income Sources</div>
              <div className="card-bodyexpenselow">
                {[
                  { icon: 'fas fa-user-graduate', title: 'Student Fees', date: 'Monthly Collection', amount: '₹68,200', bg: '#00b894' },
                  { icon: 'fas fa-handshake', title: 'Sponsorships', date: 'Quarterly Payment', amount: '₹12,000', bg: '#00cec9' },
                  { icon: 'fas fa-store', title: 'Merchandise Sales', date: 'This Month', amount: '₹5,230', bg: '#a29bfe' },
                ].map((item, index) => (
                  <div className="expense-item" key={index}>
                    <div className="expense-icon" style={{ background: item.bg, color: '#fff' }}>
                      <i className={item.icon}></i>
                    </div>
                    <div className="expense-details">
                      <div className="expense-title">{item.title}</div>
                      <div className="expense-date">{item.date}</div>
                    </div>
                    <div className="expense-amount income">{item.amount}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating Add Button */}
          
        </div>
      </div>
    </>
  );
}

export default Expenseentry;
