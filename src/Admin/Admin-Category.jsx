import { useEffect, useState } from "react";
import { useAuth } from "../store/auth";
import { toast } from "react-toastify";
import { Modal } from "antd";

export const AdminProductCategory = () => {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
  });
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState(null);
  const [updatedName, setUpdatedName] = useState("");
  const { authorizationToken } = useAuth();

  const handleInput = (e) => {
    let { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(
        "http://localhost:5001/api/category/create-category",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: authorizationToken,
          },
          body: JSON.stringify(formData),
        }
      );
      const data = await response.json();
      if (response.ok) {
        setCategories((prev) => [...prev, data.category]);
        toast.success("Category added!");
        setFormData("");
      } else {
        toast.error("Category not added!");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getAllCategory = async () => {
    try {
      const response = await fetch(
        "http://localhost:5001/api/category/get-category",
        {
          method: "GET",
          headers: {
            Authorization: authorizationToken,
          },
        }
      );
      const data = await response.json();

      if (response.ok) {
        setCategories(data.category);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const deleteCategory = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5001/api/category/delete-category/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: authorizationToken,
          },
        }
      );

      const data = await response.json();
      console.log("category after deleted", data);

      if (response.ok) {
        toast.success("Category deleted!");
        getAllCategory();
      } else {
        toast.error("Category not deleted!");
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getAllCategory();
  }, []);

  const handleModalSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(
        `http://localhost:5001/api/category/update-category/${selected._id}`,
        {
          method: "PUT",
          headers: {
            Authorization: authorizationToken,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name: updatedName }),
        }
      );
      if (response.ok) {
        toast.success("Category updated!");
        setUpdatedName("");
        setSelected(null);
        setVisible(false);
        getAllCategory();
      } else {
        toast.error("Category not updated!");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <section className="content">
        <div className="container">
          <h1>Category data</h1>

          <form onSubmit={handleFormSubmit}>
            <div>
              <input
                type="text"
                name="name"
                placeholder="Add new Category"
                value={formData.name}
                onChange={handleInput}
              />
            </div>

            <div className="update-btn">
              <button type="submit">Add Category</button>
            </div>
          </form>

          <table>
            <thead>
              <tr>
                <th>name</th>
                <th colSpan="2">actions</th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(categories) &&
                categories.map((curElem, index) => {
                  return (
                    <tr key={index}>
                      <td>{curElem.name}</td>
                      <td>
                        <button
                          onClick={() => {
                            setVisible(true);
                            setUpdatedName(curElem.name);
                            setSelected(curElem);
                          }}
                        >
                          edit
                        </button>
                      </td>
                      <td>
                        <button onClick={() => deleteCategory(curElem._id)}>
                          delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>

          <Modal
            onCancel={() => setVisible(false)}
            footer={null}
            visible={visible}
          >
            <form onSubmit={handleModalSubmit}>
              <div>
                <input
                  type="text"
                  name="name"
                  value={updatedName}
                  onChange={(e) => setUpdatedName(e.target.value)}
                />
              </div>

              <div className="update-btn">
                <button type="submit">Submit</button>
              </div>
            </form>
          </Modal>
        </div>
      </section>
    </>
  );
};
