import React, { Component } from 'react';

class Expenseform extends Component {
  componentDidMount() {
    // Set today's date as default
    const expenseDate = document.getElementById('expenseDate');
    if (expenseDate) expenseDate.valueAsDate = new Date();

    // Category selection
    const categoryItems = document.querySelectorAll('.category-item');
    const categoryInput = document.getElementById('expenseCategory');

    categoryItems.forEach(item => {
      item.addEventListener('click', () => {
        categoryItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        categoryInput.value = item.getAttribute('data-category');
      });
    });

    // File upload
    const receiptUpload = document.getElementById('receiptUpload');
    const receiptFile = document.getElementById('receiptFile');

    if (receiptUpload && receiptFile) {
      receiptUpload.addEventListener('click', () => {
        receiptFile.click();
      });

      receiptFile.addEventListener('change', () => {
        if (receiptFile.files.length > 0) {
          receiptUpload.innerHTML = `
            <div class="file-upload-icon">✅</div>
            <div class="file-upload-text">${receiptFile.files[0].name}</div>
          `;
        }
      });
    }

    // Form submission
    const expenseForm = document.getElementById('expenseForm');
    if (expenseForm) {
      expenseForm.addEventListener('submit', function (e) {
        e.preventDefault();

        if (!categoryInput.value) {
          alert('Please select a category');
          return;
        }

        alert('Expense added successfully!');
        this.reset();

        // Reset category selection
        categoryItems.forEach(i => i.classList.remove('active'));
        categoryInput.value = '';

        // Reset file upload
        receiptFile.value = '';
        receiptUpload.innerHTML = `
          <div class="file-upload-icon">📎</div>
          <div class="file-upload-text">Tap to upload receipt image</div>
        `;

        // Reset date to today
        document.getElementById('expenseDate').valueAsDate = new Date();
      });
    }
  }

  render() {
    return (
      <div className="bodyexp-form">
        <div className="containerexp-form">
          <div className="headerexp-form">
            <a href="#" className="back-btn">←</a>
            <h1>Add New Expense</h1>
          </div>

          <div className="form-containerexp-form">
            <form id="expenseForm">
              <div className="form-groupexp-form">
                <label htmlFor="expenseType">Expense Type</label>
                <div className="select-wrapper">
                  <select id="expenseType" className="form-controlexp-form" required>
                    <option value="">Select Expense Type</option>
                    <option value="equipment">Equipment Purchase</option>
                    <option value="coaching">Coach Payment</option>
                    <option value="facility">Facility Maintenance</option>
                    <option value="tournament">Tournament Entry</option>
                    <option value="uniforms">Team Uniforms</option>
                    <option value="travel">Travel & Accommodation</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-groupexp-form">
                <label htmlFor="expenseTitle">Expense Title</label>
                <input type="text" id="expenseTitle" className="form-controlexp-form" placeholder="e.g., Cricket Bats, Coach Payment" required />
              </div>

              <div className="form-groupexp-form">
                <label htmlFor="expenseAmount">Amount (₹)</label>
                <input type="number" id="expenseAmount" className="form-controlexp-form" placeholder="Enter amount" min="0" step="0.01" required />
              </div>

              <div className="form-groupexp-form">
                <label htmlFor="expenseDate">Date</label>
                <input type="date" id="expenseDate" className="form-controlexp-form" required />
              </div>

              <div className="form-groupexp-form">
                <label htmlFor="expenseCategory">Category</label>
                <div className="expense-categories">
                  <div className="category-item" data-category="equipment">
                    <div className="category-icon">⚽</div>
                    <div className="category-name">Event Management</div>
                  </div>
                  <div className="category-item" data-category="coaching">
                    <div className="category-icon">👨‍🏫</div>
                    <div className="category-name">Technology software</div>
                  </div>
                  <div className="category-item" data-category="facility">
                    <div className="category-icon">🏟️</div>
                    <div className="category-name">Travel and Accomodation</div>
                  </div>
                  <div className="category-item" data-category="tournament">
                    <div className="category-icon">🏆</div>
                    <div className="category-name">Insurance</div>
                  </div>
                  <div className="category-item" data-category="uniforms">
                    <div className="category-icon">👕</div>
                    <div className="category-name">Medical & Physiotherapy</div>
                  </div>
                  <div className="category-item" data-category="other">
                    <div className="category-icon">📋</div>
                    <div className="category-name">Other</div>
                  </div>
                </div>
                <input type="hidden" id="expenseCategory" required />
              </div>

              <div className="form-group">
                <label htmlFor="expenseDescription">Description (Optional)</label>
                <textarea id="expenseDescription" className="form-controlexp-form" rows="3" placeholder="Add any additional details about this expense"></textarea>
              </div>

              <div className="form-group">
                <label>Receipt Upload (Optional)</label>
                <div className="file-upload" id="receiptUpload">
                  <div className="file-upload-icon">📎</div>
                  <div className="file-upload-text">Tap to upload receipt image</div>
                </div>
                <input type="file" id="receiptFile" accept="image/*" style={{ display: 'none' }} />
              </div>

              <button type="submit" className="btn">Add Expense</button>
            </form>

            <div className="recent-expenses">
              <h3>Recent Expenses</h3>
              <div className="expense-item">
                <div className="expense-details">
                  <div className="expense-title">Cricket Bats</div>
                  <div className="expense-date">Today, 10:30 AM</div>
                </div>
                <div className="expense-amount">₹12,500</div>
              </div>
              <div className="expense-item">
                <div className="expense-details">
                  <div className="expense-title">Coach Payment</div>
                  <div className="expense-date">Yesterday, 3:15 PM</div>
                </div>
                <div className="expense-amount">₹8,000</div>
              </div>
              <div className="expense-item">
                <div className="expense-details">
                  <div className="expense-title">Ground Maintenance</div>
                  <div className="expense-date">15 Oct, 9:45 AM</div>
                </div>
                <div className="expense-amount">₹5,200</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Expenseform;
