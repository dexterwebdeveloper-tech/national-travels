import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
  Autoplay,
  Keyboard,
  A11y,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import "./VehicleFleet.css";

const vehicles = [
  {
    id: 4,
    name: "Maruti Suzuki Ertiga",
    type: "Family MUV",
    image: "/images/fleet/Maruti-Ertiga.jpg",
    passengers: "6 + Driver",
    facility: "AC Cab",
    description:
      "A comfortable and economical vehicle for family outings, weekend getaways, local cab bookings, and affordable outstation travel.",
  },
  
  {
    id: 2,
    name: "Toyota Innova Crysta",
    type: "Premium MUV",
    image: "/images/fleet/Innova-Crysta.jpg",
    passengers: "7 + Driver",
    facility: "AC Cab",
    description:
      "Experience premium interiors, excellent ride comfort, and spacious seating for corporate transportation, family holidays, and long-distance journeys.",
  },
  {
    id: 3,
    name: "Toyota Innova Hycross",
    type: "Luxury MUV",
    image: "/images/fleet/Innova-Hycross.jpg",
    passengers: "7 + Driver",
    facility: "AC Cab",
    description:
      "Discover modern interiors and enhanced passenger comfort for executive travel, airport transfers, interstate trips, and premium family vacations.",
  },
  {
    id: 1,
    name: "Toyota Innova",
    type: "Premium MUV",
    image: "/images/fleet/innova.jpg",
    passengers: "7 + Driver",
    facility: "AC Cab",
    description:
      "Enjoy spacious seating and comfortable road travel for family vacations, airport transfers, pilgrimage tours, and outstation journeys.",
  },
  {
    id: 5,
    name: "Kia Carens",
    type: "Premium MUV",
    image: "/images/fleet/kia.jpg",
    passengers: "6 + Driver",
    facility: "AC Cab",
    description:
      "Travel in comfort with modern interiors, spacious seating, and convenient transportation for corporate meetings, family trips, and airport journeys.",
  },
  // {
  //   id: 6,
  //   name: "Mini Bus",
  //   type: "Group Transportation",
  //   image: "/images/fleet/Mini-Bus.jpg",
  //   passengers: "Group Seating",
  //   facility: "Group Travel",
  //   description:
  //     "An ideal transportation solution for corporate events, wedding functions, educational trips, group vacations, and customized sightseeing tours.",
  // },
  // {
  //   id: 7,
  //   name: "Maruti Suzuki Swift Dzire",
  //   type: "Comfort Sedan",
  //   image: "/images/fleet/Swift-Dzire.jpg",
  //   passengers: "4 + Driver",
  //   facility: "AC Cab",
  //   description:
  //     "Choose convenient and affordable sedan transportation for daily travel, airport pickup and drop, business meetings, and outstation journeys.",
  // },
  {
    id: 8,
    name: "Toyota Rumion",
    type: "Family MUV",
    image: "/images/fleet/Toyota-Rumion.jpg",
    passengers: "6 + Driver",
    facility: "AC Cab",
    description:
      "Enjoy comfortable family transportation with spacious interiors, flexible travel packages, and convenient local and long-distance cab rental services.",
  },
];

const VehicleFleet = () => {
  const [isPlaying, setIsPlaying] = React.useState(true);
  const swiperRef = React.useRef(null);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const handleMotionPreference = () => {
      if (mediaQuery.matches) {
        swiperRef.current?.autoplay?.stop();
        setIsPlaying(false);
      }
    };

    handleMotionPreference();

    mediaQuery.addEventListener(
      "change",
      handleMotionPreference
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleMotionPreference
      );
    };
  }, []);

  const toggleAutoplay = () => {
    const swiper = swiperRef.current;

    if (!swiper || swiper.destroyed) return;

    if (isPlaying) {
      swiper.autoplay.stop();
      setIsPlaying(false);
    } else {
      swiper.autoplay.start();
      setIsPlaying(true);
    }
  };

  return (
    <section className="nt-fleet-section">
      <div className="container">

        <div className="nt-fleet-heading">

          <span className="nt-fleet-subtitle">
            <i
              className="fa-solid fa-car-side"
              aria-hidden="true"
            ></i>
            NATIONAL TRAVELS FLEET
          </span>

          <h2>
            Find Your Perfect
            <span> Travel Companion</span>
          </h2>

          <div className="nt-fleet-heading-line"></div>

          <p>
            Explore our diverse fleet of comfortable sedans,
            premium MUVs, spacious family vehicles, and group
            transportation options. National Travels offers
            personalized cab rental solutions for airport
            transfers, corporate travel, outstation journeys,
            and Pan India tours.
          </p>

        </div>

        <div className="nt-fleet-slider-wrapper">

          <Swiper
            modules={[
              Navigation,
              Pagination,
              Autoplay,
              Keyboard,
              A11y,
            ]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            className="nt-fleet-swiper"
            slidesPerView={1}
            spaceBetween={20}
            slidesPerGroup={1}
            loop={true}
            speed={750}
            grabCursor={true}
            watchOverflow={true}
            navigation={true}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            keyboard={{
              enabled: true,
              onlyInViewport: true,
            }}
            a11y={{
              enabled: true,
              prevSlideMessage: "Previous vehicle",
              nextSlideMessage: "Next vehicle",
            }}
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 15,
              },
              576: {
                slidesPerView: 2,
                spaceBetween: 18,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 22,
              },
              992: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
              1400: {
                slidesPerView: 3,
                spaceBetween: 28,
              },
            }}
          >

            {vehicles.map((vehicle, index) => (

              <SwiperSlide key={vehicle.id}>

                <article
                  className={`nt-fleet-card nt-fleet-theme-${
                    (index % 4) + 1
                  }`}
                >

                  <div className="nt-fleet-image">

                    <span className="nt-fleet-type">
                      {vehicle.type}
                    </span>

                    <span className="nt-fleet-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <figure>

                      <img
                        src={vehicle.image}
                        alt={`${vehicle.name} on rent in Pune - National Travels`}
                        loading="lazy"
                        width="380"
                        height="255"
                      />

                    </figure>

                  </div>

                  <div className="nt-fleet-body">

                    <div className="nt-fleet-car-icon">

                      <i
                        className={`fa-solid ${
                          vehicle.name === "Mini Bus"
                            ? "fa-bus"
                            : "fa-car-side"
                        }`}
                        aria-hidden="true"
                      ></i>

                    </div>

                    <h3>{vehicle.name}</h3>

                    <div className="nt-fleet-title-line"></div>

                    <p>{vehicle.description}</p>

                    <div className="nt-fleet-features">

                      <div className="nt-fleet-feature">

                        <div className="nt-fleet-feature-icon">

                          <i
                            className="fa-solid fa-users"
                            aria-hidden="true"
                          ></i>

                        </div>

                        <div className="nt-fleet-feature-text">

                          <small>Seating</small>

                          <strong>
                            {vehicle.passengers}
                          </strong>

                        </div>

                      </div>

                      <div className="nt-fleet-feature">

                        <div className="nt-fleet-feature-icon">

                          <i
                            className={`fa-solid ${
                              vehicle.facility === "Group Travel"
                                ? "fa-bus"
                                : "fa-snowflake"
                            }`}
                            aria-hidden="true"
                          ></i>

                        </div>

                        <div className="nt-fleet-feature-text">

                          <small>Facility</small>

                          <strong>
                            {vehicle.facility}
                          </strong>

                        </div>

                      </div>

                    </div>

                  </div>

                  <div
                    className="nt-fleet-bottom-strip"
                    aria-hidden="true"
                  >
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                </article>

              </SwiperSlide>

            ))}

          </Swiper>

          <div className="nt-fleet-slider-controls">

            <button
              type="button"
              className="nt-fleet-autoplay"
              onClick={toggleAutoplay}
              aria-label={
                isPlaying
                  ? "Pause vehicle slider"
                  : "Play vehicle slider"
              }
            >

              <i
                className={`fa-solid ${
                  isPlaying ? "fa-pause" : "fa-play"
                }`}
                aria-hidden="true"
              ></i>

              {isPlaying ? "Pause Slider" : "Play Slider"}

            </button>

          </div>

        </div>

        <div className="nt-fleet-footer">

          <div className="nt-fleet-footer-icon">

            <i
              className="fa-solid fa-route"
              aria-hidden="true"
            ></i>

          </div>

          <div className="nt-fleet-footer-content">

            <h4>
              The Right Vehicle for Every Destination
            </h4>

            <p>
              Comfortable vehicles, flexible travel packages,
              and professional chauffeur-driven cab services
              with National Travels.
            </p>

          </div>

          <a
            href="/our-fleet"
            className="nt-fleet-view-btn"
          >
            View All Fleets

            <i
              className="fa-solid fa-arrow-right-long"
              aria-hidden="true"
            ></i>
          </a>

        </div>

      </div>
    </section>
  );
};

export default VehicleFleet;