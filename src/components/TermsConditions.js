
import React from "react";
import "./TermsConditions.css";

const terms = [
  {
    title: "Acceptance of Terms & Conditions",
    content:
      "By booking or using transportation services from National Travels, customers agree to the applicable booking terms and service guidelines. These conditions apply to Pune local taxi services, airport transfers, outstation cab bookings, one-way trips, round trips, corporate transportation, family tours, pilgrimage journeys, group travel, and other travel arrangements, subject to applicable law."
  },
  {
    title: "Cab Reservation and Booking Confirmation",
    content:
      "Customers must provide accurate passenger details, contact number, pickup location, destination, travel date, pickup time, and preferred vehicle category. Submitting an online enquiry does not guarantee a confirmed reservation. Bookings are confirmed only after acceptance by National Travels and completion of the applicable booking requirements."
  },
  {
    title: "Vehicle Availability and Allocation",
    content:
      "Vehicle allocation depends on availability, passenger requirements, travel schedules, and operational conditions. National Travels may arrange an equivalent vehicle category if the requested vehicle is unavailable. Any significant changes to the confirmed vehicle category or fare will be communicated before proceeding."
  },
  {
    title: "Taxi Rental Charges and Fare Details",
    content:
      "Cab rental charges depend on the selected vehicle, travel destination, journey distance, rental duration, and package requirements. Toll charges, parking fees, interstate permits, driver allowances, additional kilometres, night charges, and waiting charges may be applicable separately unless included in the confirmed quotation provided by National Travels."
  },
  {
    title: "Advance Payment and Balance Payment",
    content:
      "An advance payment may be required to confirm certain cab reservations. The applicable advance amount, remaining balance, payment methods, and payment deadlines will be communicated during booking. Customers should make payments only through official payment instructions provided by National Travels and retain their payment confirmation for future reference."
  },
  {
    title: "Booking Cancellation and Rescheduling",
    content:
      "Customers who wish to cancel or reschedule their cab booking should inform National Travels as early as possible. Cancellation charges and rescheduling conditions depend on the agreed booking policy, travel date, and reservation type. Changes to the destination, vehicle category, pickup location, or travel schedule may require a revised quotation."
  },
  {
    title: "Refund Policy and Payment Adjustments",
    content:
      "Refunds, where applicable, will be processed according to the agreed booking conditions and applicable law. The eligible refund amount, cancellation deductions, and processing arrangements will be communicated to the customer. Processing times may vary depending on the payment method and financial service provider."
  },
  {
    title: "Pickup Schedule and Waiting Charges",
    content:
      "Passengers are requested to be available at the confirmed pickup location at the scheduled time. Any expected delay should be communicated to the National Travels team or assigned driver. Additional waiting charges may apply after the agreed complimentary waiting period, if applicable."
  },
  {
    title: "Local Taxi and Airport Transfers",
    content:
      "Local taxi rental packages in Pune may include specified travel hours and kilometre limits. Additional usage may attract extra charges. Customers booking Pune Airport or Mumbai Airport transfers should provide accurate flight details, terminal information, and pickup schedules. Airport parking and entry charges may apply according to the confirmed quotation."
  },
  {
    title: "Outstation Cab and Round-Trip Guidelines",
    content:
      "Outstation taxi bookings from Pune may include minimum daily kilometre requirements, driver allowances, overnight charges, toll fees, parking charges, and interstate permits. Customers should confirm the applicable travel package, included kilometres, route details, and additional expenses before starting their journey with National Travels."
  },
  {
    title: "One-Way Taxi Booking Conditions",
    content:
      "One-way taxi fares are calculated according to the confirmed pickup location, destination, vehicle category, and travel schedule. Additional stops, route changes, waiting time, or destination modifications may result in revised charges. Customers should confirm any changes with National Travels before proceeding."
  },
  {
    title: "Passenger Responsibilities and Vehicle Care",
    content:
      "Passengers are expected to maintain cleanliness, respect the driver, and follow applicable safety guidelines. Unlawful activities, carrying prohibited materials, intentional vehicle damage, and smoking where prohibited are not permitted. Customers may be responsible for damage caused by their misuse or negligence, subject to applicable law."
  },
  {
    title: "Luggage and Passenger Seating Capacity",
    content:
      "Passenger numbers and luggage must remain within the permitted capacity of the selected vehicle. Customers carrying oversized luggage or special equipment should inform the National Travels team before booking. Passengers should check their personal belongings before leaving the vehicle and promptly report any lost items."
  },
  {
    title: "Route Changes and Unexpected Travel Delays",
    content:
      "Additional pickup points, sightseeing stops, route deviations, or extended travel duration may result in additional charges. Travel times may vary due to traffic, weather, road conditions, vehicle breakdowns, or government restrictions. National Travels will make reasonable efforts to communicate significant disruptions and assist with practical alternatives."
  },
  {
    title: "Passenger Safety and Driver Guidelines",
    content:
      "Passenger safety is an important part of our transportation service. Drivers and passengers must follow applicable traffic regulations and road-safety requirements. Passengers must not request overspeeding, overloading, or unsafe driving. Drivers may refuse instructions that violate safety requirements or applicable law."
  },
  {
    title: "Customer Support and Policy Updates",
    content:
      "Customers may contact National Travels regarding booking assistance, fare enquiries, payment concerns, complaints, or travel feedback. These Terms & Conditions may be updated to reflect operational changes, service improvements, or legal requirements. Confirmed reservations remain subject to the agreed booking conditions and applicable law."
  }
];

const contact = {
  name: "National Travels",
  phone: "",
  phoneUrl: "",
  whatsapp: "",
  whatsappNumber: "",
  website: "",
  websiteName: "",
  address: ""
};

export default function TermsConditions() {
  const whatsappMessage = encodeURIComponent(
    "Hello National Travels, I have a question regarding your cab booking Terms & Conditions. Please assist me. Thank you!"
  );

  const whatsappLink = contact.whatsapp
    ? `https://wa.me/${contact.whatsapp}?text=${whatsappMessage}`
    : "";

  return (
    <div className="pct-page">

      <section className="pct-hero">
        <div className="pct-container pct-hero-grid">

          <div className="pct-hero-content">

            <span className="pct-eyebrow">
              <i className="fas fa-shield-alt" aria-hidden="true"></i>
              National Travels / Travel Policies
            </span>

            <h1>
              Terms <span>& Conditions</span>
            </h1>

            <p>
              Understand our cab booking guidelines,
              travel arrangements, payment conditions,
              cancellation policies, and passenger
              responsibilities before beginning your
              journey with National Travels in Pune.
            </p>

            <div className="pct-hero-tags">

              <span>
                <i className="fas fa-check-circle" aria-hidden="true"></i>
                Transparent Booking
              </span>

              <span>
                <i className="fas fa-route" aria-hidden="true"></i>
                Travel Guidelines
              </span>

              <span>
                <i className="fas fa-headset" aria-hidden="true"></i>
                Customer Assistance
              </span>

            </div>

          </div>

          <div className="pct-hero-brand">

            <div className="pct-logo-box">
              <img
                src="/images/logo.jpg"
                alt="National Travels Logo"
                width="250"
                height="150"
              />
            </div>

            <div className="pct-brand-divider" />

            <strong>
              Comfortable Journeys. Memorable Experiences.
            </strong>

            <p>
              Important travel information for Pune local
              taxi services, airport transfers, outstation
              cab bookings, and group travel arrangements.
            </p>

          </div>

        </div>
      </section>

      <main className="pct-main">

        <div className="pct-container">

          <div className="pct-intro">

            <div
              className="pct-intro-symbol"
              aria-hidden="true"
            >
              <i className="fas fa-shield-alt"></i>
            </div>

            <div className="pct-intro-content">

              <span>BEFORE YOU BOOK</span>

              <h2>Welcome to National Travels</h2>

              <p>
                National Travels aims to provide comfortable,
                convenient, and reliable cab rental services
                in Pune for local travel, airport transfers,
                corporate transportation, family tours,
                pilgrimage journeys, and outstation trips.
                Please review our Terms & Conditions before
                confirming your travel reservation. Customers
                are encouraged to understand the applicable
                fares, package inclusions, cancellation
                conditions, and travel requirements before
                making a booking.
              </p>

            </div>

          </div>

          <div className="pct-layout">

            <div className="pct-content">

              <div className="pct-section-heading">

                <span>
                  <i className="fas fa-file-contract" aria-hidden="true"></i>
                  OUR BOOKING & TRAVEL POLICIES
                </span>

                <h2>
                  Travel Booking Terms & Service Guidelines
                </h2>

                <p>
                  Review the following conditions to understand
                  our booking process, payment requirements,
                  travel policies, and your responsibilities
                  while travelling with National Travels.
                </p>

              </div>

              <div className="pct-terms-list">

                {terms.map((term, index) => (

                  <article
                    className="pct-term-card"
                    id={`national-travels-term-${index + 1}`}
                    key={term.title}
                  >

                    <div className="pct-term-top">

                      <span
                        className="pct-term-icon"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="pct-term-label">
                        SERVICE GUIDELINE
                      </span>

                    </div>

                    <h3>{term.title}</h3>

                    <p>{term.content}</p>

                  </article>

                ))}

              </div>

              <div className="pct-notice">

                <span
                  className="pct-notice-icon"
                  aria-hidden="true"
                >
                  <i className="fas fa-exclamation-triangle"></i>
                </span>

                <div>

                  <h3>Important Booking Information</h3>

                  <p>
                    Before confirming your travel reservation
                    with National Travels, please verify the
                    final fare, included kilometres, driver
                    allowances, cancellation conditions,
                    toll charges, parking fees, permits,
                    and other applicable expenses.
                    Nothing in these terms excludes customer
                    rights protected by applicable law.
                  </p>

                </div>

              </div>

            </div>

            <aside className="pct-sidebar">

              <div className="pct-navigation">

                <div className="pct-navigation-heading">

                  <span className="pct-sidebar-eyebrow">
                    QUICK ACCESS
                  </span>

                  <h3>
                    <i className="fas fa-list-ul" aria-hidden="true"></i>
                    Explore Our Policies
                  </h3>

                </div>

                <nav aria-label="Terms and Conditions sections">

                  {terms.map((term, index) => (

                    <a
                      href={`#national-travels-term-${index + 1}`}
                      key={term.title}
                    >

                      <span
                        className="pct-nav-dot"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="pct-nav-text">
                        {term.title}
                      </span>

                      <i
                        className="fas fa-chevron-right pct-nav-arrow"
                        aria-hidden="true"
                      ></i>

                    </a>

                  ))}

                </nav>

              </div>

              <div className="pct-contact-card">

                <div className="pct-support-icon">
                  <i className="fas fa-headset" aria-hidden="true"></i>
                </div>

                <span className="pct-sidebar-eyebrow">
                  NATIONAL TRAVELS SUPPORT
                </span>

                <h3>Need Help With a Booking?</h3>

                <p>
                  Contact our Pune team for cab reservations,
                  fare enquiries, travel quotations, airport
                  transfers, outstation taxi bookings,
                  corporate transportation, and
                  booking-related assistance.
                </p>

                {contact.phone && contact.phoneUrl && (
                  <div className="pct-contact-item">

                    <div className="pct-contact-icon">
                      <i className="fas fa-phone-alt" aria-hidden="true"></i>
                    </div>

                    <div className="pct-contact-details">

                      <span>CALL US</span>

                      <a href={contact.phoneUrl}>
                        {contact.phone}
                      </a>

                    </div>

                  </div>
                )}

                {whatsappLink && (
                  <div className="pct-contact-item">

                    <div className="pct-contact-icon">
                      <i className="fab fa-whatsapp" aria-hidden="true"></i>
                    </div>

                    <div className="pct-contact-details">

                      <span>WHATSAPP NUMBER</span>

                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {contact.whatsappNumber}
                      </a>

                    </div>

                  </div>
                )}

                {contact.website && (
                  <div className="pct-contact-item">

                    <div className="pct-contact-icon">
                      <i className="fas fa-globe" aria-hidden="true"></i>
                    </div>

                    <div className="pct-contact-details">

                      <span>OUR WEBSITE</span>

                      <a
                        href={contact.website}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {contact.websiteName}
                      </a>

                    </div>

                  </div>
                )}

                {contact.address && (
                  <div className="pct-contact-item">

                    <div className="pct-contact-icon">
                      <i className="fas fa-map-marker-alt" aria-hidden="true"></i>
                    </div>

                    <div className="pct-contact-details">

                      <span>OFFICE ADDRESS</span>

                      <address>
                        <strong>{contact.name}</strong>
                        {contact.address}
                      </address>

                    </div>

                  </div>
                )}

                {whatsappLink && (
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pct-contact-btn"
                  >
                    <i className="fab fa-whatsapp" aria-hidden="true"></i>
                    WhatsApp Enquiry
                    <i className="fas fa-arrow-right" aria-hidden="true"></i>
                  </a>
                )}

              </div>

            </aside>

          </div>

        </div>

      </main>

      <section className="pct-footer">

        <div className="pct-container pct-footer-inner">

          <div className="pct-footer-content">

            <span>
              <i className="fas fa-car" aria-hidden="true"></i>
              NATIONAL TRAVELS
            </span>

            <h2>Plan Your Journey With Confidence</h2>

            <p>
              Comfortable rides, transparent booking policies,
              convenient airport transfers, and reliable
              customer assistance for all your local taxi,
              corporate travel, family tours, and outstation
              travel requirements from Pune.
            </p>

          </div>

          {contact.phone && contact.phoneUrl && (
            <a
              href={contact.phoneUrl}
              className="pct-footer-btn"
            >
              <i className="fas fa-phone-alt" aria-hidden="true"></i>
              Call {contact.phone}
              <i className="fas fa-arrow-right" aria-hidden="true"></i>
            </a>
          )}

        </div>

      </section>

    </div>
  );
}
