import React, { useEffect, useState } from "react";
import {
  getStaffList,
  getFacultyList,
  getMemSearchType,
  editMemberDetails,
  UpdateMemDetails,
} from "../../Services/staffMgntService";
import { ShowMessage } from "../../Services/ShowMessage";
import { NewRegFormData } from "../../Models/StaffModels/NewRegModels";
import "./EditRegistration.css";

const EditRegistration = () => {
  const [StaffList, setStaffList] = useState([]);
  const [FacultyList, setFacultyList] = useState([]);
  const [MemList, setMemList] = useState([]);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [inputError, setInputError] = useState({});

  const [formData, setFormData] = useState({
    searchType: "",
    staff: "",
    faculty: "",
    ...NewRegFormData(),
  });

  /* ===================== LOAD DROPDOWNS ===================== */
  useEffect(() => {
    getStaffList().then((res) => setStaffList(res.data || []));
    getFacultyList().then((res) => setFacultyList(res.data || []));
  }, []);

  /* ===================== COMMON HANDLERS ===================== */
  const staffChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormData((prev) => ({
      ...prev,
      faculty: "",
      searchType: "",
    }));
    setMemList([]);
  };

  const facultyChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormData((prev) => ({
      ...prev,
      staff: "",
      searchType: "",
    }));
    setMemList([]);
  };

  const textChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (inputError[name]) {
      setInputError((prev) => ({ ...prev, [name]: false }));
    }
  };

  const handleKeyDown = (e) => {
    // selected dropdown reset
    setFormData((prev) => ({
      ...prev,
      faculty: "",
      staff: "",
    }));
    setMemList([]);
    // Enter par search
    if (e.key === "Enter") {
      GetSearchType();
    }
  };

  /* ===================== SEARCH ===================== */
  const GetSearchType = () => {
    if (!formData.searchType && !formData.staff && !formData.faculty) {
      ShowMessage("Select any one field", "warning");
      return;
    }

    getMemSearchType(formData)
      .then((res) => {
        if (res.data?.length) {
          setMemList(res.data);
        } else {
          setMemList([]);
          ShowMessage("No records found", "warning");
        }
      })
      .catch(() => ShowMessage("Something went wrong", "danger"));
  };

  /* ===================== MODAL CONTROL ===================== */
  const openModal = () => {
    setIsEditModalOpen(true);
    setTimeout(() => setShowModal(true), 10);
  };

  const closeModal = () => {
    setShowModal(false);
    setTimeout(() => setIsEditModalOpen(false), 300);
  };

  /* ===================== EDIT ===================== */
  const EditMember = (user_id) => {
    editMemberDetails(user_id)
      .then((res) => {
        if (res.data?.length) {
          setFormData((prev) => ({ ...prev, ...res.data[0] }));
          openModal();
        } else {
          ShowMessage("No records found", "warning");
        }
      })
      .catch(() => ShowMessage("Something went wrong", "danger"));
  };

  /* ===================== SAVE ===================== */
  const handleSubmit = () => {
    const errors = {};
    const requiredFields = [
      "firstName",
      "lastName",
      "loginId",
      "email",
      "mobile",
      "gender",
      "maritalStatus",
      "employeeId",
      "dob",
      "doj",
      "employeeType",
      "otherDetails",
    ];

    // validate required fields
    requiredFields.forEach((f) => {
      if (!formData[f]) errors[f] = true;
    });

    // Faculty-specific validation
    if (formData.role === "Faculty") {
      if (!formData.wing) errors.wing = true;
      if (!formData.subject) errors.subject = true;
    }

    // Stop if errors
    if (Object.keys(errors).length) {
      setInputError(errors);
      ShowMessage("Please fill all required fields", "notice");
      return;
    }

    // Prepare payload for backend
    const payload = {
      ...formData,
      wing: formData.wing || "",
      subject: formData.subject || "",
      searchType: formData.searchType || "",
      staff: formData.staff || "",
      faculty: formData.faculty || "",
      dob: formData.dob || "", // send null if empty
      doj: formData.doj || "", // send null if empty
    };

    UpdateMemDetails(payload)
      .then(() => {
        ShowMessage("Record updated successfully", "success");
        closeModal();
      })
      .catch((err) => ShowMessage(err.response?.data || err.message, "danger"));
  };

  /* ===================== JSX ===================== */
  return (
    <div className="container mt-3">
      {/* ================= SEARCH ================= */}
      <div className="row">
        <div className="col-md-4">
          <label>Staff</label>
          <select
            className="form-control"
            name="staff"
            value={formData.staff || ""}
            onChange={staffChange}
          >
            <option value="">-- Select --</option>
            {StaffList.map((i) => (
              <option key={i.value} value={i.value}>
                {i.display}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-4">
          <label>Faculty</label>
          <select
            className="form-control"
            name="faculty"
            value={formData.faculty || ""}
            onChange={facultyChange}
          >
            <option value="">-- Select --</option>
            {FacultyList.map((i) => (
              <option key={i.value} value={i.value}>
                {i.display}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-3">
          <label>Search by UserId/Name/EmpId</label>
          <input
            className="form-control"
            name="searchType"
            placeholder="Enter........."
            value={formData.searchType}
            onChange={textChange}
            onKeyDown={handleKeyDown}
          />
        </div>

        <div className="col-md-1">
          <br />
          <button className="btn btn-primary" onClick={GetSearchType}>
            Get
          </button>
        </div>
      </div>

      {/* ================= TABLE ================= */}
      {MemList.length > 0 && (
        <table className="table table-bordered table-hover mt-3">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Type</th>
              <th>User Id</th>
              <th>Emp Id</th>
              <th>Mobile</th>
              <th>Email</th>
              <th>Edit</th>
            </tr>
          </thead>
          <tbody>
            {MemList.map((item, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{item.memDetail}</td>
                <td>{item.memType}</td>
                <td>{item.user_id}</td>
                <td>{item.empid}</td>
                <td>{item.pstMobile}</td>
                <td>{item.memEmail1}</td>
                <td>
                  <button
                    className="btn btn-warning btn-sm"
                    onClick={() => EditMember(item.user_id)}
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* ================= MODAL ================= */}
      {isEditModalOpen && (
        <>
          <div className={`modal fade ${showModal ? "show d-block" : ""}`}>
            <div className="modal-dialog modal-xl">
              <div className="modal-content">
                <div className="modal-header">
                  <h5>Edit Registration</h5>
                  <button className="btn-close" onClick={closeModal}></button>
                </div>

                <div className="modal-body">
                  <div className="row mt-3">
                    <div className="col-md-4">
                      <label>First Name</label>{" "}
                      <input
                        className="form-control"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInput}
                      />
                    </div>
                    <div className="col-md-4">
                      <label>Middle Name</label>
                      <input
                        className="form-control"
                        name="middleName"
                        value={formData.middleName}
                        onChange={handleInput}
                      />
                    </div>
                    <div className="col-md-4">
                      <label>Last Name</label>
                      <input
                        className="form-control"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInput}
                      />
                    </div>
                  </div>
                  {/* LOGIN */}
                  <div className="row mt-3">
                    <div className="col-md-4">
                      <label>User Login ID</label>
                      <input
                        className="form-control"
                        name="loginId"
                        value={formData.loginId}
                        onChange={handleInput}
                      />
                    </div>
                    <div className="col-md-4">
                      <label>Password</label>
                      <input
                        type="password"
                        name="password"
                        className="form-control"
                        value={formData.password || ""}
                        onChange={handleInput}
                      />
                    </div>
                    <div className="col-md-4">
                      <label>Email ID</label>
                      <input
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
                      <label>Mobile</label>
                      <input
                        className="form-control"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleInput}
                      />
                    </div>
                    <div className="col-md-4">
                      <label>Gender</label> <br />
                      <input
                        type="radio"
                        name="gender"
                        value="Male"
                        checked={formData.gender === "Male"}
                        onChange={handleInput}
                      />
                      Male
                      <input
                        type="radio"
                        name="gender"
                        value="Female"
                        checked={formData.gender === "Female"}
                        onChange={handleInput}
                      />
                      Female
                    </div>
                    <div className="col-md-4">
                      <label>Marital Status</label> <br />
                      <input
                        type="radio"
                        name="maritalStatus"
                        value="Single"
                        checked={formData.maritalStatus === "Single"}
                        onChange={handleInput}
                      />
                      Single
                      <input
                        type="radio"
                        name="maritalStatus"
                        value="Married"
                        checked={formData.maritalStatus === "Married"}
                        onChange={handleInput}
                      />
                      Married
                    </div>
                  </div>
                  {/* EMPLOYEE / DATES */}
                  <div className="row mt-3">
                    <div className="col-md-4">
                      <label>Employee ID</label>
                      <input
                        className="form-control"
                        name="employeeId"
                        value={formData.employeeId}
                        onChange={handleInput}
                      />
                    </div>
                    <div className="col-md-4">
                      <label>Date of Birth</label>
                      <input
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
                        type="date"
                        className="form-control"
                        name="doj"
                        value={formData.doj}
                        onChange={handleInput}
                      />
                    </div>
                  </div>
                  {/* EMPLOYEE TYPE */}
                  <div className="row mt-3">
                    <div className="col-md-4">
                      <label>Employee Type</label>
                      <select
                        className="form-control"
                        name="employeeType"
                        value={formData.employeeType}
                        onChange={handleInput}
                      >
                        <option value="">-- Select --</option>
                        <option value="General">General</option>
                        <option value="Contract">Contract</option>
                        <option value="Permanent">Permanent</option>
                      </select>
                    </div>
                    {/* FACULTY */}
                    {formData.role === "Faculty" && (
                      <>
                        <div className="col-md-4">
                          <label>Wing</label>
                          <select
                            className="form-control"
                            name="wing"
                            value={formData.wing}
                            onChange={handleInput}
                          >
                            <option value="">-- Select --</option>
                            <option value="Junior">Junior</option>
                            <option value="Senior">Senior</option>
                            <option value="Both">Both</option>
                          </select>
                        </div>
                        <div className="col-md-4">
                          <label>Subject</label>
                          <select
                            className="form-control"
                            name="subject"
                            value={formData.subject}
                            onChange={handleInput}
                          >
                            <option value="">-- Select --</option>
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
                        className="form-control"
                        rows="3"
                        name="otherDetails"
                        value={formData.otherDetails}
                        onChange={handleInput}
                      />
                    </div>
                  </div>
                </div>

                <div className="my-footer">
                  <button className="btn btn-secondary" onClick={closeModal}>
                    Close
                  </button>
                  <button className="btn btn-primary" onClick={handleSubmit}>
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div
            className={`modal-backdrop fade ${showModal ? "show" : ""}`}
          ></div>
        </>
      )}
    </div>
  );
};

export default EditRegistration;
