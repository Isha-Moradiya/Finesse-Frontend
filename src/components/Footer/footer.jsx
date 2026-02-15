import { NavLink, useLocation } from "react-router-dom";
import { FaSquareInstagram, FaSquareYoutube } from "react-icons/fa6";
import { FaFacebookSquare, FaLinkedin } from "react-icons/fa";
import "./footer.css";

export const Footer = () => {
  return (
    <>
      <section className="section-footer ">
        <div className="container grid grid-two-cols">
          <div className="footer-logo">
            <NavLink to="/">Finesse</NavLink>
            <div className="social-icons">
              <span>
                <FaSquareInstagram />
              </span>
              <span>
                <FaFacebookSquare />
              </span>
              <span>
                <FaLinkedin />
              </span>
              <span>
                <FaSquareYoutube />
              </span>
            </div>
          </div>
          <div className="footer-content">
            <div className="grid grid-four-cols">
              <div className="div1">
                <h3>Links</h3>
                <ul>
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
              </div>
              <div className="div1">
                <h3>Contacts</h3>
                <p>123-456-789</p>
                <p>finesse@gmail.com</p>
              </div>
              <div className="div1">
                <h3>Hours</h3>
                <p>Monday-Sunday</p>
                <p>10 am - 12 pm</p>
              </div>
              <div className="div1">
                <h3>Location</h3>
                <p>
                  1212-rey-uyt, <br />
                  hyhy, fdfd,FL258
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
