
// import React from "react";

// const WhatWeDo = () => {
//   const features = [
//     {
//       title: "Choose Your Luxury Vehicle",
//       icon: "images/what-we-do-icon-1.svg",
//       delay: "100",
//       description:
//         "Explore our premium fleet of sedans, SUVs, and limousines to find the perfect ride for your travel needs.",
//     },
//     {
//       title: "Travel With Confidence",
//       icon: "images/what-we-do-icon-2.svg",
//       delay: "300",
//       description:
//         "Enjoy a smooth and comfortable journey with professional chauffeurs, reliable service, and exceptional customer care.",
//     },
//   ];

//   return (
//     <div className="sisf-what-we-do-section section p-0 py-2">
//       <div className="container">
//         <div className="row">

//           {/* Left Content */}
//           <div className="col-lg-7">

//             {/* Section Heading */}
//             <div className="sisf-sis-section-title sis-section-title">
//               <span className="sisf-m-subtitle sis-text-anime-style-3">
//                 WHAT WE DO
//               </span>

//               <h2 className="sisf-m-title sis-text-anime-style-3">
//                 Luxury Transportation Made Simple & Convenient
//               </h2>

//               <div
//                 className="sisf-m-text"
//                 data-aos="fade-up"
//                 data-aos-delay="100"
//               >
//                 <p>
//                   Experience hassle-free transportation with luxury vehicles,
//                   professional chauffeurs, and reliable service
//                   <br />
//                   tailored to every journey.
//                 </p>
//               </div>
//             </div>

//             {/* Feature Cards */}
//             <div className="sisf-m-page-bottom-content">
//               <div className="row">

//                 {features.map((feature, index) => (
//                   <div className="col-md-6" key={index}>
//                     <div
//                       className={`sisf-m-page-contents sisf-m-page ${
//                         index === 1 ? "right" : ""
//                       }`}
//                       data-aos="fade-up"
//                       data-aos-delay={feature.delay}
//                     >
//                       <div className="sisf-e-inner">

//                         {/* Feature Icon */}
//                         <div className="sis-icon-image mb-4">
//                           <div className="sisf-m-page-icon-image">
//                             <figure>
//                               <img
//                                 src={feature.icon}
//                                 className="icon-image"
//                                 alt={feature.title}
//                               />
//                             </figure>
//                           </div>
//                         </div>

//                         {/* Feature Content */}
//                         <div className="sisf-e-content">

//                           <div className="sisf-sis-e-title mb-2">
//                             <h3 className="sisf-e-title">
//                               {feature.title}
//                             </h3>
//                           </div>

//                           <div className="sisf-e-text">
//                             <p className="sisf-page-text-line mb-3">
//                               {feature.description}
//                             </p>
//                           </div>

//                           <div className="sisf-m-btn">
//                             <a href="/about-us" className="sis-btn-outlined">
//                               Learn More
//                               <i className="fa-solid fa-arrow-right-long"></i>
//                             </a>
//                           </div>

//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 ))}

//                 {/* Bottom Button */}
//                 <div className="col-12">
//                   <div
//                     className="sisf-m-button pt-4 mt-4"
//                     data-aos="fade-up"
//                     data-aos-delay="500"
//                   >
//                     <a href="/about-us" className="sis-btn-default">
//                       Reserve Your Luxury Ride
//                       <i className="fa-solid fa-arrow-right-long"></i>
//                     </a>
//                   </div>
//                 </div>

//               </div>
//             </div>
//           </div>

//           {/* Right Image */}
//           <div className="col-lg-5">
//             <div className="sisf-e-what-we-do-image-right position-relative">

//               <figure className="sis-image-anime sis-reveal">
//                 <img
//                   src="images/what-we-do2.png"
//                   className="w-100 sis-radius"
//                   alt="LimoRide"
//                 />
//               </figure>

//               {/* Customer Satisfaction Counter */}
//               <div
//                 className="sisf-e-what-we-do-content-rightside sis-primary-background p-4 sis-radius"
//                 data-aos="zoom-in-left"
//                 data-aos-delay="500"
//               >
//                 <div className="sis-counter-item d-flex align-items-center gap-4">

//                   <div className="sis-counter-title">
//                     <h2 className="d-flex align-items-center">
//                       <span className="sis-counter text-white">
//                         98
//                       </span>

//                       <span className="sisf-digit-label text-white">
//                         %
//                       </span>
//                     </h2>
//                   </div>

//                   <div className="sis-counter-content">
//                     <span className="sisf-content text-white">
//                       Customer Satisfaction
//                       <br />
//                       Rate
//                     </span>
//                   </div>

//                 </div>
//               </div>

//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default WhatWeDo;


import React from "react";
import { Link } from "react-router-dom";
import "./WhatWeDo.css";

const features = [
  {
    id: 1,
    title: "Choose Your Perfect Cab",
    icon: "/images/what-we-do-icon-1.svg",
    theme: "blue",
    delay: "100",
    link: "/our-fleet",
    button: "Explore Our Fleet",
    description:
      "Choose from Swift Dzire, Ertiga, Toyota Rumion, Kia Carens, Innova Crysta, Hycross, Tempo Traveller and Mini Bus for comfortable journeys.",
  },
  {
    id: 2,
    title: "Travel Across India",
    icon: "/images/what-we-do-icon-2.svg",
    theme: "orange",
    delay: "300",
    link: "/services",
    button: "Explore Our Services",
    description:
      "Enjoy convenient Goa to Pune cabs, Pune to Goa taxis, airport transfers, corporate transportation, family vacations and customized outstation trips.",
  },
];

const travelServices = [
  {
    id: 1,
    title: "Airport Transfers",
    description: "Convenient Pickup & Drop",
    icon: "fa-plane-departure",
    theme: "blue",
  },
  {
    id: 2,
    title: "Corporate Travel",
    description: "Business & Employee Travel",
    icon: "fa-briefcase",
    theme: "orange",
  },
  {
    id: 3,
    title: "Pan India Cab Service",
    description: "Explore More Destinations",
    icon: "fa-map-location-dot",
    theme: "yellow",
  },
];

const whatsappUrl =
  "https://wa.me/918177916099?text=" +
  encodeURIComponent(
    "Hello National Travels Team,\n\nI would like to book a cab. Please share the available vehicles, rental pricing and booking details.\n\nThank you!"
  );

const WhatWeDo = () => {
  return (
    <section className="nt-wwd-section">
      <div className="container">
        <div className="row g-4 align-items-center">

          <div className="col-12 col-lg-7">

            <div
              className="nt-wwd-heading"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <span className="nt-wwd-subtitle">
                <i className="fa-solid fa-route"></i>
                WHAT WE DO · NATIONAL TRAVELS
              </span>

              <h2>
                Connecting Destinations,
                <span> Creating Comfortable Journeys</span>
              </h2>

              <div className="nt-wwd-heading-line">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <p>
                National Travels brings you convenient cab rental
                solutions for every journey. From the beautiful beaches
                of Goa to Pune, Mumbai and destinations across India,
                we offer personalized travel services for families,
                corporate clients, tourists and groups.
              </p>
            </div>

            <div className="row g-3">

              {features.map((feature) => (
                <div
                  className="col-12 col-md-6"
                  key={feature.id}
                >
                  <div
                    className={`nt-wwd-card nt-wwd-${feature.theme}`}
                    data-aos="fade-up"
                    data-aos-delay={feature.delay}
                  >
                    <div className="nt-wwd-card-top">

                      <div className="nt-wwd-card-icon">
                        <img
                          src={feature.icon}
                          alt=""
                          loading="lazy"
                        />
                      </div>

                      <span className="nt-wwd-card-number">
                        0{feature.id}
                      </span>

                    </div>

                    <div className="nt-wwd-card-content">

                      <h3>{feature.title}</h3>

                      <div className="nt-wwd-card-line"></div>

                      <p>{feature.description}</p>

                    </div>

                    <Link
                      to={feature.link}
                      className="nt-wwd-card-link"
                    >
                      {feature.button}

                      <span>
                        <i className="fa-solid fa-arrow-right-long"></i>
                      </span>
                    </Link>

                  </div>
                </div>
              ))}

            </div>

            <div
              className="nt-wwd-buttons"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              <Link
                to="/about-us"
                className="nt-wwd-primary-btn"
              >
                Discover National Travels
                <i className="fa-solid fa-arrow-right-long"></i>
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nt-wwd-book-btn"
              >
                <i className="fa-brands fa-whatsapp"></i>
                Book Your Cab
              </a>
            </div>

          </div>

          <div className="col-12 col-lg-5">

            <div
              className="nt-wwd-image-card"
              data-aos="fade-up"
              data-aos-delay="300"
            >

              <div className="nt-wwd-image-wrapper">

                <img
                  src="/images/what-we-do2.png"
                  alt="National Travels premium cab service for Goa and Pune journeys"
                  className="nt-wwd-main-image"
                  loading="lazy"
                />

                <div className="nt-wwd-image-badge">
                  <i className="fa-solid fa-car-side"></i>

                  <div>
                    <strong>Premium Cab Travel</strong>
                    <small>Comfort in Every Journey</small>
                  </div>
                </div>

              </div>

              <div className="nt-wwd-route-box">

                <span className="nt-wwd-route-label">
                  OUR SPECIALIZED CAB ROUTES
                </span>

                <div className="nt-wwd-route-cities">

                  <Link to="/goa-to-pune-cabs">
                    <i className="fa-solid fa-umbrella-beach"></i>
                    <strong>Goa</strong>
                  </Link>

                  <div className="nt-wwd-route-arrow">
                    <i className="fa-solid fa-right-left"></i>
                  </div>

                  <Link to="/pune-to-goa-cab">
                    <i className="fa-solid fa-city"></i>
                    <strong>Pune</strong>
                  </Link>

                </div>

                <p>
                  One Way Cabs · Round Trips · Airport Transfers
                </p>

                <div className="nt-wwd-route-links">

                  <Link to="/goa-to-pune-cabs">
                    Goa to Pune Cab
                    <i className="fa-solid fa-arrow-right"></i>
                  </Link>

                  <Link to="/pune-to-goa-cab">
                    Pune to Goa Cab
                    <i className="fa-solid fa-arrow-right"></i>
                  </Link>

                </div>

              </div>

              <div className="nt-wwd-color-strip">
                <span></span>
                <span></span>
                <span></span>
              </div>

            </div>

          </div>

        </div>

        <div className="nt-wwd-service-section">

          <div className="row g-3">

            {travelServices.map((service, index) => (
              <div
                className="col-12 col-md-4"
                key={service.id}
              >
                <div
                  className={`nt-wwd-service-card nt-wwd-${service.theme}`}
                  data-aos="fade-up"
                  data-aos-delay={(index + 1) * 100}
                >

                  <div className="nt-wwd-service-icon">
                    <i className={`fa-solid ${service.icon}`}></i>
                  </div>

                  <div className="nt-wwd-service-content">
                    <h4>{service.title}</h4>
                    <p>{service.description}</p>
                  </div>

                  <i className="fa-solid fa-check nt-wwd-service-check"></i>

                </div>
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default WhatWeDo;