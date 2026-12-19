import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const Testimonials = () => {
  const testimonials = [
    {
      text: "We booked an Innova Crysta for our Pune to Goa family trip. The vehicle was clean and comfortable, and the driver was professional throughout the journey. National Travels made our vacation convenient and enjoyable.",
      image: "/images/author1.png",
      name: "Mr. Rahul Deshmukh",
      job: "Family Traveler, Pune",
    },
    {
      text: "I booked a cab from Pune to Mumbai Airport with National Travels. The driver arrived on time, and the entire journey was comfortable. The booking process was simple, and the pricing was clearly explained.",
      image: "/images/author2.png",
      name: "Miss. Priya Kulkarni",
      job: "Airport Traveler, Pune",
    },
    {
      text: "National Travels provided an Innova Hycross for our corporate business trip. The vehicle was spacious, and the chauffeur was courteous. It was a smooth and comfortable travel experience.",
      image: "/images/author3.png",
      name: "Miss. Sneha Patil",
      job: "Corporate Professional, Mumbai",
    },
    {
      text: "We arranged a cab for our Shirdi and Nashik pilgrimage tour. The driver was familiar with the routes and helped us complete our journey comfortably. The overall travel arrangements were excellent.",
      image: "/images/author1.png",
      name: "Mr. Amit Joshi",
      job: "Pilgrimage Traveler, Pune",
    },
    {
      text: "Our weekend trip to Mahabaleshwar with National Travels was wonderful. The Ertiga was comfortable for our family, and the flexible travel schedule made sightseeing much more convenient.",
      image: "/images/author2.png",
      name: "Miss. Neha Sharma",
      job: "Outstation Traveler, Mumbai",
    },
    {
      text: "We booked transportation for an important corporate event in Pune. National Travels managed our travel requirements professionally and provided comfortable vehicles for our team.",
      image: "/images/author3.png",
      name: "Miss. Anjali Mehta",
      job: "Corporate Event Coordinator",
    },
  ];

  return (
    <div className="sis-testimonial-section section">
      <div className="container">

        <div className="row">

          {/* Left Content */}

          <div className="col-lg-5">

            <div className="sisf-sis-section-title sis-section-title">

              <span className="sisf-m-subtitle sis-text-anime-style-3">
                NATIONAL TRAVELS TESTIMONIALS
              </span>

              <h2 className="sisf-m-title sis-text-anime-style-3">
                Every Journey Matters, Every Travel Experience Counts
              </h2>

            </div>

            {/* Customer Satisfaction Content */}

            <div className="sis-comman-bottom-line-text mt-0 d-flex align-items-center flex-wrap gap-3">

              <div
                className="sis-e-rating-text"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <h3>Customer Satisfaction First</h3>
              </div>

              <div
                className="sisf-rating-image"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <figure>
                  <img
                    src="/images/google.svg"
                    alt="Google"
                  />
                </figure>
              </div>

              <div
                className="sisf-sis-e-box"
                data-aos="fade-up"
                data-aos-delay="500"
              >

                <div className="sisf-m-text">
                  <p className="mb-0 sisf-e-colored">
                    Your Comfort, Our Priority
                  </p>
                </div>

                <div className="sisf-m-text">
                  <p className="mb-0">
                    Comfortable cabs, professional chauffeurs,
                    and personalized travel solutions across India.
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* Right Testimonial Slider */}

          <div className="col-lg-7">

            <div className="row">

              <div className="col-12">

                <div
                  className="testimonial-right page"
                  data-aos="zoom-in-up"
                  data-aos-delay="300"
                >

                  <div className="sisf-comman--swiper-slider testimonial-slider">

                    <Swiper
                      modules={[Autoplay, Navigation]}
                      spaceBetween={20}
                      slidesPerView={1}
                      loop={true}
                      speed={800}
                      autoplay={{
                        delay: 3500,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                      }}
                      navigation={{
                        prevEl: ".testimonial-prev",
                        nextEl: ".testimonial-next",
                      }}
                      breakpoints={{
                        768: {
                          slidesPerView: 2,
                        },
                      }}
                    >

                      {testimonials.map((item, index) => (

                        <SwiperSlide key={index}>

                          <div className="sisf-e-inner d-flex flex-column justify-content-between sis-comman-bg p-3 sis-radius position-relative">

                            {/* Top Quote */}

                            <div className="sis-e-top d-flex align-items-center justify-content-between mb-3">

                              <div className="quote-left-icon mb-0">

                                <span className="text-white">
                                  <i
                                    className="fa-solid fa-quote-left"
                                    aria-hidden="true"
                                  ></i>
                                </span>

                              </div>

                              <div className="sisf-ratings">
                                <span className="sisf-e-colored">
                                  Sample Review
                                </span>
                              </div>

                            </div>

                            {/* Testimonial Description */}

                            <div className="sisf-e-top">

                              <div className="sisf-e-discription mt-1">

                                <p className="mb-0">
                                  {item.text}
                                </p>

                              </div>

                            </div>

                            {/* Author */}

                            <div className="sisf-bottom--content d-flex align-items-center gap-4">

                              <div className="sisf-e-media-image">

                                <img
                                  src={item.image}
                                  className="w-100"
                                  alt=""
                                  loading="lazy"
                                />

                              </div>

                              <div className="sisf-e-author">

                                <span className="sisf-e-author-name d-block">
                                  {item.name}
                                </span>

                                <span className="sisf-e-author-job d-block">
                                  {item.job}
                                </span>

                              </div>

                            </div>

                          </div>

                        </SwiperSlide>

                      ))}

                    </Swiper>

                    {/* Navigation Arrows */}

                    <div
                      className="sis-slider-arrow ms-auto me-auto"
                      data-aos="fade-up"
                      data-aos-delay="500"
                    >

                      <button
                        type="button"
                        className="sis-swiper-button testimonial-prev"
                        aria-label="Previous testimonial"
                      >

                        <span>
                          <i className="fa-solid fa-chevron-left"></i>
                        </span>

                      </button>

                      <button
                        type="button"
                        className="sis-swiper-button testimonial-next"
                        aria-label="Next testimonial"
                      >

                        <span>
                          <i className="fa-solid fa-chevron-right"></i>
                        </span>

                      </button>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom Content */}

     

      </div>
    </div>
  );
};

export default Testimonials;