import React, { useState } from "react";
import { NewRegFormData } from "../../Models/StaffModels/NewRegModels";
import { SaveNewData } from "../../Services/staffMgntService";
import { ShowMessage } from "../../Services/ShowMessage";

const NewRegistration = () => {
  const [selectedRole, setSelectedRole] = useState("Faculty");
  const [inputError, setInputError] = useState({});
  const [formData, setFormData] = useState(NewRegFormData());

  const radioChange = (e) => setSelectedRole(e.target.value);

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error on typing
    if (inputError[name]) {
      setInputError((prev) => ({ ...prev, [name]: false }));
    }
  };

  const handleSubmit = () => {
    const {
      firstName,
      lastName,
      loginId,
      password,
      email,
      mobile,
      gender,
      maritalStatus,
      employeeId,
      dob,
      doj,
      employeeType,
      wing,
      subject,
      otherDetails,
    } = formData;

    const errors = {};

    // ===== Validation =====
    if (!firstName?.trim()) errors.firstName = true;
    if (!lastName?.trim()) errors.lastName = true;
    if (!loginId?.trim()) errors.loginId = true;
    if (!password?.trim()) errors.password = true;

    if (!email?.trim()) {
      errors.email = true;
    } else {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) errors.email = true;
    }

    if (!mobile?.trim()) {
      errors.mobile = true;
    } else {
      const mobilePattern = /^[0-9]{10}$/;
      if (!mobilePattern.test(mobile)) errors.mobile = true;
    }

    if (!gender) errors.gender = true;
    if (!maritalStatus) errors.maritalStatus = true;
    if (!employeeId?.trim()) errors.employeeId = true;
    if (!dob) errors.dob = true;
    if (!doj) errors.doj = true;
    if (!employeeType) errors.employeeType = true;

    if (selectedRole === "Faculty") {
      if (!wing) errors.wing = true;
      if (!subject) errors.subject = true;
    }

    if (!otherDetails?.trim()) errors.otherDetails = true;

    // If any error, show first error toast and mark fields
    const firstErrorField = Object.keys(errors)[0];
    if (firstErrorField) {
      ShowMessage(
        `Please enter/select ${firstErrorField}`,
        "notice",
        "top-center",
        4000,
        false
      );
      setInputError(errors);
      return;
    }

    // ===== Payload =====
    const payload = { role: selectedRole, ...formData };

    // ===== Save API Call =====
    SaveNewData(payload)
      .then((result) => {
        if (result.data && result.data.length > 0) {
          ShowMessage("Record has been successfully saved", "success");
          setInputError({});
        } else {
          ShowMessage("Record not saved", "danger");
        }
      })
      .catch((err) => {
        ShowMessage(err.response?.data || err.message, "danger");
      });
  };

  // ===== Input style helper =====
  const getInputStyle = (fieldName) => ({
    border: inputError[fieldName] ? "1px solid red" : "1px solid lightgray",
    padding: "8px",
    borderRadius: "4px",
  });

  return (
    <div className="container">
      {/* ROLE */}
      <div className="row justify-content-center mt-3">
        <div className="col-md-1 text-center">
          <input
            type="radio"
            name="role"
            value="Faculty"
            checked={selectedRole === "Faculty"}
            onChange={radioChange}
          />{" "}
          Faculty
        </div>
        <div className="col-md-1 text-center">
          <input
            type="radio"
            name="role"
            value="Staff"
            checked={selectedRole === "Staff"}
            onChange={radioChange}
          />{" "}
          Staff
        </div>
      </div>

      {/* NAME */}
      <div className="row mt-5">
        <div className="col-md-4">
          <label>First Name</label>
          <input
            style={getInputStyle("firstName")}
            className="form-control"
            name="firstName"
            value={formData.firstName}
            onChange={handleInput}
          />
        </div>
        <div className="col-md-4">
          <label>Middle Name</label>
          <input
            style={getInputStyle("middleName")}
            className="form-control"
            name="middleName"
            value={formData.middleName}
            onChange={handleInput}
          />
        </div>
        <div className="col-md-4">
          <label>Last Name</label>
          <input
            style={getInputStyle("lastName")}
            className="form-control"
            name="lastName"
            value={formData.lastName}
            onChange={handleInput}
          />
        </div>
      </div>

      {/* LOGIN INFO */}
      <div className="row mt-3">
        <div className="col-md-4">
          <label>User Login ID</label>
          <input
            style={getInputStyle("loginId")}
            className="form-control"
            name="loginId"
            value={formData.loginId}
            onChange={handleInput}
          />
        </div>
        <div className="col-md-4">
          <label>Password</label>
          <input
            style={getInputStyle("password")}
            type="password"
            className="form-control"
            name="password"
            value={formData.password}
            onChange={handleInput}
          />
        </div>
        <div className="col-md-4">
          <label>Email ID</label>
          <input
            style={getInputStyle("email")}
            className="form-control"
            name="email"
            value={formData.email}
            onChange={handleInput}
          />
        </div>
      </div>

      {/* MOBILE / GENDER / MARITAL */}
      <div className="row mt-3">
        <div className="col-md-4">
          <label>Mobile #</label>
          <input
            style={getInputStyle("mobile")}
            className="form-control"
            name="mobile"
            value={formData.mobile}
            onChange={handleInput}
          />
        </div>

        <div className="col-md-4">
          <label>Gender</label>
          <br />
          <input
            type="radio"
            name="gender"
            value="Male"
            checked={formData.gender === "Male"}
            onChange={handleInput}
          />{" "}
          Male{" "}
          <input
            type="radio"
            name="gender"
            value="Female"
            checked={formData.gender === "Female"}
            onChange={handleInput}
          />{" "}
          Female
        </div>

        <div className="col-md-4">
          <label>Marital Status</label>
          <br />
          <input
            type="radio"
            name="maritalStatus"
            value="Single"
            checked={formData.maritalStatus === "Single"}
            onChange={handleInput}
          />{" "}
          Single{" "}
          <input
            type="radio"
            name="maritalStatus"
            value="Married"
            checked={formData.maritalStatus === "Married"}
            onChange={handleInput}
          />{" "}
          Married
        </div>
      </div>

      {/* EMPLOYEE / DATES */}
      <div className="row mt-3">
        <div className="col-md-4">
          <label>Employee ID</label>
          <input
            style={getInputStyle("employeeId")}
            className="form-control"
            name="employeeId"
            value={formData.employeeId}
            onChange={handleInput}
          />
        </div>

        <div className="col-md-4">
          <label>Date of Birth</label>
          <input
            style={getInputStyle("dob")}
            type="date"
            className="form-control"
            name="dob"
            value={formData.dob}
            onChange={handleInput}
          />
        </div>

        <div className="col-md-4">
          <label>Date of Joining</label>
          <input
            style={getInputStyle("doj")}
            type="date"
            className="form-control"
            name="doj"
            value={formData.doj}
            onChange={handleInput}
          />
        </div>
      </div>

      {/* EMPLOYEE TYPE + FACULTY */}
      <div className="row mt-3">
        <div className="col-md-4">
          <label>Employee Type</label>
          <select
            style={getInputStyle("employeeType")}
            className="form-control"
            name="employeeType"
            value={formData.employeeType}
            onChange={handleInput}
          >
            <option value="">--- Select ---</option>
            <option value="General">General</option>
            <option value="Contract">Contract</option>
            <option value="Permanent">Permanent</option>
          </select>
        </div>

        {selectedRole === "Faculty" && (
          <>
            <div className="col-md-4">
              <label>Wing (for faculty)</label>
              <select
                style={getInputStyle("wing")}
                className="form-control"
                name="wing"
                value={formData.wing}
                onChange={handleInput}
              >
                <option value="">---Select---</option>
                <option value="Junior">Junior</option>
                <option value="Senior">Senior</option>
                <option value="Both">Both</option>
              </select>
            </div>

            <div className="col-md-4">
              <label>Subject (for faculty)</label>
              <select
                style={getInputStyle("subject")}
                className="form-control"
                name="subject"
                value={formData.subject}
                onChange={handleInput}
              >
                <option value="">---Select---</option>
                <option value="Math">Math</option>
                <option value="Physics">Physics</option>
              </select>
            </div>
          </>
        )}
      </div>

      {/* OTHER DETAILS */}
      <div className="row mt-3">
        <div className="col-md-12">
          <label>Other Details</label>
          <textarea
            style={getInputStyle("otherDetails")}
            className="form-control"
            name="otherDetails"
            rows="3"
            value={formData.otherDetails}
            onChange={handleInput}
          />
        </div>
      </div>

      {/* SAVE BUTTON */}
      <div className="text-center mt-4 mb-4">
        <button className="btn btn-primary" onClick={handleSubmit}>
          Save
        </button>
      </div>
    </div>
  );
};

export default NewRegistration;
