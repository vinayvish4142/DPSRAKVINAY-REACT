// src/components/Register.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { registerUser } from "../../Services/registerService";
import "../Register/register.css";

const Register = () => {
  const [formData, setFormData] = useState({
    Username: "",
    Email: "",
    Password: "",
  });

  const clearForm=()=>{
    setFormData({
        Username:"",
        Email:"",
        Password:""
    });
  }


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

   if (!formData.Username.trim()) {
        alert("Please enter username!");
        return;
    }

    // Validate Email
    if (!formData.Email.trim()) {
        alert("Please enter email!");
        return;
    }

    // Validate Password
    if (!formData.Password.trim()) {
        alert("Please enter password!");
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

        <input type="text" id="txtname" name="Username" placeholder="Full Name"  value={formData.Username} onChange={handleChange}   />

        <input type="email" id="txtemail" name="Email" placeholder="Email Address" value={formData.Email} onChange={handleChange}   />

        <input type="password" id="txtpwd" name="Password" placeholder="Password" value={formData.Password} onChange={handleChange}   />

        <button type="submit">Register</button>
      </form>
     <p>
         Have an account? <Link to="/login">Login here</Link>
    </p>

    </div>
  );
};

export default Register;
