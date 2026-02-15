import { NavLink } from "react-router-dom";
import { FaUser, FaHome, FaRegListAlt, FaEnvelope } from "react-icons/fa";
import { BiSolidFoodMenu } from "react-icons/bi";
import { MdFastfood, MdRateReview } from "react-icons/md";

export const AdminSidebar = () => {
  return (
    <aside className="sidebar">
      <nav>
        <ul>
          <li>
            <NavLink to="/admin/dashboard">
              <FaHome />
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/users">
              <FaUser />
              Users
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/contacts">
              <FaEnvelope />
              Contacts
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/category">
              <MdFastfood />
              Categories
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/menu-items">
              <BiSolidFoodMenu />
              Menu Items
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/review">
              <MdRateReview />
              Customer Reviews
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
};
