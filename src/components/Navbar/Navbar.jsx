import { NavLink, useLocation } from "react-router-dom";
import { IoClose, IoMenu } from "react-icons/io5";
import { useEffect, useState } from "react";
import { useAuth } from "../../store/auth";
import "./Navbar.css";

export const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [isScroll, setIsScroll] = useState(false);
  const location = useLocation();

  const { isLoggedIn } = useAuth();

  const handleToggleNav = () => {
    setShowMenu(!showMenu);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (location.pathname === "/admin") {
        setIsScroll(false);
      } else {
        if (window.scrollY > window.innerHeight * 0.2) {
          setIsScroll(true);
        } else {
          setIsScroll(false);
        }
      }
    };

    if (location.pathname !== "/admin") {
      window.addEventListener("scroll", handleScroll);
    }
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  const isAdmin = location.pathname.startsWith("/admin");
  return (
    <>
      <section>
        <header
          className={`${isAdmin ? "admin-header" : isScroll ? "scrolled" : ""}`}
        >
          <div className="container">
            <div className="navbar-brand">
              <NavLink to="/">{isAdmin ? "Admin" : "Finesse"}</NavLink>
            </div>

            <nav className={showMenu ? "menu-mobile" : "menu-web"}>
              <ul>
                <li>
                  <NavLink to="/">Home</NavLink>
                </li>
                <li>
                  <NavLink to="/menu">Menu</NavLink>
                </li>
                <li>
                  <NavLink to="/review">Review</NavLink>
                </li>
                <li>
                  <NavLink to="/OurStory">Our Story</NavLink>
                </li>
                <li>
                  <NavLink to="/contact">Contact</NavLink>
                </li>
              </ul>
            </nav>

            <div className="login">
              {isLoggedIn ? (
                <button className="btns">
                  <NavLink to="/logout">Logout</NavLink>
                </button>
              ) : (
                <>
                  <button className="btns">
                    <NavLink to="/login">Login</NavLink>
                  </button>
                  <button className="btns">
                    <NavLink to="/register">Register</NavLink>
                  </button>
                </>
              )}
            </div>

            <div className="ham-menu ">
              <button onClick={handleToggleNav}>
                <IoMenu />
              </button>
            </div>
          </div>
        </header>
      </section>
    </>
  );
};
