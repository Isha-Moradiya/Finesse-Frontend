import { FaArrowRightLong } from "react-icons/fa6";
import { NavLink, useLocation } from "react-router-dom";

export const HeroSection = () => {
  const location = useLocation();
  const heroData = {
    "/": {
      title: "From Our Kitchen to Your Plate: Made from Scratch",
      background: "/images/Home-hero.png",
    },
    "/menu": {
      title: "Explore Our Exquisite Menu",
      background: "/images/Home-hero.png",
    },
    "/review": {
      title: "Hear What Our Customers Say",
      background: "/images/Review-hero.png",
    },
    "/OurStory": {
      title: "A Journey of Passion & Flavor",
      background: "/images/OurStory-hero.png",
    },
    "/contact": {
      title: "Get in Touch With Us",
      background: "/images/Contact-hero.png",
    },
  };

  const currentPage = heroData[location.pathname] || heroData["/"];

  return (
    <>
      <section
        className="section-hero"
        style={{ backgroundImage: `url(${currentPage.background})` }}
      >
        <div className="overlay"></div>
        <div className="hero-content">
          <h1>{currentPage.title}</h1>
          <NavLink to="/" className="btn">
            Let's Dine!
            <FaArrowRightLong className="arrow-icon" />
          </NavLink>
        </div>
      </section>
    </>
  );
};
