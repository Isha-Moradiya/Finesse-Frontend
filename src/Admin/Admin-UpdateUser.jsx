import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../store/auth";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export const AdminUserUpdate = () => {
  const [data, setData] = useState({
    username: "",
    email: "",
    phone: "",
  });
  const params = useParams();
  const { authorizationToken } = useAuth();

  const navigate = useNavigate();
  const getSingleUserData = async () => {
    try {
      const response = await fetch(
        `http://localhost:5001/api/admin/users/${params.id}`,
        {
          method: "GET",
          headers: {
            Authorization: authorizationToken,
          },
        }
      );
      const updateSingleData = await response.json();
      setData(updateSingleData);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getSingleUserData();
  }, []);

  const handleInput = (e) => {
    let { name, value } = e.target;
    setData({ ...data, [name]: value });
  };
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(
        `http://localhost:5001/api/admin/users/update/${params.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: authorizationToken,
          },
          body: JSON.stringify(data),
        }
      );
      if (response.ok) {
        setData({ username: "", email: "", phone: "" });
        toast.success("User updated!");
        navigate("/admin/users");
      } else {
        toast.error("User not updated!");
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <section className="content">
      <div className="container">
        <h1>Update User Details</h1>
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
              value={data.username}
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
              value={data.email}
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
              value={data.phone}
              onChange={handleInput}
            />
          </div>

          <div className="update-btn">
            <button type="submit">Submit</button>
          </div>
        </form>
      </div>
    </section>
  );
};
