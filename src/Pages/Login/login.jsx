import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../Login/login.css";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    UserName: "",
    Password: "",
    MemDetails: "",
  });

  const clearForm = () => {
    setFormData({
      UserName: "",
      Password: "",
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

    if (!formData.UserName.trim()) {
      alert("Please enter email!");
      return;
    }

    if (!formData.Password.trim()) {
      alert("Please enter password!");
      return;
    }

    login(formData)
      .then((response) => {
        console.log("User logged in:", response);

        if (response?.token) {
          navigate("/dashboard"); // ✔ navigate after successful login
        } else {
          alert("Login failed: Invalid credentials");
        }

        clearForm();
      })
      .catch((error) => {
        alert(
          `Login failed: ${error.response?.data?.message || error.message}`
        );
      });
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>

        <input
          type="text"
          name="UserName"
          placeholder="Username"
          value={formData.UserName}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="Password"
          placeholder="Password"
          value={formData.Password}
          onChange={handleChange}
          required
        />

        <button type="submit">Login</button>
      </form>

      <p>
        Don't have an account? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
};

export default Login;
