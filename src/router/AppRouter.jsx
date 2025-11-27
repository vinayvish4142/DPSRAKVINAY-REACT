// src/AppRouter.js
import { Routes, Route } from "react-router-dom";
// Pages
import Register from "../Pages/Register/register";
import Login from "../Pages/Login/login";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
};

export default AppRouter;
