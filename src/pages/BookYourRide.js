import React from "react";

const BookYourRide = () => {
  const bookingFeatures = [
    "Easy & Convenient Online Cab Booking",
    "Experienced & Professional Chauffeurs",
    "Premium & Well-Maintained Vehicles",
    "Transparent & Flexible Travel Packages",
    "24/7 Cab Booking Assistance",
    "Comfortable & Reliable Road Journeys",
  ];

  const counters = [
    {
      number: "8",
      label: "+",
      title: "Vehicle Options",
      delay: "100",
    },
    {
      number: "24",
      label: "×7",
      title: "Travel & Booking Assistance",
      delay: "300",
    },
    {
      number: "2",
      label: " Way",
      title: "One-Way & Round-Trip Services",
      delay: "500",
    },
    {
      number: "Pan",
      label: " India",
      title: "Nationwide Cab Connectivity",
      delay: "700",
    },
  ];

  return (
    <div className="sis-book-your-ride-section">
      <div className="sis-book-your-ride-background section">
        <div className="container">

          <div className="row">

            {/* Section Heading */}

            <div className="col-12">
              <div className="sisf-sis-section-title text-center sis-section-title">

                <span className="sisf-m-subtitle white sis-text-anime-style-3">
                  BOOK YOUR RIDE WITH NATIONAL TRAVELS
                </span>

                <h2 className="sisf-m-title text-white sis-text-anime-style-3">
                  Your Next Destination Begins with National Travels
                </h2>

                <div
                  className="sisf-m-text"
                  data-aos="fade-up"
                  data-aos-delay="100"
                >
                  <p className="text-white">
                    Book your preferred cab with National Travels for
                    Pune to Mumbai airport transfers, Pune to Goa trips,
                    corporate transportation, family vacations, pilgrimage
                    tours, and Pan India outstation journeys.
                    <br />
                    Enjoy premium vehicles, professional chauffeurs,
                    flexible travel packages, and convenient booking
                    assistance for a comfortable road travel experience.
                  </p>
                </div>

              </div>
            </div>

            {/* Booking Features */}

            <div className="col-12">

              <div className="sisf-sis-listing-items d-flex justify-content-center align-items-center gap-4 flex-wrap mb-3">

                {bookingFeatures.slice(0, 3).map((feature, index) => (
                  <p
                    className="mb-2"
                    data-aos="fade-up"
                    data-aos-delay={100 + index * 200}
                    key={feature}
                  >
                    <span className="text-white">
                      <i className="fa-solid pe-3 fa-check"></i>
                    </span>

                    <span className="text-white">
                      {feature}
                    </span>
                  </p>
                ))}

              </div>

              <div className="sisf-sis-listing-items d-flex justify-content-center align-items-center gap-4 flex-wrap">

                {bookingFeatures.slice(3, 6).map((feature, index) => (
                  <p
                    className="mb-2"
                    data-aos="fade-up"
                    data-aos-delay={100 + index * 200}
                    key={feature}
                  >
                    <span className="text-white">
                      <i className="fa-solid pe-3 fa-check"></i>
                    </span>

                    <span className="text-white">
                      {feature}
                    </span>
                  </p>
                ))}

              </div>

            </div>

            {/* Booking Button */}

            <div className="col-12 d-flex justify-content-center align-items-center">

              <div
                className="sisf-m-button pt-4 mt-4"
                data-aos="fade-up"
                data-aos-delay="500"
              >
                <a
                  href="/enquiry"
                  className="sis-btn-default btn-light"
                >
                  Book Your Cab Now
                  <i className="fa-solid fa-arrow-right-long"></i>
                </a>
              </div>

            </div>

          </div>

          {/* Counters Section */}

          <div className="sis-book-your-ride-counters">
            <div className="row">

              {counters.map((counter) => (
                <div
                  className="col-md-3 col-6"
                  key={counter.title}
                >

                  <div
                    className="sis-counter-item"
                    data-aos="fade-up"
                    data-aos-delay={counter.delay}
                  >

                    {/* Counter Number */}

                    <div className="sis-counter-title mb-3">

                      <h2 className="d-flex align-items-center">

                        <span className="sis-counter text-white">
                          {counter.number}
                        </span>

                        <span className="sisf-digit-label text-white">
                          {counter.label}
                        </span>

                      </h2>

                    </div>

                    {/* Counter Description */}

                    <div className="sis-counter-content">

                      <span className="sisf-content text-white">
                        {counter.title}
                      </span>

                    </div>

                  </div>

                </div>
              ))}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default BookYourRide;