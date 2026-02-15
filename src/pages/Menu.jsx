import { NavLink } from "react-router-dom";
import { ReserveTable } from "../layout/Reserve-table";
import { useAuth } from "../store/auth";
import { RatingStar } from "rating-star";
import { HeroSection } from "../layout/Hero-section";

export const Menu = () => {
  const { menuData } = useAuth();
  return (
    <>
      <HeroSection />
      <section className="section-menu">
        <div className="container">
          <div className="grid grid-two-cols">
            <div className="categories-link">
              <nav>
                <ul>
                  <li>
                    <NavLink to="/menu">
                      <img src="/images/noodles.png" alt="donut" width="25px" />
                      Signature Dishes
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/menu">
                      <img src="/images/pizza.png" alt="donut" width="25px" />
                      Pizza
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/menu">
                      <img
                        src="/images/wineglass.png"
                        alt="donut"
                        width="25px"
                      />
                      Drinks
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/menu">
                      <img src="/images/donut.png" alt="donut" width="25px" />
                      Dessert
                    </NavLink>
                  </li>
                </ul>
              </nav>
            </div>
            <div className="view-btn">
              <button>
                <NavLink to="/menu">View All</NavLink>
              </button>
            </div>
          </div>
          {/* 
          <div className="grid grid-three-cols">
            {Array.isArray(menuData) &&
              menuData.map((curElem, index) => {
                const { name, description, price, rating, image_url } = curElem;
                return (
                  <div className="card" key={index}>
                    <div className="card-img">
                      <img src={image_url} alt="Dish image" width="100%" />
                    </div>
                    <div className="card-details">
                      <h2>
                        <RatingStar id="123" rating={rating} />
                      </h2>
                      <div className="grid grid-two-cols">
                        <h3>{name}</h3>
                        <h3>{price}</h3>
                      </div>
                      <p>{description}</p>
                    </div>
                  </div>
                );
              })}
          </div> */}
        </div>
      </section>
      <ReserveTable />
    </>
  );
};
