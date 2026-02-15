import '../index.css'

export const CustomerReview = () => {
  return (
    <>
      <section className="section-review">
        <div className="container grid grid-two-cols">
          <div className="review-content">
            <h1>Customer <br /> Experiences You Can Trust</h1>
            <p>
              “The ambiance was perfect, and the service was impeccable! From
              start to finish, the experience was smooth and delightful. Booking
              a table online was so easy, and the food was even better than
              expected. Will definitely be returning soon!”
            </p>
            <h3>-Emily Thompson</h3>
            <p>
              "Booking a table was super easy on the website, and we were
              welcomed with warm hospitality. The atmosphere was cozy, and the
              food exceeded all of our expectations. A must-visit for anyone who
              loves great dining experiences!"
            </p>
            <h3>- Olivia Martinez</h3>
            <p>
              "The online reservation system was incredibly user-friendly, and
              our dining experience was fantastic from start to finish. Great
              food, great service, and a perfect evening. Highly recommended!"
            </p>
            <h3>- John Miller</h3>
          </div>
          <div className="review-img">
            <img
              src="/images/Customer-review.png"
              alt="Customer-review"
              width="500px"
              // height="750px"
            />
          </div>
        </div>
      </section>
    </>
  );
};
