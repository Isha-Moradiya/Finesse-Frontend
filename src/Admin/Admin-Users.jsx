import { useEffect, useState } from "react";
import { useAuth } from "../store/auth";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const { authorizationToken } = useAuth();

  const getAllUsers = async () => {
    try {
      const response = await fetch("http://localhost:5001/api/admin/users", {
        method: "GET",
        headers: {
          Authorization: authorizationToken,
        },
      });
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteUser = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5001/api/admin/users/delete/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: authorizationToken },
        }
      );
      const data = await response.json();
      console.log("users after delete :", data);
      if (response.ok) {
        toast.success("User Deleted!");
        getAllUsers();
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllUsers();
  }, []);

  return (
    <>
      <section className="content">
        <div className="container">
          <h1>Hello users</h1>
          <ul className="grid grid-four-cols">
            {Array.isArray(users) &&
              users.map((curElem, index) => {
                const { username, email, phone, _id } = curElem;
                return (
                  <li key={index}>
                    <p>{username}</p>
                    <p>{email}</p>
                    <p>{phone}</p>
                    <div className="crud-btns">
                      <button>
                        <Link to={`/admin/users/update/${_id}/edit`}>edit</Link>
                      </button>
                      <button onClick={() => deleteUser(_id)}>delete</button>
                    </div>
                  </li>
                );
              })}
          </ul>
        </div>
      </section>
    </>
  );
};
