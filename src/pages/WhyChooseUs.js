import React from "react";

const WhyChooseUs = () => {
  const features = [
    {
      title: "Premium & Well-Maintained Fleet",
      icon: "/images/about-icon-1.svg",
      delay: "100",
      description:
        "Choose from Toyota Innova, Innova Crysta, Innova Hycross, and Maruti Ertiga for comfortable local journeys, corporate travel, family vacations, and long-distance trips.",
    },
    {
      title: "Experienced & Professional Chauffeurs",
      icon: "/images/about-icon-2.svg",
      delay: "300",
      description:
        "Enjoy comfortable and convenient road journeys with experienced chauffeurs who prioritize passenger safety, punctuality, courteous service, and travel comfort.",
    },
    {
      title: "24/7 Cab Booking & Travel Assistance",
      icon: "/images/why-choose-icon-1.svg",
      delay: "500",
      description:
        "Plan your early morning airport transfers, late-night journeys, emergency travel, and outstation trips with convenient booking options and round-the-clock assistance.",
    },
    // {
    //   title: "Flexible Packages & Pan India Connectivity",
    //   icon: "/images/why-choose-icon-2.svg",
    //   delay: "700",
    //   description:
    //     "Explore destinations across India with customized one-way cab services, round-trip packages, corporate transportation, pilgrimage tours, and family holiday travel solutions.",
    // },
  ];

  return (
    <div className="sis-why-choose-us-section section p-0 py-2">
      <div className="container">

        {/* Section Heading */}

        <div className="row align-items-end">

          <div className="col-lg-6">
            <div className="sisf-sis-section-title sis-section-title">

              <span className="sisf-m-subtitle sis-text-anime-style-3">
                WHY CHOOSE NATIONAL TRAVELS
              </span>

              <h2 className="sisf-m-title sis-text-anime-style-3">
                Your Journey, Our Commitment to Comfort & Excellence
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
                <p className="mt-0">
                  National Travels combines premium vehicles,
                  professional chauffeurs, transparent pricing,
                  and personalized travel solutions to make every
                  journey comfortable and convenient. Whether you
                  need a local cab, Mumbai airport transfer,
                  corporate transportation, Pune to Goa cab, or
                  a nationwide outstation tour, we are committed
                  to delivering a memorable travel experience.
                </p>
              </div>

              <div
                className="sisf-m-button pt-4"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <a href="/services" className="sis-btn-default">
                  Explore Our Services
                  <i className="fa-solid fa-arrow-right-long"></i>
                </a>
              </div>

            </div>
          </div>

        </div>

        {/* Main Content */}

        <div className="row">

          {/* Left Image and Travel Highlights */}

          <div className="col-lg-6">

            <div className="sisf-sis-why-choose-us-image-left position-relative">

              <div className="sis-why-choose-us-image-left">

                <figure className="sis-image-anime sis-reveal">

                  <img
                    src="/images/why-choose-left-image.png"
                    className="w-100"
                    alt="National Travels premium cab rental and outstation transportation service"
                    loading="lazy"
                  />

                </figure>

              </div>

              {/* Travel Highlights */}

              <div
                className="sisf-sis-page-rating-part-bottom sis-radius sis-primary-background"
                data-aos="zoom-in-left"
                data-aos-delay="500"
              >

                <div className="sisf-e-inner p-4">

                  {/* Customer Assistance */}

                  <div className="sis-counter-item">

                    <div className="sis-users-image mb-2">

                      <figure>
                        <img
                          src="/images/user-image.png"
                          alt="National Travels customers"
                        />
                      </figure>

                    </div>

                    <div className="sis-counter-title">

                      <h2 className="d-flex align-items-center">

                        <span className="sis-counter text-white">
                          24
                        </span>

                        <span className="sisf-digit-label text-white">
                          {" "}× 7
                        </span>

                      </h2>

                    </div>

                    <div className="sis-counter-content">

                      <span className="sisf-content text-white">
                        Cab Booking & Customer Support
                      </span>

                    </div>

                  </div>

                  <div className="sisf-m-divider"></div>

                  {/* Nationwide Travel Network */}

                  <div className="sis-counter-item">

                    <div className="sis-google-image mb-2">

                      <figure>
                        <i
                          className="fa-solid fa-map-location-dot text-white"
                          style={{ fontSize: "35px" }}
                          aria-hidden="true"
                        ></i>
                      </figure>

                    </div>

                    <div className="sis-counter-title">

                      <h2 className="d-flex align-items-center gap-2">

                        <span className="sis-counter text-white">
                          Pan
                        </span>

                        <span className="sisf-digit-label text-white">
                          India
                        </span>

                      </h2>

                    </div>

                    <div className="sis-counter-content">

                      <span className="sisf-content text-white">
                        Nationwide Cab Connectivity
                      </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* Right Feature List */}

          <div className="col-lg-6">

            {features.map((feature, index) => (

              <div
                className={`sis-why-choose-hover-item position-relative ${
                  index === features.length - 1 ? "mb-0" : ""
                }`}
                data-aos="fade-left"
                data-aos-delay={feature.delay}
                key={index}
              >

                <div className="sisf-e-inner">

                  <div className="sisf-inner d-flex align-items-center gap-4">

                    {/* Feature Icon */}

                    <div className="sis-icon-image">

                      <div className="sisf-m-page-icon-image">

                        <figure>

                          <img
                            src={feature.icon}
                            alt={feature.title}
                          />

                        </figure>

                      </div>

                    </div>

                    {/* Feature Content */}

                    <div className="sisf-e-contents">

                      <div className="sisf-sis-e-title mb-2">

                        <h2 className="sisf-e-title sis-comman-title">
                          {feature.title}
                        </h2>

                      </div>

                      <div className="sis-m-text">

                        <p className="mb-0">
                          {feature.description}
                        </p>

                      </div>

                    </div>

                  </div>

                </div>

                {/* Background Image */}

                <div className="sisf-background-image">

                  <figure>

                    <img
                      src="/images/why-choose-list-bg.png"
                      className="sis-radius"
                      alt=""
                    />

                  </figure>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>
    </div>
  );
};

export default WhyChooseUs;