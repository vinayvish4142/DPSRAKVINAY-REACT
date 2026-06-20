import api from "../Api/api.axios";

export const SaveNewData = (payload) => {
  return api.post("/StaffMgnt/NewRegistration", payload);
};

export const getStaffList = () => {
  return api.get("/StaffMgnt/getStaffList");
};

export const getFacultyList = () => {
  return api.get("/StaffMgnt/getFacultyList");
};

export const getMemSearchType = (fromData) => {
  return api.post("/StaffMgnt/getMemSearchType", fromData);
};

export const editMemberDetails = (user_id) => {
  return api.get("/StaffMgnt/editMemberDetails", { params: { user_id } });
};

export const UpdateMemDetails = (payload) => {
  return api.post("/StaffMgnt/UpdateMemDetails", payload);
};
