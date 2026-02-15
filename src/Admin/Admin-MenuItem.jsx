import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Select } from "antd";
import { useAuth } from "../store/auth";
import { toast } from "react-toastify";
const { Option } = Select;

export const AdminMenuItems = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [rating, setRating] = useState("");
  const [quantity, setQuantity] = useState("");
  const [shipping, setShipping] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");

  const navigate = useNavigate();

  const { authorizationToken } = useAuth();
  // get all category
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

  useEffect(() => {
    getAllCategory();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const menuData = new FormData();
      menuData.append("name", name);
      menuData.append("description", description);
      menuData.append("price", price);
      menuData.append("rating", rating);
      menuData.append("quantity", quantity);
      menuData.append("category", category);
      const response = await fetch(
        "http://localhost:5001/api/menu/create-item",
        {
          method: "POST",
          headers: {
            Authorization: authorizationToken,
          },
          body: menuData,
        }
      );
      if (response.ok) {
        toast.success("Menu-item created Successfully!");
        navigate("/admin/menu-items/items");
      } else {
        toast.error("Menu-item not created Successfully!");
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <section className="content">
        <div className="container">
          <h1>Menu data</h1>
          <div className="form-data">
            <div className="form-control">
              <Select
                bordered={false}
                placeholder="Select a category"
                size="large"
                showSearch
                onChange={(value) => {
                  setCategory(value);
                }}
              >
                {categories.map((curElem) => {
                  return (
                    <Option key={curElem._id} value={curElem._id}>
                      {curElem.name}
                    </Option>
                  );
                })}
              </Select>
            </div>
            <div className="form-control">
              <label>
                {image ? image.name : "Upload Image"}
                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={(e) => setImage(e.target.files[0])}
                  hidden
                />
              </label>
            </div>
            <div className="form-control">
              {image && (
                <div className="image">
                  <img
                    src={URL.createObjectURL(image)}
                    alt="product_photo"
                    width={"350px"}
                    height={"250px"}
                  />
                </div>
              )}
            </div>
            <div className="form-control">
              <input
                type="text"
                value={name}
                placeholder="Write a name"
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="form-control">
              <textarea
                type="text"
                rows="3"
                value={description}
                placeholder="Write a description"
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div className="form-control">
              <input
                type="number"
                value={price}
                placeholder="Write a price"
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
            <div className="form-control">
              <input
                type="number"
                value={rating}
                placeholder="Write a rating"
                onChange={(e) => setRating(e.target.value)}
              />
            </div>
            <div className="form-control">
              <input
                type="number"
                value={quantity}
                placeholder="Write a quantity"
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>
            <div className="form-control">
              <Select
                bordered={false}
                placeholder="Select shipping"
                size="large"
                showSearch
                onChange={(value) => {
                  setShipping(value);
                }}
              >
                <Option value="0">No</Option>
                <Option value="1">Yes</Option>
              </Select>
            </div>
            <div className="update-btn">
              <button onClick={handleCreate}>Create Product</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
