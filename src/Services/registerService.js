 import api from "../Api/api.axios";

 
export const registerUser = (userData) => {
  return api.post("/Login/register", userData); // returns a promise
};

 
export const loginUser = (credentials) => {
  return api.post("/Login/login", credentials).then((res) => {
    if (res.data?.token) {
      localStorage.setItem("jwtToken", res.data.token);
    }
    return res.data;
  });
};

 
export const logoutUser = () => {
  localStorage.removeItem("jwtToken");
};

 
export const isLoggedIn = () => {
  return Boolean(localStorage.getItem("jwtToken"));
};

C:\Program Files\Git\cmd
C:\Program Files\Git\bin
