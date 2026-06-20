import api from "../Api/api.axios";

export const loginUser = (credentials) => {
  return api.post("/Login/login", credentials).then((res) => {
    if (res.data?.token) {
      localStorage.setItem("jwtToken", res.data.token);

      localStorage.setItem("user", JSON.stringify(res.data.user));
    }

    return res.data;
  });
};

export const logoutUser = () => {
  localStorage.removeItem("jwtToken");
  window.location.reload();
};

export const isLoggedIn = () => {
  return Boolean(localStorage.getItem("jwtToken"));
};
