import React from "react";
import "./Fleets.css";

const fleets = [
  // {
  //   id: 1,
  //   name: "Maruti Suzuki Swift Dzire",
  //   image: "/images/fleet/Swift-Dzire.jpg",
  //   category: "Comfort Sedan",
  //   seats: "4+1 Seats",
  //   luggage: "2 Bags",
  //   ac: "Air Conditioned",
  //   driver: "Professional Driver",
  //   description:
  //     "Book Maruti Suzuki Swift Dzire for affordable and comfortable cab journeys, ideal for local sightseeing, airport transfers, business meetings, Pune to Mumbai trips and economical outstation travel."
  // },
  {
    id: 2,
    name: "Maruti Ertiga",
    image: "/images/fleet/Maruti-Ertiga.jpg",
    category: "Family MPV",
    seats: "6+1 Seats",
    luggage: "3 Bags",
    ac: "Air Conditioned",
    driver: "Professional Driver",
    description:
      "Choose Maruti Ertiga for economical and comfortable cab travel, suitable for family outings, local sightseeing, airport transfers, weekend trips and outstation taxi bookings."
  },
  {
    id: 3,
    name: "Toyota Rumion",
    image: "/images/fleet/Toyota-Rumion.jpg",
    category: "Comfort MPV",
    seats: "6+1 Seats",
    luggage: "3 Bags",
    ac: "Air Conditioned",
    driver: "Professional Driver",
    description:
      "Discover convenient family transportation with Toyota Rumion, featuring comfortable seating and modern interiors for Pune to Goa trips, religious tours, airport transfers and interstate journeys."
  },
  {
    id: 4,
    name: "Kia Carens",
    image: "/images/fleet/kia.jpg",
    category: "Premium MPV",
    seats: "6+1 Seats",
    luggage: "3 Bags",
    ac: "Air Conditioned",
    driver: "Professional Driver",
    description:
      "Enjoy a refined travel experience with Kia Carens, an excellent choice for corporate transportation, family holidays, business events, airport pickup and drop, and comfortable outstation cab journeys."
  },
  {
    id: 5,
    name: "Toyota Innova",
    image: "/images/fleet/innova.jpg",
    category: "Comfort MUV",
    seats: "7+1 Seats",
    luggage: "4 Bags",
    ac: "Air Conditioned",
    driver: "Professional Driver",
    description:
      "Enjoy comfortable and convenient journeys with Toyota Innova, ideal for family tours, airport transfers, pilgrimage trips and long-distance outstation travel from Pune."
  },
  {
    id: 6,
    name: "Toyota Innova Crysta",
    image: "/images/fleet/Innova-Crysta.jpg",
    category: "Premium MUV",
    seats: "7+1 Seats",
    luggage: "4 Bags",
    ac: "Air Conditioned",
    driver: "Professional Driver",
    description:
      "Experience premium comfort with Toyota Innova Crysta, perfect for corporate travel, business meetings, family vacations, Pune to Goa cab journeys, airport pickup and drop, and outstation travel."
  },
  {
    id: 7,
    name: "Toyota Innova Hycross",
    image: "/images/fleet/Innova-Hycross.jpg",
    category: "Luxury MUV",
    seats: "7+1 Seats",
    luggage: "4 Bags",
    ac: "Air Conditioned",
    driver: "Professional Driver",
    description:
      "Travel in modern comfort with Toyota Innova Hycross, offering spacious interiors and a refined travel experience for corporate executives, family trips, premium airport transfers and Pan India cab journeys."
  },
  // {
  //   id: 8,
  //   name: "Tempo Traveller",
  //   image: "/images/fleet/Tempo-Traveller.jpg",
  //   category: "Premium Group Traveller",
  //   seats: "12-26 Seats",
  //   luggage: "Group Luggage",
  //   ac: "Air Conditioned",
  //   driver: "Professional Driver",
  //   description:
  //     "Book a spacious Tempo Traveller with National Travels for group outings, family vacations, corporate events, Ashtavinayak Darshan, Jyotirlinga tours, Pune to Goa trips and comfortable long-distance group transportation."
  // },
  // {
  //   id: 9,
  //   name: "Mini Bus",
  //   image: "/images/fleet/Mini-Bus.jpg",
  //   category: "Group Transportation",
  //   seats: "25-32 Seats",
  //   luggage: "Group Luggage",
  //   ac: "Air Conditioned",
  //   driver: "Professional Driver",
  //   description:
  //     "Choose Mini Bus rental from National Travels for large family tours, corporate outings, wedding transportation, school picnics, Konkan Darshan, religious group tours and customized outstation travel packages across India."
  // }
];

const Fleets = () => {
  return (
    <>



      <section className="page-header">
        <div
          className="page-header__bg"
          style={{
            backgroundImage:
              "url(/images/page-header-bg.jpg)",
          }}
        ></div>

        <div className="container">
          <div className="page-header__inner">
           <h3> Our Fleets</h3>
          </div>
        </div>
      </section>


      <section className="nt-fleets-section">

        <div className="container">

          <div className="nt-fleets-heading">

            <span className="nt-fleets-subtitle">
              <i className="fas fa-car-side"></i>
              NATIONAL TRAVELS
            </span>

            <h2>
              Explore Our <span>Premium Fleet</span>
            </h2>

            <div className="nt-fleets-heading-line"></div>

            <p>
              Discover our range of comfortable and spacious
              vehicles for Pune local travel, airport transfers,
              corporate transportation, family tours and
              outstation cab services with National Travels.
            </p>

          </div>

          <div className="row g-4 justify-content-center">

            {fleets.map((car, index) => (

              <div
                className="col-12 col-md-6 col-lg-4"
                key={car.id}
              >

                <article className="nt-fleet-card">

                  <div className="nt-fleet-top">

                    <span className="nt-fleet-category">
                      <i className="fas fa-car"></i>
                      {car.category}
                    </span>

                    <span className="nt-fleet-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                  </div>

                  <div className="nt-fleet-image">

                    <img
                      src={car.image}
                      alt={`${car.name} on rent with National Travels`}
                      width="380"
                      height="255"
                      loading="lazy"
                    />

                  </div>

                  <div className="nt-fleet-content">

                    <div className="nt-fleet-title">

                      <h3>{car.name}</h3>

                      <span className="nt-fleet-title-line"></span>

                    </div>

                    <p className="nt-fleet-description">
                      {car.description}
                    </p>

                    <div className="nt-fleet-features">

                      <div className="nt-fleet-feature">

                        <div className="nt-fleet-icon">
                          <i className="fas fa-users"></i>
                        </div>

                        <div className="nt-fleet-feature-text">
                          <small>Capacity</small>
                          <strong>{car.seats}</strong>
                        </div>

                      </div>

                      <div className="nt-fleet-feature">

                        <div className="nt-fleet-icon">
                          <i className="fas fa-suitcase"></i>
                        </div>

                        <div className="nt-fleet-feature-text">
                          <small>Luggage</small>
                          <strong>{car.luggage}</strong>
                        </div>

                      </div>

                      <div className="nt-fleet-feature">

                        <div className="nt-fleet-icon">
                          <i className="fas fa-snowflake"></i>
                        </div>

                        <div className="nt-fleet-feature-text">
                          <small>Facility</small>
                          <strong>{car.ac}</strong>
                        </div>

                      </div>

                      <div className="nt-fleet-feature">

                        <div className="nt-fleet-icon">
                          <i className="fas fa-user-tie"></i>
                        </div>

                        <div className="nt-fleet-feature-text">
                          <small>Driver</small>
                          <strong>{car.driver}</strong>
                        </div>

                      </div>

                    </div>

                    <div className="nt-fleet-service">

                      <i className="fas fa-map-marked-alt"></i>

                      <span>
                        Local · Airport · Outstation
                      </span>

                    </div>

                  </div>

                  <div className="nt-fleet-footer">

                    <span>
                      <i className="fas fa-shield-alt"></i>
                      Comfortable Travel
                    </span>

                    <span>
                      <i className="fas fa-clock"></i>
                      24×7 Service
                    </span>

                  </div>

                </article>

              </div>

            ))}

          </div>

        </div>

      </section>
    </>
  );
};

export default Fleets;