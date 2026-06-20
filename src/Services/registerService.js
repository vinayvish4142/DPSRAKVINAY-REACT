 import api from "../Api/api.axios";

 
export const registerUser = (userData) => {
  return api.post("/Login/register", userData); // returns a promise
};

 