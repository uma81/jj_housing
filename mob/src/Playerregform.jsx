import React, { Component, createRef } from "react";
import Layout from "./Layout";

class Playerregform extends Component {
  constructor(props) {
    super(props);
    this.formRef = createRef();
    this.successRef = createRef();
  }

  handleSubmit = (e) => {
    e.preventDefault();

    const form = this.formRef.current;
    const successMessage = this.successRef.current;

    // Reset error messages
    form.querySelectorAll(".error-message").forEach((el) => {
      el.style.display = "none";
    });

    let isValid = true;

    // Required fields
    const requiredFields = [
      { id: "fullName", errorId: "nameError" },
      { id: "dob", errorId: "dobError" },
      { id: "gender", errorId: "genderError" },
      { id: "parentName", errorId: "parentError" },
      { id: "phone", errorId: "phoneError" },
      { id: "address", errorId: "addressError" },
      { id: "sport", errorId: "sportError" },
      { id: "emergencyContact", errorId: "emergencyError" },
    ];

    requiredFields.forEach((field) => {
      const input = form.querySelector(`#${field.id}`);
      if (!input.value.trim()) {
        form.querySelector(`#${field.errorId}`).style.display = "block";
        isValid = false;
      }
    });

    // Phone validation
    const phone = form.querySelector("#phone").value;
    if (phone && !/^\d{10}$/.test(phone)) {
      form.querySelector("#phoneError").style.display = "block";
      isValid = false;
    }

    // Email validation
    const email = form.querySelector("#email").value;
    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
      form.querySelector("#emailError").style.display = "block";
      isValid = false;
    }

    // Experience validation
    const experienceSelected = form.querySelector(
      'input[name="experience"]:checked'
    );
    if (!experienceSelected) {
      form.querySelector("#experienceError").style.display = "block";
      isValid = false;
    }

    // Terms validation
    if (!form.querySelector("#terms").checked) {
      form.querySelector("#termsError").style.display = "block";
      isValid = false;
    }

    if (isValid) {
      successMessage.style.display = "block";

      setTimeout(() => {
        form.reset();
        successMessage.style.display = "none";
      }, 3000);
    }
  };

  render() {
    return (
      <><Layout/>
      <div className="bodyplayerreg">
        <div className="containerplayerreg">
          <div className="headerplayerreg">
            <div className="logo">SPORTS ACADEMY</div>
            <div><h1>Player Registration</h1>
            <p>Join our sports training program</p>
            </div>
          </div>

          <div className="form-containerplayerreg">
            <div
              className="success-message"
              id="successMessage"
              ref={this.successRef}
              style={{ display: "none" }}
            >
              <i className="fas fa-check-circle"></i> Registration submitted
              successfully!
            </div>

            <form
              id="registrationForm"
              ref={this.formRef}
              onSubmit={this.handleSubmit}
            >
              <div className="section-title">Personal Information</div>

              <div className="form-group">
                <label htmlFor="fullName" className="required">
                  Full Name
                </label>
                <div className="input-icon">
                  <i className="fas fa-user"></i>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="error-message" id="nameError">
                  Please enter your full name
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="dob" className="required">
                    Date of Birth
                  </label>
                  <div className="input-icon">
                    <i className="fas fa-calendar-alt"></i>
                    <input type="date" id="dob" name="dob" />
                  </div>
                  <div className="error-message" id="dobError">
                    Please select your date of birth
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="gender" className="required">
                    Gender
                  </label>
                  <div className="input-icon">
                    <i className="fas fa-venus-mars"></i>
                    <select id="gender" name="gender">
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="error-message" id="genderError">
                    Please select your gender
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="parentName" className="required">
                  Parent/Guardian Name
                </label>
                <div className="input-icon">
                  <i className="fas fa-users"></i>
                  <input
                    type="text"
                    id="parentName"
                    name="parentName"
                    placeholder="Parent or guardian name"
                  />
                </div>
                <div className="error-message" id="parentError">
                  Please enter parent/guardian name
                </div>
              </div>

              <div className="section-title">Contact Details</div>

              <div className="form-group">
                <label htmlFor="phone" className="required">
                  Phone Number
                </label>
                <div className="input-icon">
                  <i className="fas fa-phone"></i>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="Enter 10-digit mobile number"
                  />
                </div>
                <div className="error-message" id="phoneError">
                  Please enter a valid 10-digit phone number
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <div className="input-icon">
                  <i className="fas fa-envelope"></i>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                  />
                </div>
                <div className="error-message" id="emailError">
                  Please enter a valid email address
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="address" className="required">
                  Address
                </label>
                <div className="input-icon">
                  <i className="fas fa-home"></i>
                  <textarea
                    id="address"
                    name="address"
                    rows="2"
                    placeholder="Enter your complete address"
                  ></textarea>
                </div>
                <div className="error-message" id="addressError">
                  Please enter your address
                </div>
              </div>

              <div className="section-title">Sports Information</div>

              <div className="form-group">
                <label htmlFor="sport" className="required">
                  Preferred Sport
                </label>
                <div className="input-icon">
                  <i className="fas fa-running"></i>
                  <select id="sport" name="sport">
                    <option value="">Select Sport</option>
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
                <div className="error-message" id="sportError">
                  Please select a sport
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="experience" className="required">
                  Playing Experience
                </label>
                <div className="radio-group">
                  <div className="radio-option">
                    <input
                      type="radio"
                      id="beginner"
                      name="experience"
                      value="beginner"
                    />
                    <label htmlFor="beginner">Beginner (0-1 years)</label>
                  </div>
                  <div className="radio-option">
                    <input
                      type="radio"
                      id="intermediate"
                      name="experience"
                      value="intermediate"
                    />
                    <label htmlFor="intermediate">
                      Intermediate (1-3 years)
                    </label>
                  </div>
                  <div className="radio-option">
                    <input
                      type="radio"
                      id="advanced"
                      name="experience"
                      value="advanced"
                    />
                    <label htmlFor="advanced">Advanced (3+ years)</label>
                  </div>
                </div>
                <div className="error-message" id="experienceError">
                  Please select your experience level
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="position">Preferred Position/Role</label>
                <div className="input-icon">
                  <i className="fas fa-user-tag"></i>
                  <input
                    type="text"
                    id="position"
                    name="position"
                    placeholder="e.g., Batsman, Goalkeeper, Point Guard"
                  />
                </div>
              </div>

              <div className="section-title">Medical Information</div>

              <div className="form-group">
                <label htmlFor="medical">Medical Conditions/Allergies</label>
                <div className="input-icon">
                  <i className="fas fa-heartbeat"></i>
                  <textarea
                    id="medical"
                    name="medical"
                    rows="2"
                    placeholder="List any medical conditions or allergies"
                  ></textarea>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="emergencyContact" className="required">
                  Emergency Contact
                </label>
                <div className="input-icon">
                  <i className="fas fa-phone-alt"></i>
                  <input
                    type="tel"
                    id="emergencyContact"
                    name="emergencyContact"
                    placeholder="Emergency contact number"
                  />
                </div>
                <div className="error-message" id="emergencyError">
                  Please enter emergency contact number
                </div>
              </div>

              <div className="form-group">
                <div className="checkbox-option">
                  <input type="checkbox" id="terms" name="terms" />
                  <label htmlFor="terms" className="required">
                    I agree to the terms and conditions
                  </label>
                </div>
                <div className="error-message" id="termsError">
                  You must agree to the terms and conditions
                </div>
              </div>

              <button type="submit" className="btn">
                <i className="fas fa-paper-plane"></i> Submit Registration
              </button>
            </form>

            <div className="form-footer">
              <p>
                Your information is secure and will not be shared with third
                parties
              </p>
            </div>
          </div>
        </div>
      </div>
      </>
    );
  }
}

export default Playerregform;
