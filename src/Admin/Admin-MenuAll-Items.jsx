import { useEffect, useState } from "react";
import { useAuth } from "../store/auth";
import { RatingStar } from "rating-star";

export const AdminMenuAllItems = () => {
  const { authorizationToken } = useAuth();
  const [items, setItems] = useState([]);
  const getAllItems = async () => {
    try {
      const response = await fetch("http://localhost:5001/api/menu/get-item", {
        method: "GET",
        headers: {
          Authorization: authorizationToken,
        },
      });
      const data = await response.json();
      if (response.ok) {
        setItems(data.items);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getAllItems();
  }, []);
  return (
    <>
      <section className="content">
        <div className="container">
          <h1>Our Menu Items</h1>
          <div className="grid grid-four-cols">
            {items.map((curElem, index) => {
              const { name, description, rating, price, image } = curElem;
              return (
                <div className="card" key={index}>
                  <div className="card-img">
                    <img src={image} alt="Menu image" width="100%" />
                  </div>
                  <div className="card-details">
                    <h2>
                      <RatingStar id="123" rating={rating} />
                    </h2>
                    <div className="grid grid-two-cols">
                      <h3>{name}</h3>
                      <h3>${price}</h3>
                    </div>
                    <p>{description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
