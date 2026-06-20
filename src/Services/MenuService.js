import api from "../Api/api.axios";

export const AddMenu = (formData) => {
  return api.post("/Menu/addMenuMaster", formData); // returns a promise
};

export const getSideMenuList = () => {
  return api.get("/Menu/getSideMenuList");
};
export const DeleteByRowId = (Id) => {
  return api.delete("/Menu/DeleteByRowId", { params: { Id } });
};

export const GetAllSMSList = () => {
  return api.get("/Menu/GetAllSMSList");
};
