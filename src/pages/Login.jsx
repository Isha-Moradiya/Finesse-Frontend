import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../store/auth";
import { toast } from "react-toastify";
import { HeroSection } from "../layout/Hero-section";

const URL = "http://localhost:5001/api/auth/login";

export const Login = () => {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const { storeTokenInLocalStorage } = useAuth();

  const handleInput = (e) => {
    let { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    // console.log(user);
    try {
      const response = await fetch(URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });

      const data = await response.json();
      console.log(data);

      if (response.ok) {
        toast.success("Login Successfully");
        storeTokenInLocalStorage(data.token);
        setUser({ email: "", password: "" });
        navigate("/");
      } else {
        toast.error(data.extraDetails ? data.extraDetails : data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <HeroSection />
      <section className="section-contact">
        <div className="container grid grid-two-cols contact-div">
          <div className="contact-img">
            <img
              src="/images/contact-img.png"
              alt="Login image"
              width="500px"
              height="650px"
            />
          </div>
          <div className="contact-form">
            <div className="main-heading">
              <h1>Login</h1>
            </div>
            <form onSubmit={handleFormSubmit}>
              <div>
                <label htmlFor="email">Email ID</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="enter your email"
                  required
                  autoComplete="off"
                  value={user.email}
                  onChange={handleInput}
                />
              </div>
              <div>
                <label htmlFor="password">password</label>
                <input
                  type="password"
                  name="password"
                  id="password"
                  placeholder="enter your password"
                  required
                  autoComplete="off"
                  value={user.password}
                  onChange={handleInput}
                />
              </div>
              <div>
                <button type="submit">Login Now</button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};
