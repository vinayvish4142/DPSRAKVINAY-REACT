import React, { createContext, useContext, useState, useEffect } from "react";
import { loginUser, logoutUser, isLoggedIn } from "../Services/loginService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  
  // Load login state from localStorage on refresh
  const [loggedIn, setLoggedIn] = useState(isLoggedIn());

  useEffect(() => {
    setLoggedIn(isLoggedIn());
  }, []);

  const login = async (credentials) => {
    try {
      const response = await loginUser(credentials);

      if (response?.token) {
        localStorage.setItem("jwtToken", response.token);
        setLoggedIn(true);
      } else {
        setLoggedIn(false);
      }

      return response;
    } catch (error) {
      console.error("Login Error:", error);
      setLoggedIn(false);
      return null;
    }
  };

  const logout = () => {
    logoutUser();
    setLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ loggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
