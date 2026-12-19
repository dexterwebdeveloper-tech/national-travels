
import React from "react";

const WhatWeDo = () => {
  const features = [
    {
      title: "Choose Your Luxury Vehicle",
      icon: "images/what-we-do-icon-1.svg",
      delay: "100",
      description:
        "Explore our premium fleet of sedans, SUVs, and limousines to find the perfect ride for your travel needs.",
    },
    {
      title: "Travel With Confidence",
      icon: "images/what-we-do-icon-2.svg",
      delay: "300",
      description:
        "Enjoy a smooth and comfortable journey with professional chauffeurs, reliable service, and exceptional customer care.",
    },
  ];

  return (
    <div className="sisf-what-we-do-section section p-0 py-2">
      <div className="container">
        <div className="row">

          {/* Left Content */}
          <div className="col-lg-7">

            {/* Section Heading */}
            <div className="sisf-sis-section-title sis-section-title">
              <span className="sisf-m-subtitle sis-text-anime-style-3">
                WHAT WE DO
              </span>

              <h2 className="sisf-m-title sis-text-anime-style-3">
                Luxury Transportation Made Simple & Convenient
              </h2>

              <div
                className="sisf-m-text"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <p>
                  Experience hassle-free transportation with luxury vehicles,
                  professional chauffeurs, and reliable service
                  <br />
                  tailored to every journey.
                </p>
              </div>
            </div>

            {/* Feature Cards */}
            <div className="sisf-m-page-bottom-content">
              <div className="row">

                {features.map((feature, index) => (
                  <div className="col-md-6" key={index}>
                    <div
                      className={`sisf-m-page-contents sisf-m-page ${
                        index === 1 ? "right" : ""
                      }`}
                      data-aos="fade-up"
                      data-aos-delay={feature.delay}
                    >
                      <div className="sisf-e-inner">

                        {/* Feature Icon */}
                        <div className="sis-icon-image mb-4">
                          <div className="sisf-m-page-icon-image">
                            <figure>
                              <img
                                src={feature.icon}
                                className="icon-image"
                                alt={feature.title}
                              />
                            </figure>
                          </div>
                        </div>

                        {/* Feature Content */}
                        <div className="sisf-e-content">

                          <div className="sisf-sis-e-title mb-2">
                            <h3 className="sisf-e-title">
                              {feature.title}
                            </h3>
                          </div>

                          <div className="sisf-e-text">
                            <p className="sisf-page-text-line mb-3">
                              {feature.description}
                            </p>
                          </div>

                          <div className="sisf-m-btn">
                            <a href="/about-us" className="sis-btn-outlined">
                              Learn More
                              <i className="fa-solid fa-arrow-right-long"></i>
                            </a>
                          </div>

                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Bottom Button */}
                <div className="col-12">
                  <div
                    className="sisf-m-button pt-4 mt-4"
                    data-aos="fade-up"
                    data-aos-delay="500"
                  >
                    <a href="/about-us" className="sis-btn-default">
                      Reserve Your Luxury Ride
                      <i className="fa-solid fa-arrow-right-long"></i>
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="col-lg-5">
            <div className="sisf-e-what-we-do-image-right position-relative">

              <figure className="sis-image-anime sis-reveal">
                <img
                  src="images/what-we-do2.png"
                  className="w-100 sis-radius"
                  alt="LimoRide"
                />
              </figure>

              {/* Customer Satisfaction Counter */}
              <div
                className="sisf-e-what-we-do-content-rightside sis-primary-background p-4 sis-radius"
                data-aos="zoom-in-left"
                data-aos-delay="500"
              >
                <div className="sis-counter-item d-flex align-items-center gap-4">

                  <div className="sis-counter-title">
                    <h2 className="d-flex align-items-center">
                      <span className="sis-counter text-white">
                        98
                      </span>

                      <span className="sisf-digit-label text-white">
                        %
                      </span>
                    </h2>
                  </div>

                  <div className="sis-counter-content">
                    <span className="sisf-content text-white">
                      Customer Satisfaction
                      <br />
                      Rate
                    </span>
                  </div>

                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default WhatWeDo;
