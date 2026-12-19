import React from "react";
import WhyChooseUs from "../components/WhyChooseUs";
import MissionVision from "../components/VisionMission";

const AboutUs = () => {
  return (
    <>
      <section className="page-header">
        <div
          className="page-header__bg"
          style={{
            backgroundImage: "url(/images/page-header-bg.jpg)",
          }}
        ></div>

        <div className="container">
          <div className="page-header__inner">
            <h3>About Us</h3>
          </div>
        </div>
      </section>

      <div className="sis-about-us-section sisf-about-us sisf-section p-0  py-2">
        <div className="container">
          <div className="row align-items-center">

            {/* Left Content */}

            <div className="col-lg-6">
              <div className="sisf-sis-section-title sis-section-title">

                <span className="sisf-m-subtitle sis-text-anime-style-3">
                  ABOUT NATIONAL TRAVELS
                </span>

                <h2 className="sisf-m-title sis-text-anime-style-3">
                  Connecting Destinations, Creating Comfortable Journeys
                </h2>

                <div
                  className="sisf-m-text"
                  data-aos="fade-up"
                  data-aos-delay="100"
                >
                  <p>
                    National Travels is a Pune-based cab rental and
                    transportation service provider dedicated to making
                    every road journey comfortable, convenient, and
                    memorable. Based in Kalewadi, Pimpri-Chinchwad,
                    we offer personalized travel solutions for individuals,
                    families, corporate clients, and travel groups across
                    Maharashtra and India.
                  </p>

                  <p>
                    We specialize in Pune to Goa cab services, Goa to
                    Pune cabs, Konkan tour packages, Pune to Mumbai
                    airport transfers, local cab booking, outstation
                    journeys, corporate employee transportation, and
                    one-way and round-trip cab services. Our flexible
                    travel arrangements are designed to suit different
                    destinations, schedules, and budgets.
                  </p>

                  <p>
                    With a diverse fleet featuring Toyota Innova,
                    Innova Crysta, Innova Hycross, Maruti Ertiga,
                    Kia Carens, Toyota Rumion, Swift Dzire, and Mini
                    Bus options, National Travels focuses on passenger
                    comfort, professional chauffeur service, transparent
                    pricing, and dependable transportation for every
                    travel requirement.
                  </p>
                </div>

                <div
                  className="sisf-m-button pt-4"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <a href="/fleet" className="sis-btn-default">
                    Explore Our Premium Fleet
                    <i className="fa-solid fa-arrow-right-long"></i>
                  </a>
                </div>

              </div>
            </div>

            {/* Right Image */}

            <div className="col-lg-6">
              <div className="sisf-sis-about-image-right">

                <figure className="sis-reveal">
                  <img
                    src="/images/hm2-about-img2.png"
                    className="w-100"
                    alt="National Travels premium cab rental and outstation travel services in Pune"
                    loading="lazy"
                  />
                </figure>

              </div>
            </div>

          </div>

          {/* Bottom Content */}

          <div className="sisf-e-about-bottom-content sisf-about-contents-hovered">
            <div className="row">

              {/* Feature 1 */}

              <div className="col-lg-4 col-md-6">
                <div
                  className="sisf-about-contents sisf-m-page"
                  data-aos="fade-up"
                  data-aos-delay="100"
                >
                  <div className="sisf-e-inner">

                    <div className="sis-icon-image mb-4">
                      <div className="sisf-about-icon-image">
                        <figure>
                          <img
                            src="/images/about-icon-1.svg"
                            alt="National Travels premium vehicle fleet"
                          />
                        </figure>
                      </div>
                    </div>

                    <div className="sisf-e-content">

                      <div className="sisf-sis-e-title mb-2">
                        <h3 className="sisf-e-title">
                          Premium & Diverse Vehicle Fleet
                        </h3>
                      </div>

                      <div className="sisf-e-text">
                        <p className="sisf-page-text-line">
                          Choose from comfortable sedans, spacious MUVs,
                          premium Innova Crysta and Innova Hycross cabs,
                          Ertiga, Kia Carens, Toyota Rumion, and Mini Bus
                          options for airport transfers, family vacations,
                          corporate travel, and long-distance journeys.
                        </p>
                      </div>

                    </div>

                  </div>
                </div>
              </div>

              {/* Feature 2 */}

              <div className="col-lg-4 col-md-6">
                <div
                  className="sisf-about-contents sisf-m-page"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <div className="sisf-e-inner">

                    <div className="sis-icon-image mb-4">
                      <div className="sisf-about-icon-image">
                        <figure>
                          <img
                            src="/images/about-icon-2.svg"
                            className="icon-image"
                            alt="National Travels professional chauffeur services"
                          />
                        </figure>
                      </div>
                    </div>

                    <div className="sisf-e-content">

                      <div className="sisf-sis-e-title mb-2">
                        <h3 className="sisf-e-title">
                          Experienced & Professional Chauffeurs
                        </h3>
                      </div>

                      <div className="sisf-e-text">
                        <p className="sisf-page-text-line">
                          Enjoy comfortable road journeys with experienced
                          chauffeurs who understand local and outstation
                          routes. Our focus on punctuality, courteous
                          service, passenger comfort, and responsible
                          driving helps make every journey convenient
                          and enjoyable.
                        </p>
                      </div>

                    </div>

                  </div>
                </div>
              </div>

              {/* Feature 3 */}

              <div className="col-lg-4 col-md-6">
                <div
                  className="sisf-about-contents sisf-m-page mb-0"
                  data-aos="fade-up"
                  data-aos-delay="500"
                >
                  <div className="sisf-e-inner">

                    <div className="sis-icon-image mb-4">
                      <div className="sisf-about-icon-image">
                        <figure>
                          <img
                            src="/images/about-icon-3.svg"
                            className="icon-image"
                            alt="National Travels customized Pan India cab packages"
                          />
                        </figure>
                      </div>
                    </div>

                    <div className="sisf-e-content">

                      <div className="sisf-sis-e-title mb-2">
                        <h3 className="sisf-e-title">
                          Flexible Packages & Pan India Travel
                        </h3>
                      </div>

                      <div className="sisf-e-text">
                        <p className="sisf-page-text-line mb-0">
                          Discover customized travel packages for Pune
                          to Goa, Goa to Pune, Konkan Darshan, religious
                          tours, weekend getaways, corporate events,
                          and interstate journeys. Select convenient
                          one-way or round-trip cab options according
                          to your travel plans and budget.
                        </p>
                      </div>

                    </div>

                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      <WhyChooseUs />
      <MissionVision />
    </>
  );
};

export default AboutUs;