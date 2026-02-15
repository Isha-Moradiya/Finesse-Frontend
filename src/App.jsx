import { BrowserRouter, Route, Routes } from "react-router-dom";
//* pages
import { Navbar } from "./components/Navbar/Navbar";
import { Footer } from "./components/Footer/footer";
import { Home } from "./pages/Home";
import { Menu } from "./pages/Menu";
import { Review } from "./pages/Review";
import { OurStory } from "./pages/OurStory";
import { Contact } from "./pages/Contact";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { Logout } from "./pages/Logout";
import { Error } from "./pages/Error";

import { AdminLayout } from "./Admin/Admin-Layout";
import { AdminUsers } from "./Admin/Admin-Users";
import { AdminContacts } from "./Admin/Admin-Contacts";
import { AdminUserUpdate } from "./Admin/Admin-UpdateUser";
import { AdminProductCategory } from "./Admin/Admin-Category";
import { AdminMenuItems } from "./Admin/Admin-MenuItem";
import { AdminReviews } from "./Admin/Admin-Review";
import { AdminMenuAllItems } from "./Admin/Admin-MenuAll-Items";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/OurStory" element={<OurStory />} />
          <Route path="/menu" element={<Menu />}></Route>
          <Route path="/review" element={<Review />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="*" element={<Error />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="users" element={<AdminUsers />} />
            <Route path="contacts" element={<AdminContacts />} />
            <Route path="users/update/:id/edit" element={<AdminUserUpdate />} />
            <Route path="category" element={<AdminProductCategory />} />
            <Route path="menu-items" element={<AdminMenuItems />} />
            <Route path="menu-items/items" element={<AdminMenuAllItems />} />
            <Route path="review" element={<AdminReviews />} />
          </Route>
        </Routes>

        <Footer />
      </BrowserRouter>
    </>
  );
};
export default App;
