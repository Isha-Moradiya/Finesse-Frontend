import { NavLink } from "react-router-dom";

export const ReserveTable = () => {
  return (
    <>
      <section className="section-reserve">
        <div className="container">
          <div className=" reserve-content">
            <h2>
              Reserve Your Table <br />
              Today
            </h2>
            <p>
              Booking a table in advance ensures a smooth dining experience with
              minimal wait time. We encourage reservations for groups of 8 or
              more to guarantee your spot. Whether it's a family gathering, a
              celebration, or a casual outing, we’re here to make your
              experience enjoyable.
            </p>
            <button>
              <NavLink to="/">Book Your Table</NavLink>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
