import { Outlet } from "react-router-dom";
import { AdminSidebar } from "./Admin-Sidebar";
import "./Admin.css";

export const AdminLayout = ({ children }) => {
  return (
    <>
      <div className="main-content">
        <AdminSidebar />
        <Outlet />
      </div>
    </>
  );
};
