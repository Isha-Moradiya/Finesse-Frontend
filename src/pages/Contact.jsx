import { useState } from "react";
import { useAuth } from "../store/auth";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { HeroSection } from "../layout/Hero-section";

const URL = "http://localhost:5001/api/form/contact";

export const Contact = () => {
  const [contact, setContact] = useState({
    username: "",
    phone: "",
    email: "",
    message: "",
  });

  const [userData, setUserData] = useState(true);
  const { user } = useAuth();

  if (userData && user) {
    setContact({
      username: user.username,
      phone: user.phone,
      email: user.email,
    });
    setUserData(false);
  }

  const navigate = useNavigate();

  const handleInput = (e) => {
    let { name, value } = e.target;
    setContact({ ...contact, [name]: value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    // console.log(contact);
    try {
      const response = await fetch(URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(contact),
      });

      const data = await response.json();
      console.log(data);

      if (response.ok) {
        toast.success("Message sent successfully!");
        setContact({ message: "" });
        navigate("/");
      } else {
        toast.error(data.extraDetails ? data.extraDetails : data.message);
      }
    } catch (error) {
      console.log("Contact Error:", error);
    }
  };
  return (
    <>
      <HeroSection />
      <section className="section-contact">
        <div className="container grid grid-two-cols contact-div">
          <div className="contact-form">
            <div className="main-heading">
              <h1>contact us</h1>
            </div>
            <form onSubmit={handleFormSubmit}>
              <div>
                <label htmlFor="username">Name</label>
                <input
                  type="text"
                  name="username"
                  id="username"
                  placeholder="Your name"
                  required
                  autoComplete="off"
                  value={contact.username}
                  onChange={handleInput}
                />
              </div>
              <div>
                <label htmlFor="phone">Contact Number</label>
                <input
                  type="number"
                  name="phone"
                  id="phone"
                  placeholder="Your Contact Number"
                  required
                  autoComplete="off"
                  value={contact.phone}
                  onChange={handleInput}
                />
              </div>
              <div>
                <label htmlFor="email">Mail ID</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Your Email Address"
                  required
                  autoComplete="off"
                  value={contact.email}
                  onChange={handleInput}
                />
              </div>
              <div>
                <label htmlFor="message">Message</label>
                <textarea
                  name="message"
                  id="message"
                  rows="5"
                  placeholder="Enter Message"
                  value={contact.message}
                  onChange={handleInput}
                ></textarea>
              </div>
              <div>
                <button type="submit">Submit</button>
              </div>
            </form>
          </div>
          <div className="contact-img">
            <img
              src="/images/contact-img.png"
              alt="Contact image"
              width="500px"
            />
          </div>
        </div>

        <div className="container grid grid-three-cols contact-card">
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

        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29749.225124017416!2d72.86179982987329!3d21.24559879863119!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f4fb5c0b087%3A0xb7aabd8a90da0679!2sMota%20Varachha%2C%20Surat%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1738824964739!5m2!1sen!2sin"
          width="100%"
          height="450"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </>
  );
};
