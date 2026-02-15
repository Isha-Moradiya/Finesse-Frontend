import { NavLink } from "react-router-dom";
import { ReserveTable } from "../layout/Reserve-table";
import { RatingStar } from "rating-star";
import { HeroSection } from "../layout/Hero-section";
import { useEffect, useState } from "react";
import { useAuth } from "../store/auth";

export const Home = () => {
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
      <HeroSection />
      <section className="section-home">
        <div className="container">
          <div className="grid grid-two-cols">
            <div className="home-img">
              <img
                src="/images/Home-img.png"
                alt="Home page image"
                width="100%"
              />
            </div>
            <div className="home-content">
              <h2>Celebrating Life Through Flavour</h2>
              <p>
                At Finesse, we understand that great food is about more than
                just flavors; it's about the connections we make. Our menu
                features a curated selection of dishes that celebrate culinary
                traditions while inviting you to forge new memories. Gather your
                loved ones and join us for a dining experience that warms the
                heart and nourishes the soul.
              </p>
              <button>
                <NavLink to="/OurStory">Get to Know Finesse</NavLink>
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="section-dish">
        <div className="container">
          <h2>Our Signature Dishes</h2>
          <div className="grid grid-two-cols">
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
          <button>
            <NavLink to="/menu">See Menu</NavLink>
          </button>
        </div>
      </section>
      <section className="section-table">
        <div className="container">
          <h2>Reserve Your Table</h2>
          <p>
            Select your group size, preferred date, and time, and we’ll reserve
            the best table for you.
          </p>
          <form>
            <div className="grid grid-four-cols">
              <input
                type="text"
                name="date"
                placeholder="select date"
                required
                onFocus={(e) => (e.target.type = "date")}
                onBlur={(e) => (e.target.type = "text")}
              />
              <input
                type="text"
                name="time"
                placeholder="select time"
                required
                onFocus={(e) => (e.target.type = "time")}
                onBlur={(e) => (e.target.type = "text")}
              />
              <input
                type="number"
                name="guest"
                placeholder="number of guest"
                required
              />
              <button type="submit">
                <NavLink to="/contact">Book a Table</NavLink>
              </button>
            </div>
          </form>
        </div>
      </section>
      <section className="section-card">
        <div className="container">
          <div className="grid grid-two-cols">
            <div className="card-content">
              <h2>Your Culinary Guide Awaits</h2>
              <p>
                Our friendly staff is dedicated to enhancing your dining
                experience. With deep knowledge of our menu, they are here to
                help you choose the perfect dish or wine pairing. Whether you
                have questions about ingredients or need recommendations, we
                ensure your visit is enjoyable and memorable.
              </p>
            </div>
            <div className="card-img">
              <img
                src="/images/home-card1.png"
                alt="Home page image"
                width="500px"
              />
            </div>
          </div>

          <div className="grid grid-two-cols">
            <div className="card-img">
              <img
                src="/images/home-card2.png"
                alt="Home page image"
                width="500px"
              />
            </div>
            <div className="card-content">
              <h2>Delicious Moments for Every Generation</h2>
              <p>
                At Finesse, we celebrate family dining with a menu that caters
                to all ages. Our cozy space is designed for comfort and
                connection, where every meal becomes a cherished memory. Enjoy
                dishes that delight everyone, from picky eaters to adventurous
                palates, making your family gatherings special.
              </p>
            </div>
          </div>

          <div className="grid grid-two-cols">
            <div className="card-content">
              <h2>Pets Are Part of the Family</h2>
              <p>
                At Finesse, we love pets! Bring your furry friends along and
                enjoy a meal together in our pet-friendly outdoor seating area.
                We believe that dining out is better when your beloved pets can
                join you.
              </p>
            </div>
            <div className="card-img">
              <img
                src="/images/home-card3.png"
                alt="Home page image"
                width="500px"
              />
            </div>
          </div>
        </div>
      </section>
      <ReserveTable />
    </>
  );
};
