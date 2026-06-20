import { Routes, Route } from "react-router-dom";
import Login from "../Pages/Login/login";
import Register from "../Pages/Register/register";
import Dashboard from "../Pages/Dashboard/dashboard";
import Menu from "../Pages/Menu/menu";
import SubMenuMaster from "../Pages/SubMenuMaster/subMenuMaster";
import StudentManagement from "../Pages/StudentManagement/studentManagement";
import ProtectedLayout from "../Components/ProtectedLayouts";
import NewRegistration from "../Pages/StaffManagement/NewRegistration";
import EditRegistration from "../Pages/StaffManagement/EditRegistration";
import AdvanceReport from "../Pages/StaffManagement/AdvanceReport";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<ProtectedLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/studentManagement" element={<StudentManagement />} />
        <Route path="/subMenuMaster" element={<SubMenuMaster />} />
        <Route path="/NewRegistration" element={<NewRegistration />} />
        <Route path="/EditRegistration" element={<EditRegistration />} />
        <Route path="/advanceReport" element={<AdvanceReport />} />
      </Route>
    </Routes>
  );
};

export default AppRouter;
