import { useEffect, useState } from "react";
import { useAuth } from "../store/auth";
import { toast } from "react-toastify";

export const AdminContacts = () => {
  const [contacts, setContacts] = useState([]);
  const { authorizationToken } = useAuth();
  const getAllContacts = async () => {
    try {
      const response = await fetch("http://localhost:5001/api/admin/contacts", {
        method: "GET",
        headers: {
          Authorization: authorizationToken,
        },
      });
      const data = await response.json();
      setContacts(data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteContact = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5001/api/admin/contacts/delete/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: authorizationToken },
        }
      );
      const data = await response.json();
      console.log("contacts after delete :", data);
      if (response.ok) {
        toast.success("Contact deleted!");
        getAllContacts();
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getAllContacts();
  }, []);

  return (
    <>
      <section className="content">
        <div className="container">
          <h1>Hello Contacts</h1>
          <ul className="grid grid-four-cols">
            {Array.isArray(contacts) &&
              contacts.map((curElem, index) => {
                const { username, email, phone, message, _id } = curElem;
                return (
                  <li key={index}>
                    <p>{username}</p>
                    <p>{email}</p>
                    <p>{phone}</p>
                    <p>{message}</p>

                    <div className="crud-btns">
                      {/* <button>edit</button> */}
                      <button onClick={() => deleteContact(_id)}>delete</button>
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
