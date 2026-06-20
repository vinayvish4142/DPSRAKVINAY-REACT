import api from "../Api/api.axios";

export const getModuleList = () => {
  return api.get("/Menu/getModuleList");
};

export const SaveSubModule = (formData) => {
  return api.post("/Menu/SaveSubModule", formData);
};
export const getSubMenuList = (ModuleId) => {
  return api.get("/Menu/getSubMenuList", { params: { ModuleId } });
};

export const deleteRecordByRowId = (ModuleId) => {
  return api.delete("/Menu/deleteRecordByRowId", { params: { ModuleId } });
};
