import React, { Component } from 'react';
import Layout from './Layout';

class Newbatch extends Component {
  componentDidMount() {
    // Attach form submit event
    const batchForm = document.getElementById('batchForm');
    if (batchForm) {
      batchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        alert('Batch created successfully!');
      });
    }

    // Set min date today
    const today = new Date().toISOString().split('T')[0];
    const startDate = document.getElementById('startDate');
    const endDate = document.getElementById('endDate');

    if (startDate) {
      startDate.min = today;
      startDate.addEventListener('change', function () {
        if (endDate) endDate.min = this.value;
      });
    }
  }

  render() {
    
    return (
        <><Layout/>
      <div className="bodybatchform">
        <div className="containerbatchform">
          <div className="form-cardbatchform">
            {/* Card Header */}
            <div className="form-card-headerbatchform">
              <div>
                <h2>SPORTS ACADEMY</h2>
                <p>Create New Batch</p>
              </div>
            </div>

            {/* Card Body */}
            <div className="form-card-bodybatchform">
              <form id="batchForm">
                <h3 className="section-titlebatchform">Basic Information</h3>

                <div className="form-group">
                  <label htmlFor="batchName" className="required">
                    Batch Name
                  </label>
                  <input
                    type="text"
                    id="batchName"
                    className="form-control"
                    placeholder="e.g., Junior Cricket Batch A"
                    required
                  />
                </div>

                <div className="form-groupbatchform">
                  <label htmlFor="sport" className="required">
                    Sport
                  </label>
                  <select id="sport" className="select-control" required>
                    <option value="">Select a sport</option>
                    <option value="cricket">Cricket</option>
                    <option value="football">Football</option>
                    <option value="basketball">Basketball</option>
                    <option value="tennis">Tennis</option>
                    <option value="badminton">Badminton</option>
                    <option value="swimming">Swimming</option>
                    <option value="athletics">Athletics</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-groupbatchform">
                  <label htmlFor="coach" className="required">
                    Coach / Trainer
                  </label>
                  <select id="coach" className="select-control" required>
                    <option value="">Select a coach</option>
                    <option value="coach1">
                      Rajesh Kumar (Cricket Specialist)
                    </option>
                    <option value="coach2">Priya Singh (Football Coach)</option>
                    <option value="coach3">Amit Sharma (Tennis Pro)</option>
                    <option value="coach4">
                      Sneha Patel (Swimming Instructor)
                    </option>
                  </select>
                </div>

                <div className="form-groupbatchform">
                  <label htmlFor="ageGroup" className="required">
                    Age Group
                  </label>
                  <select id="ageGroup" className="select-control" required>
                    <option value="">Select age group</option>
                    <option value="5-8">5-8 years</option>
                    <option value="9-12">9-12 years</option>
                    <option value="13-16">13-16 years</option>
                    <option value="17-20">17-20 years</option>
                    <option value="adult">Adult (21+)</option>
                  </select>
                </div>

                <h3 className="section-titlebatchform">Schedule & Timing</h3>

                <div className="form-groupbatchform">
                  <label className="required">Training Days</label>
                  <div className="days-containerbatchform">
                    <label className="day-checkboxbatchform">
                      <input type="checkbox" value="monday" /> Monday
                    </label>
                    <label className="day-checkboxbatchform">
                      <input type="checkbox" value="tuesday" /> Tuesday
                    </label>
                    <label className="day-checkboxbatchform">
                      <input type="checkbox" value="wednesday" /> Wednesday
                    </label>
                    <label className="day-checkboxbatchform">
                      <input type="checkbox" value="thursday" /> Thursday
                    </label>
                    <label className="day-checkboxbatchform">
                      <input type="checkbox" value="friday" /> Friday
                    </label>
                    <label className="day-checkboxbatchform">
                      <input type="checkbox" value="saturday" /> Saturday
                    </label>
                    <label className="day-checkboxbatchform">
                      <input type="checkbox" value="sunday" /> Sunday
                    </label>
                  </div>
                </div>

                <div className="form-groupbatchform">
                  <label htmlFor="startTime" className="required">
                    Start Time
                  </label>
                  <input
                    type="time"
                    id="startTime"
                    className="form-control"
                    required
                  />
                </div>

                <div className="form-groupbatchform">
                  <label htmlFor="endTime" className="required">
                    End Time
                  </label>
                  <input
                    type="time"
                    id="endTime"
                    className="form-control"
                    required
                  />
                </div>

                <div className="form-groupbatchform">
                  <label htmlFor="startDate" className="required">
                    Batch Start Date
                  </label>
                  <input
                    type="date"
                    id="startDate"
                    className="form-control"
                    required
                  />
                </div>

                <div className="form-groupbatchform">
                  <label htmlFor="endDate">Batch End Date (Optional)</label>
                  <input type="date" id="endDate" className="form-control" />
                </div>

                <h3 className="section-titlebatchform">
                  Batch Capacity & Fees
                </h3>

                <div className="form-groupbatchform">
                  <label htmlFor="maxStudents" className="required">
                    Maximum Students
                  </label>
                  <input
                    type="number"
                    id="maxStudents"
                    className="form-control"
                    min="1"
                    max="50"
                    defaultValue="20"
                    required
                  />
                </div>

                <div className="form-groupbatchform">
                  <label htmlFor="monthlyFee" className="required">
                    Monthly Fee (₹)
                  </label>
                  <input
                    type="number"
                    id="monthlyFee"
                    className="form-control"
                    placeholder="2000"
                    required
                  />
                </div>

                <div className="form-groupbatchform">
                  <label htmlFor="registrationFee">Registration Fee (₹)</label>
                  <input
                    type="number"
                    id="registrationFee"
                    className="form-control"
                    placeholder="500"
                  />
                </div>

                <h3 className="section-titlebatchform">Additional Information</h3>

                <div className="form-groupbatchform">
                  <label htmlFor="facility">Training Facility</label>
                  <select id="facility" className="select-control">
                    <option value="">Select facility</option>
                    <option value="main">Main Ground</option>
                    <option value="indoor">Indoor Stadium</option>
                    <option value="pool">Swimming Pool</option>
                    <option value="court1">Court 1</option>
                    <option value="court2">Court 2</option>
                  </select>
                </div>

                <div className="form-groupbatchform">
                  <label htmlFor="description">Batch Description</label>
                  <textarea
                    id="description"
                    className="form-control"
                    rows="3"
                  ></textarea>
                </div>

                <div className="form-groupbatchform">
                  <label>
                    <input type="checkbox" defaultChecked /> Mark this batch as
                    active
                  </label>
                </div>

                <button type="submit" className="btn btn-primary">
                  Create Batch
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      </>
    );
  }
}

export default Newbatch;
