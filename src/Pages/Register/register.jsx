import React, { useState } from "react";
import { Link } from "react-router-dom";
import { registerUser } from "../../Services/registerService";
import "../Register/register.css";
import { UserRole } from "../../Models/RoleType";

const Register = () => {
  const [formData, setFormData] = useState({
    Username: "",
    Email: "",
    Password: "",
    Role: "",
  });

  const clearForm = () => {
    setFormData({
      Username: "",
      Email: "",
      Password: "",
      Role: "",
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.Username.trim()) {
      alert("Please enter username");
      return;
    }
    if (!formData.Email.trim()) {
      alert("Please enter email");
      return;
    }
    if (!formData.Password.trim()) {
      alert("Please enter password");
      return;
    }
    if (!formData.Role) {
      alert("Please select role");
      return;
    }

    registerUser(formData)
      .then((response) => {
        alert("User Registered:", response.data);
        clearForm();
      })
      .catch((error) => {
        alert("Registration failed:", error.response?.data || error.message);
      });
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>Create Account</h2>

        <input
          type="text"
          name="Username"
          placeholder="Full Name"
          value={formData.Username}
          onChange={handleChange}
        />

        <input
          type="email"
          name="Email"
          placeholder="Email Address"
          value={formData.Email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="Password"
          placeholder="Password"
          value={formData.Password}
          onChange={handleChange}
        />

        {/* Role Dropdown */}
        <select name="Role" value={formData.Role} onChange={handleChange}>
          <option value="">Select Role</option>
          <option value={UserRole.Staff}>Staff</option>
          <option value={UserRole.Faculty}>Faculty</option>
          <option value={UserRole.Student}>Student</option>
          <option value={UserRole.Parent}>Parent</option>
        </select>

        <button type="submit">Register</button>
      </form>

      <p>
        Have an account? <Link to="/login">Login here</Link>
      </p>
    </div>
  );
};

export default Register;
