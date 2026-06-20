import api from "../Api/api.axios";

export const getMenuList = () => {
  return api.get("/Menu/GetMenuList"); // returns a promise
};

export const getMenuModalList = (title) => {
  return api.get("/Menu/GetMenuModalData", { params: { title } });
};
