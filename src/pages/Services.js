import React from "react";

const Services = () => {
  const services = [
    {
      title: "24/7 Available Cab Service",
      image: "/images/Services/24-7-Available-Cab-Service.jpg",
      delay: "100",
      description:
        "Enjoy convenient cab booking for early morning journeys, late-night travel, airport transfers, local trips, and outstation transportation with National Travels.",
    },
    {
      title: "Cab Hire for Events",
      image: "/images/Services/Cab-Hire-For-Event.jpg",
      delay: "300",
      description:
        "Arrange comfortable cab transportation for weddings, corporate events, business conferences, family functions, and special occasions with flexible rental packages.",
    },
    // {
    //   title: "Corporate Employee Cab Service",
    //   image: "/images/Services/Corporate-Employee-cab.jpg",
    //   delay: "500",
    //   description:
    //     "Simplify corporate transportation with daily employee pickup and drop services, monthly cab rentals, executive travel, and customized office transportation solutions.",
    // },
    {
      title: "Online Cab Booking Service",
      image: "/images/Services/online-cab-service.jpg",
      delay: "100",
      description:
        "Book your preferred cab conveniently for local travel, airport transfers, one-way journeys, and round-trip packages with personalized booking assistance.",
    },
    {
      title: "Outstation Cab Service",
      image: "/images/Services/Outstation-cab.jpg",
      delay: "300",
      description:
        "Explore popular destinations with comfortable outstation cabs for family vacations, weekend trips, pilgrimage tours, business journeys, and sightseeing packages.",
    },
    {
      title: "Pan India Cab Service",
      image: "/images/Services/Pan-India-cab.jpg",
      delay: "500",
      description:
        "Travel across India with customized long-distance cab rental solutions, interstate transportation, multi-city tours, and professional chauffeur-driven vehicles.",
    },
    {
      title: "Pune to Goa Cab Service",
      image: "/images/Services/Pune-goa-Cab-Service.jpg",
      delay: "100",
      description:
        "Experience a comfortable Pune to Goa road journey with premium Innova Crysta, Innova Hycross, and Ertiga cabs for one-way transfers, round trips, and family holidays.",
    },
  ];

  return (
    <div className="sis-our-services-section sisf-page-background sisf-section p-0 py-2">
      <div className="container">

        {/* Section Header */}

        <div className="row align-items-end">

          <div className="col-lg-6">
            <div className="sisf-sis-section-title sis-section-title">

              <span className="sisf-m-subtitle white sis-text-anime-style-3">
                NATIONAL TRAVELS SERVICES
              </span>

              <h2 className="sisf-m-title text-white sis-text-anime-style-3">
                Comfortable Journeys, Premium Cabs & Nationwide Travel Solutions
              </h2>

            </div>
          </div>

          <div className="col-lg-6">
            <div className="sisf-sis-section-title sis-section-title">

              <div
                className="sisf-m-text"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <p className="text-white mt-0">
                  National Travels offers personalized cab rental and
                  transportation services for corporate employees,
                  airport transfers, special events, outstation journeys,
                  family vacations, and Pan India tours. Experience
                  convenient booking, comfortable vehicles, professional
                  chauffeurs, and flexible travel packages designed
                  around your requirements.
                </p>
              </div>

              <div
                className="sisf-m-button mt-3 pt-4"
                data-aos="fade-up"
                data-aos-delay="500"
              >
                <a
                  href="/services"
                  className="sis-btn-default btn-light"
                >
                  Explore All Services
                  <i className="fa-solid fa-arrow-right-long"></i>
                </a>
              </div>

            </div>
          </div>

        </div>

        {/* Services List */}

        <div className="row justify-content-center">

          {services.map((service, index) => (
            <div
              className="col-12 col-lg-4 col-md-6"
              key={index}
            >

              <div
                className={`sisf-sis-e-service-list bg-white p-2 sis-radius ${
                  index === services.length - 1 ? "mb-0" : ""
                }`}
                data-aos="fade-up"
                data-aos-delay={service.delay}
              >

                <div className="sisf-e-inner sis-radius">

                  {/* Service Image */}

                  <div className="sisf-service-image">

                    <figure className="sis-image-anime">

                      <img
                        src={service.image}
                        className="w-100 sis-radius"
                        alt={`${service.title} - National Travels`}
                        loading="lazy"
                        width="350"
                        height="250"
                      />

                    </figure>

                  </div>

                  {/* Service Content */}

                  <div className="sisf-e-content position-relative">

                    <div className="sisf-sis-e-title">

                      <h3 className="sisf-e-title mb-2">

                        <span className="sisf-e-colored">
                          {service.title}
                        </span>

                      </h3>

                      <div className="sisf-m-text">

                        <p className="sisf-page-text-line">
                          {service.description}
                        </p>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
};

export default Services;