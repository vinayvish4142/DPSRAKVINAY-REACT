// src/App.js
import React from "react";
import AppRouter from "./router/AppRouter";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <AppRouter />
      <ToastContainer /> {/* Must be outside router but inside App */}
    </>
  );
}

export default App;
