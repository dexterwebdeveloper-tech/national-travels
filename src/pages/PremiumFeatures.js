
import React from "react";

const PremiumFeatures = () => {
  const leftFeatures = [
    {
      title: "Executive Chauffeur Service",
      icon: "images/features-icon1.svg",
      delay: "100",
      description:
        "Travel with professional chauffeurs who deliver punctual, comfortable, and first-class transportation.",
    },
    {
      title: "Fast & Seamless Booking",
      icon: "images/features-icon3.svg",
      delay: "300",
      description:
        "Reserve your luxury ride in minutes with our quick and hassle-free booking process.",
    },
    // {
    //   title: "Transparent Pricing",
    //   icon: "images/features-icon5.svg",
    //   delay: "500",
    //   description:
    //     "Enjoy clear, upfront rates with no hidden fees or unexpected charges.",
    // },
  ];

  const rightFeatures = [
    {
      title: "Flexible Travel Packages",
      icon: "images/features-icon2.svg",
      delay: "100",
      description:
        "Customized transportation solutions designed to fit your schedule and travel needs.",
    },
    {
      title: "24/7 Customer Assistance",
      icon: "images/features-icon4.svg",
      delay: "300",
      description:
        "Our support team is available around the clock to assist with every journey.",
    },
    // {
    //   title: "Multiple Pick-Up Locations",
    //   icon: "images/features-icon6.svg",
    //   delay: "500",
    //   description:
    //     "Convenient pick-up and drop-off services available across multiple destinations.",
    // },
  ];

  // Reusable Feature Card
  const FeatureCard = ({ feature, direction }) => (
    <div
      className="sisf-sis-icon-with-text--hover sisf-features-contents"
      data-aos={`fade-${direction}`}
      data-aos-delay={feature.delay}
    >
      <div className="sisf-e-inner p-3 sis-radius position-relative">

        {/* Feature Icon */}
        <div className="sis-icon-image">
          <div className="sisf-features-icon-image mb-4">
            <figure>
              <img
                src={feature.icon}
                className="sis-icon"
                alt={feature.title}
              />
            </figure>
          </div>
        </div>

        {/* Feature Content */}
        <div className="sisf-e-content">
          <div className="sisf-sis-e-title mb-2">
            <h3 className="sisf-e-title">
              <span>{feature.title}</span>
            </h3>
          </div>

          <div className="sis-e-text">
            <p className="mb-0">{feature.description}</p>
          </div>
        </div>

      </div>
    </div>
  );

  return (
    <div className="sisf-premium-features-section sisf-page-background section p-0 py-2">
      <div className="container">

        {/* Section Heading */}
        <div className="row align-items-center">

          <div className="col-lg-9">
            <div className="sisf-sis-section-title sis-section-title">

              <span className="sisf-m-subtitle white sis-text-anime-style-3">
                PREMIUM FEATURES
              </span>

              <h2 className="sisf-m-title text-white sis-text-anime-style-3">
                Luxury Features for Every Journey
              </h2>

              <div
                className="sisf-m-text"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <p className="text-white">
                  Experience executive-class transportation with professional
                  chauffeurs, effortless booking, luxury vehicles, and
                  personalized service.
                  <br />
                  We are committed to delivering comfort, safety, reliability,
                  and a first-class travel experience for every journey.
                </p>
              </div>

            </div>
          </div>

          <div className="col-lg-3 text-end">
            <div
              className="sisf-m-button"
              data-aos="fade-left"
              data-aos-delay="300"
            >
              <a href="fleets.html" className="sis-btn-default btn-light">
                Discover Fleet
                <i className="fa-solid fa-arrow-right-long"></i>
              </a>
            </div>
          </div>

        </div>

        {/* Features Content */}
        <div className="row align-items-end">

          {/* Left Features */}
          <div className="col-lg-3 pe-0">

            {leftFeatures.map((feature, index) => (
              <FeatureCard
                key={index}
                feature={feature}
                direction="right"
              />
            ))}

          </div>

          {/* Center Image */}
          <div className="col-lg-6 px-4">
            <div
              className="sisf-e-features-image-center"
              data-aos="zoom-in-up"
              data-aos-delay="400"
            >
              <figure>
                <img
                  src="images/feature-img.png"
                  className="w-100"
                  alt="LimoRide Premium Features"
                />
              </figure>
            </div>
          </div>

          {/* Right Features */}
          <div className="col-lg-3 ps-0">

            {rightFeatures.map((feature, index) => (
              <FeatureCard
                key={index}
                feature={feature}
                direction="left"
              />
            ))}

          </div>

        </div>

      </div>
    </div>
  );
};

export default PremiumFeatures;
