import React, { useState, useId } from "react";

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const faqId = useId();

  const faqData = [
    {
      question: "How can I book a cab with National Travels?",
      answer:
        "You can book a cab with National Travels through our website enquiry form or by calling +91 81779 16099. Share your pickup location, destination, travel date, and preferred vehicle to receive a suitable travel quotation.",
    },
    {
      question: "Which vehicles are available for rent at National Travels?",
      answer:
        "National Travels offers Toyota Innova, Innova Crysta, Innova Hycross, Maruti Ertiga, Kia Carens, Swift Dzire, Toyota Rumion, and Mini Bus options for personal, corporate, family, and group transportation.",
    },
    {
      question: "Do you provide Pune to Mumbai airport cab services?",
      answer:
        "Yes, National Travels provides Pune to Mumbai airport pickup and drop services for domestic and international passengers. Choose from comfortable sedans and premium MUVs according to your passenger and luggage requirements.",
    },
    {
      question: "Can I book a Pune to Goa cab for a family vacation?",
      answer:
        "Yes, we offer Pune to Goa cab services for family vacations, weekend holidays, one-way transfers, and round-trip journeys. You can choose a suitable vehicle and customize your travel itinerary according to your requirements.",
    },
    {
      question: "Does National Travels provide Pan India cab services?",
      answer:
        "National Travels offers Pan India cab rental solutions for interstate journeys, multi-city tours, business trips, religious tours, and family vacations. Vehicle availability and travel quotations depend on your selected route and itinerary.",
    },
    // {
    //   question: "Do you offer corporate employee transportation services?",
    //   answer:
    //     "Yes, we provide corporate cab services for employee pickup and drop, executive transportation, business meetings, corporate events, and monthly car rental requirements with customized travel arrangements.",
    // },
    // {
    //   question: "Are one-way and round-trip cab services available?",
    //   answer:
    //     "Yes, National Travels offers both one-way and round-trip cab booking options for popular destinations, including Mumbai, Goa, Shirdi, Nashik, Mahabaleshwar, Lonavala, and other outstation locations.",
    // },
    // {
    //   question: "How are outstation cab rental charges calculated?",
    //   answer:
    //     "Outstation cab rental charges depend on the selected vehicle, travel distance, trip duration, and itinerary. Additional charges such as tolls, parking, driver allowance, and applicable taxes are communicated as part of your travel quotation.",
    // },
    // {
    //   question: "Can I hire a cab for weddings and special events?",
    //   answer:
    //     "Yes, National Travels provides cab rental services for weddings, corporate events, family functions, business conferences, and special occasions. Spacious MUVs and Mini Bus options are available for group transportation, subject to availability.",
    // },
    // {
    //   question: "Can I modify or cancel my cab booking?",
    //   answer:
    //     "You can contact the National Travels booking team at +91 81779 16099 to request changes or cancellation of your reservation. Modifications and cancellation charges depend on vehicle availability and the applicable booking terms.",
    // },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex((previousIndex) =>
      previousIndex === index ? null : index
    );
  };

  return (
    <div className="sis-faq-section sis-comman-bg section p-0 py-2">
      <div className="container">

        {/* Section Title */}

        <div className="row">
          <div className="col-12">

            <div className="sisf-sis-section-title sis-section-title">

              <span className="sisf-m-subtitle sis-text-anime-style-3">
                NATIONAL TRAVELS FAQs
              </span>

              <h2 className="sisf-m-title sis-text-anime-style-3">
                Everything You Need to Know About Your Next Journey
              </h2>

              <div className="sisf-m-text">
                <p>
                  Find answers to frequently asked questions about
                  National Travels cab rental services, online cab
                  booking, Pune to Mumbai airport transfers, Pune
                  to Goa journeys, corporate transportation,
                  outstation travel packages, vehicle availability,
                  and Pan India cab services. Plan your next journey
                  with confidence and convenience.
                </p>
              </div>

            </div>

          </div>
        </div>

        {/* FAQ Content */}

        <div className="row">

          {/* Left Image */}

          <div className="col-lg-5">

            <div className="sisf-faq-image-with-content-left position-relative">

              <div className="sisf-faq-image-left">

                <figure className="sis-image-anime sis-reveal">

                  <img
                    src="/images/faq-img.png"
                    className="w-100 sis-radius"
                    alt="National Travels cab booking and travel assistance in Pune"
                    loading="lazy"
                  />

                </figure>

              </div>

              {/* Contact Assistance */}

              <div
                className="sisf-faq-content-left sis-radius sis-primary-background p-4"
                data-aos="zoom-in-right"
                data-aos-delay="300"
              >

                <div className="sisf-m-title mb-3">

                  <h3 className="text-white">
                    Need Help Planning Your Journey?
                  </h3>

                </div>

                <div className="sisf-m-text">

                  <p className="text-white">
                    Connect with National Travels for cab booking
                    enquiries, vehicle selection, customized travel
                    packages, airport transfers, and outstation
                    trip assistance. Our team is here to help you
                    plan a comfortable and convenient journey.
                  </p>

                </div>

                <div className="sisf-m-text mb-3">

                  <a
                    href="tel:+918177916099"
                    className="text-white fw-bold"
                  >
                    <i
                      className="fa-solid fa-phone-volume me-2"
                      aria-hidden="true"
                    ></i>
                    +91 81779 16099
                  </a>

                </div>

                <div className="sisf-m-button">

                  <a
                    href="/contact"
                    className="sis-btn-default btn-light"
                  >
                    Contact National Travels
                    <i
                      className="fa-solid fa-arrow-right-long"
                      aria-hidden="true"
                    ></i>
                  </a>

                </div>

              </div>

            </div>

          </div>

          {/* Right Accordion */}

          <div className="col-lg-7">

            <div className="sisf-faq-accordian sisf-sis-faq-accordian rounded-0">

              <div
                className="accordion"
                id="sisf-Accordion"
                data-aos="fade-left"
                data-aos-delay="100"
              >

                {faqData.map((faq, index) => (

                  <div
                    className="accordion-item"
                    key={index}
                  >

                    <h2
                      className="accordion-header sis-comman-title"
                      id={`${faqId}-heading-${index}`}
                    >

                      <button
                        className={`accordion-button ps-4 ${
                          activeIndex === index ? "" : "collapsed"
                        }`}
                        type="button"
                        onClick={() => toggleFAQ(index)}
                        aria-expanded={activeIndex === index}
                        aria-controls={`${faqId}-answer-${index}`}
                      >

                        <span>
                          {index + 1}. {faq.question}
                        </span>

                      </button>

                    </h2>

                    <div
                      id={`${faqId}-answer-${index}`}
                      className={`accordion-collapse collapse ${
                        activeIndex === index ? "show" : ""
                      }`}
                      aria-labelledby={`${faqId}-heading-${index}`}
                    >

                      <div className="accordion-body">

                        <div className="sisf-e-content-inner">

                          <p className="mb-0 text-white">
                            {faq.answer}
                          </p>

                        </div>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default FAQ;