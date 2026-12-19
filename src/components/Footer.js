import React, { useState } from "react";
import { Link } from "react-router-dom";
import { footerRoutes } from "./footerRoutes";
import "./Footer.css";

const categories = ["All Services", "Goa to Pune", "Pune to Goa", "Pune & Outstation", "Vehicle Rentals", "Local Pickup", "Darshan & Tours"];
// const areas = ["Pune", "Goa",  "Panjim", "Pimpri-Chinchwad", "Kalewadi", "Hinjewadi", "Kharadi", "Hadapsar", "Kothrud", "Baner", "Wakad", "Chinchwad", "Viman Nagar", "Wagholi", "Kalyani Nagar", "Mundhwa", "Pune Airport", "Aundh", "Koregaon Park", "Magarpatta", "Bavdhan", "Pimple Saudagar", "Tingre Nagar"];

// const areaPaths = {"Goa": "/pune-to-goa-cab", "Pimpri-Chinchwad": "/cab-service-in-pimpri-chinchwad", Hinjewadi: "/hinjewadi-cab-service", Kharadi: "/cab-service-in-kharadi", Wagholi: "/cab-service-in-wagholi", Mundhwa: "/cab-service-in-mundhwa", "Kalyani Nagar": "/cab-service-in-kalyani-nagar", Kothrud: "/cab-service-in-kothrud", "Pune Airport": "/pune-airport-cab", Pune: "/taxi-service-in-pune" };

const areas = [
  {
    name: "Goa",
    path: "/goa-to-pune-cabs",
  },
  {
    name: "North Goa",
    path: "/north-goa-to-pune-cab",
  },
  {
    name: "South Goa",
    path: "/south-goa-to-pune-cab",
  },
  {
    name: "Panjim",
    path: "/panjim-to-pune-cab",
  },
  {
    name: "Calangute Beach",
    path: "/calangute-to-pune-cab",
  },
  {
    name: "Baga Beach",
    path: "/baga-beach-to-pune-cab",
  },
  {
    name: "Mapusa",
    path: "/mapusa-to-pune-cab",
  },
  {
    name: "Madgaon",
    path: "/madgaon-to-pune-taxi",
  },
  {
    name: "Goa Airport",
    path: "/goa-airport-to-pune-cab",
  },
  {
    name: "Mopa Airport",
    path: "/mopa-airport-to-pune-cab",
  },
  {
    name: "Dabolim Airport",
    path: "/dabolim-airport-to-pune-taxi",
  },
  {
    name: "Pune",
    path: "/taxi-service-in-pune",
  },
  {
    name: "Pimpri-Chinchwad",
    path: "/cab-service-in-pimpri-chinchwad",
  },
  {
    name: "Hinjewadi",
    path: "/hinjewadi-cab-service",
  },
  {
    name: "Kharadi",
    path: "/cab-service-in-kharadi",
  },
  {
    name: "Kothrud",
    path: "/cab-service-in-kothrud",
  },
  {
    name: "Wagholi",
    path: "/cab-service-in-wagholi",
  },
  {
    name: "Kalyani Nagar",
    path: "/cab-service-in-kalyani-nagar",
  },
  {
    name: "Mundhwa",
    path: "/cab-service-in-mundhwa",
  },
  {
    name: "Pune Airport",
    path: "/pune-airport-cab",
  },
  {
    name: "Pune Railway Station",
    path: "/pune-railway-station-cab-service",
  },
  {
    name: "Konkan",
    path: "/pune-to-konkan-cab-service",
  },
  {
    name: "Lonavala",
    path: "/pune-to-lonavala-round-trip-cab",
  },
  {
    name: "Mahabaleshwar",
    path: "/pune-to-mahabaleshwar-cab",
  },
  {
    name: "Kolhapur",
    path: "/pune-to-kolhapur-cab",
  },
  {
    name: "Shirdi",
    path: "/pune-to-shirdi-cab-service",
  },
  {
    name: "Alibag",
    path: "/pune-to-alibag-cab",
  },
  {
    name: "Satara",
    path: "/pune-to-satara-cab",
  },
  {
    name: "Panchgani",
    path: "/pune-to-panchgani-cabs",
  },
  {
    name: "Bhimashankar",
    path: "/pune-to-bhimashankar-cab",
  },
];
const address = "Sr. No. 68/1/1, Sai Vishnu Park, Sapt Sange Colony Road, Tapkir Nagar, Kalewadi, Pimpri-Chinchwad, Pune, Maharashtra, India - 411017";
const mapQuery = encodeURIComponent("National Travels, " + address);
const whatsapp = "https://wa.me/918177916099?text=" + encodeURIComponent("Hello National Travels, I would like to enquire about a cab booking.");
const icons = { "Goa to Pune": "fa-route", "Pune to Goa": "fa-umbrella-beach", "Pune & Outstation": "fa-road", "Vehicle Rentals": "fa-car-side", "Local Pickup": "fa-location-dot", "Darshan & Tours": "fa-gopuram" };

const Footer = () => {
  const [category, setCategory] = useState("All Services");
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(12);
  const filtered = footerRoutes.filter(item => (category === "All Services" || item.category === category) && search.trim().toLowerCase().split(/\s+/).every(word => (item.title + " " + item.category).toLowerCase().includes(word)));
  const visible = filtered.slice(0, limit);
  return (
    <footer className="ntf">
      <div className="container">
        {/* <section className="ntf-areas">
          <div className="ntf-heading"><span>YOUR CITY · YOUR JOURNEY</span><h2>Connecting Pune <em>&amp; PCMC</em></h2><p>Convenient cab pickups for local journeys, airport transfers and outstation travel with National Travels.</p></div>
          <div className="ntf-area-list">
            {areas.map(area => areaPaths[area] ? <Link key={area} to={areaPaths[area]}><i className="fa-solid fa-location-dot" aria-hidden="true" />{area}</Link> : <a key={area} href={"https://wa.me/918177916099?text=" + encodeURIComponent(`Hello National Travels, I need a cab pickup from ${area}.`)} target="_blank" rel="noopener noreferrer"><i className="fa-solid fa-location-dot" aria-hidden="true" />{area}</a>)}
          </div>
        </section> */}

        <section className="ntf-areas">
  <div className="ntf-heading">
    <span>YOUR DESTINATION · YOUR JOURNEY</span>

    <h2>
      Connecting Goa, <em>Pune &amp; Beyond</em>
    </h2>

    <p>
      Explore Goa beaches, popular cities, airport
      destinations, Pune localities and outstation cab
      services with National Travels.
    </p>
  </div>

  <div className="ntf-area-list">
    {areas.map((area) => (
      <Link
        key={area.path}
        to={area.path}
        title={area.name + " Cab Service"}
      >
        <i
          className="fa-solid fa-location-dot"
          aria-hidden="true"
        />
        {area.name}
      </Link>
    ))}
  </div>
</section>
        <section className="ntf-directory">
          <div className="ntf-directory-head"><div className="ntf-heading"><span>FIND YOUR NEXT DESTINATION</span><h2>Explore Our <em>Cab Services</em></h2><p>Discover routes, vehicle rentals and customized travel options.</p></div><div className="ntf-search"><i className="fa-solid fa-magnifying-glass" aria-hidden="true"/><input type="search" aria-label="Search cab services" placeholder="Search routes or vehicles" value={search} onChange={e => {setSearch(e.target.value);setLimit(12);}} /></div></div>
          <div className="ntf-tabs" role="group" aria-label="Filter cab services">{categories.map(item => <button type="button" key={item} aria-pressed={category === item} className={category === item ? "active" : ""} onClick={() => {setCategory(item);setLimit(12);}}>{item}</button>)}</div>
          <p className="ntf-count" aria-live="polite">Showing {visible.length} of {filtered.length} matching services · {footerRoutes.length} total routes</p>
          <div className="row g-3">{visible.map(item => <div className="col-12 col-sm-6 col-lg-3" key={item.path}><Link className="ntf-route" to={item.path}><span className="ntf-route-icon"><i className={`fa-solid ${icons[item.category]}`} aria-hidden="true"/></span><span>{item.title}</span><i className="fa-solid fa-arrow-right ntf-arrow" aria-hidden="true"/></Link></div>)}</div>
          {!filtered.length && <p className="ntf-empty">No matching services. Try another search or category.</p>}
          <div className="ntf-actions">{limit < filtered.length && <><button type="button" onClick={() => setLimit(n => n + 12)}>Show More Services <i className="fa-solid fa-plus"/></button><button type="button" className="ntf-outline" onClick={() => setLimit(filtered.length)}>View All <i className="fa-solid fa-chevron-down"/></button></>}{limit > 12 && <button type="button" className="ntf-outline" onClick={() => setLimit(12)}>Show Less <i className="fa-solid fa-chevron-up"/></button>}</div>
        </section>
        <section className="ntf-contact">
          <div className="ntf-heading"><span>LET'S PLAN YOUR JOURNEY</span><h2>Contact <em>National Travels</em></h2><p>Connect with our team for cab bookings, travel packages and vehicle enquiries.</p></div>
          <div className="row g-4 align-items-stretch">
            <div className="col-12 col-lg-6"><div className="ntf-info"><img className="ntf-logo" src="/images/logo.jpg" alt="National Travels" loading="lazy"/><p>National Travels offers local and outstation cabs, airport transfers, corporate transportation, family tours and customized travel packages from Pune.</p><div className="ntf-detail"><i className="fa-solid fa-location-dot"/><div><h3>Office Address</h3><address>{address}</address></div></div><div className="ntf-detail"><i className="fa-solid fa-phone"/><div><h3>Cab Booking</h3><a href="tel:+918177916099">+91 81779 16099</a></div></div><div className="ntf-detail"><i className="fa-solid fa-envelope"/><div><h3>Email Us</h3><a href="mailto:booking@nationaltoursandtravels.com">booking@nationaltoursandtravels.com</a></div></div><div className="ntf-detail"><i className="fa-solid fa-globe"/><div><h3>Official Website</h3><a href="https://www.nationaltoursandtravels.com/">www.nationaltoursandtravels.com</a></div></div><div className="ntf-contact-buttons"><a href="tel:+918177916099"><i className="fa-solid fa-phone"/> Call Now</a><a href={whatsapp} target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-whatsapp"/> WhatsApp</a></div></div></div>
            <div className="col-12 col-lg-6"><div className="ntf-map"><div className="ntf-map-head"><h3><i className="fa-solid fa-map-location-dot"/> Find Our Pune Office</h3><a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer">Directions ↗</a></div><iframe title="National Travels office location" src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></div></div>
          </div>
        </section>
        <div className="ntf-cta"><div><h3>Where would you like to travel next?</h3><p>Share your pickup, destination and vehicle requirements with National Travels.</p></div><a href={whatsapp} target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-whatsapp"/> Enquire on WhatsApp</a></div>
      </div>
      <div className="ntf-bottom"><div className="container">All Rights Reserved © <strong>National Tours &amp; Travels</strong> {new Date().getFullYear()} <span>Developed By <a href="https://www.dexterintelligence.com/" target="_blank" rel="noopener noreferrer">Dexter Intelligence</a> | Hosted By <a href="https://www.urvahosting.com/" target="_blank" rel="noopener noreferrer">Urva Hosting</a></span></div></div>
    </footer>
  );
};
export default Footer;







// import React from "react";
// import { Link } from "react-router-dom";
// const Footer = () => {
//   return (
//     <footer className="footer footer-four pt-4 m-0 p-0">
//       {/* Footer Top */}
//       <div className="footer-top aos" data-aos="fade-up p-0 m-0 w-100">
//         <div className="container m0 p-0">
//           <div className="row">
//             {/* Footer Contact */}
//        <div className="col-lg-3">
//   <div className="footer-contact footer-widget">
//     <div className="footer-logo mb-3">
//       <img src="/images/logo.jpg" className="img-fluid aos" alt="logo" />
//     </div>

//     <div className="footer-contact-info">
//       <p className="text-white">
//         We offer a complete range of travel services including local cabs, outstation journeys, airport transfers, corporate travel, and customized packages for every travel need.
//       </p>

//       {/* Phone */}
//       <p className="d-flex align-items-center mb-2">
//         <i className="fas fa-phone-alt me-2" style={{ color: "#CF191F" }}></i>
//         <a href="tel:+918177916099 " style={{ color: "#fff", textDecoration: "none" }}>+91 8177916099 </a>
//       </p>
 
//       {/* Address */}
//       <p className="d-fle align-items-start text-dark">
        
//         <h6 className="text-dark"><i className="fas fa-map-marker-alt me-2 mt-1 text-dark" style={{ color: "#CF191F" }}></i>National Travels</h6>
//         Sr. No. 68/1/1, Sai Vishnu Park,
//                  Sapt Sange Colony Road, Tapkir Nagar,
//                  Kalewadi, Pimpri-Chinchwad, Pune,
//                 Maharashtra India  – 411017.

//       </p>



      
//     </div>

  
//           <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d92193.03626174961!2d73.78907203674318!3d18.561482861162517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c15fbd7697a5%3A0x8e30fc921edd2023!2sGarudcabs%20%7C%20Best%20Cab%20Service%20in%20Pune!5e1!3m2!1sen!2sin!4v1787111736295!5m2!1sen!2sin" width="100%"
//             height="250" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>




//     <li className="d-flex gap-3">
//               <a href="https://www.instagram.com/garudcabs/" target="_blank" rel="noreferrer">
//                 <i className="fab fa-instagram text-white"></i>
//               </a>

//               <a href="https://www.facebook.com/people/Garudcabs/61556847939567/" target="_blank" rel="noreferrer">
//                 <i className="fab fa-facebook-f text-white"></i>
//               </a>

//               <a href="https://x.com/garudcabs/" target="_blank" rel="noreferrer">
//                 <i className="fab fa-twitter text-white"></i>
//               </a>

//                <a href="https://in.pinterest.com/garudcabs/" target="_blank" rel="noreferrer">
//                 <i className="fab fa-pinterest-p text-white"></i>
//               </a>
//             </li>
//   </div>
// </div>

//             {/* Footer Menus */}
//             <div className="col-lg-9">
//               <div className="row">
//                 <div className="col-lg-4 col-md-6">
//                   <div className="footer-widget footer-menu">
//                     <h5 className="footer-title">Our Services</h5>
//                     <ul  className="p-0">
            

// <li><Link to="/goa-to-pune-cabs"><i className="fa fa-car darkcolor"></i> Goa to Pune Cabs</Link></li>
// <li><Link to="/goa-to-pune-cab-service"><i className="fa fa-car darkcolor"></i> Goa to Pune Cab Service</Link></li>
// <li><Link to="/goa-to-pune-taxi-service"><i className="fa fa-car darkcolor"></i> Goa to Pune Taxi Service</Link></li>
// <li><Link to="/goa-to-pune-cab-booking"><i className="fa fa-car darkcolor"></i> Goa to Pune Cab Booking</Link></li>
// <li><Link to="/goa-to-pune-taxi-booking"><i className="fa fa-car darkcolor"></i> Goa to Pune Taxi Booking</Link></li>
// <li><Link to="/goa-to-pune-one-way-cab"><i className="fa fa-car darkcolor"></i> Goa to Pune One Way Cab</Link></li>
// <li><Link to="/goa-to-pune-one-way-taxi"><i className="fa fa-car darkcolor"></i> Goa to Pune One Way Taxi</Link></li>
// <li><Link to="/goa-to-pune-car-rentals"><i className="fa fa-car darkcolor"></i> Goa to Pune Car Rentals</Link></li>
// <li><Link to="/goa-to-pune-outstation-cab"><i className="fa fa-car darkcolor"></i> Goa to Pune Outstation Cab</Link></li>
// <li><Link to="/goa-to-pune-taxi-fare"><i className="fa fa-car darkcolor"></i> Goa to Pune Taxi Fare</Link></li>
// <li><Link to="/goa-to-pune-cab-fare"><i className="fa fa-car darkcolor"></i> Goa to Pune Cab Fare</Link></li>
// <li><Link to="/goa-to-pune-cab-charges"><i className="fa fa-car darkcolor"></i> Goa to Pune Cab Charges</Link></li>
// <li><Link to="/goa-to-pune-taxi-price"><i className="fa fa-car darkcolor"></i> Goa to Pune Taxi Price</Link></li>
// <li><Link to="/goa-to-pune-cheapest-cab"><i className="fa fa-car darkcolor"></i> Goa to Pune Cheapest Cab</Link></li>
// <li><Link to="/goa-to-pune-affordable-taxi"><i className="fa fa-car darkcolor"></i> Goa to Pune Affordable Taxi</Link></li>
// <li><Link to="/goa-to-pune-private-cab"><i className="fa fa-car darkcolor"></i> Goa to Pune Private Cab</Link></li>
// <li><Link to="/goa-to-pune-online-cab-booking"><i className="fa fa-car darkcolor"></i> Goa to Pune Online Cab Booking</Link></li>
// <li><Link to="/goa-to-pune-ac-cab-service"><i className="fa fa-car darkcolor"></i> Goa to Pune AC Cab Service</Link></li>
// <li><Link to="/goa-to-pune-car-hire"><i className="fa fa-car darkcolor"></i> Goa to Pune Car Hire</Link></li>
// <li><Link to="/goa-to-pune-round-trip-cab"><i className="fa fa-car darkcolor"></i> Goa to Pune Round Trip Cab</Link></li>
// <li><Link to="/goa-to-pune-innova-crysta-cab"><i className="fa fa-car darkcolor"></i> Goa to Pune Innova Crysta Cab</Link></li>
// <li><Link to="/goa-to-pune-innova-hycross-cab"><i className="fa fa-car darkcolor"></i> Goa to Pune Innova Hycross Cab</Link></li>
// <li><Link to="/goa-to-pune-innova-taxi"><i className="fa fa-car darkcolor"></i> Goa to Pune Innova Taxi</Link></li>
// <li><Link to="/goa-to-pune-ertiga-cab"><i className="fa fa-car darkcolor"></i> Goa to Pune Ertiga Cab</Link></li>
// <li><Link to="/goa-to-pune-suv-cab"><i className="fa fa-car darkcolor"></i> Goa to Pune SUV Cab</Link></li>
// <li><Link to="/goa-to-pune-7-seater-cab"><i className="fa fa-car darkcolor"></i> Goa to Pune 7 Seater Cab</Link></li>
// <li><Link to="/goa-to-pune-luxury-cab"><i className="fa fa-car darkcolor"></i> Goa to Pune Luxury Cab</Link></li>


// <li><Link to="/north-goa-to-pune-cab"><i className="fa fa-car darkcolor"></i> North Goa to Pune Cab</Link></li>
// <li><Link to="/south-goa-to-pune-cab"><i className="fa fa-car darkcolor"></i> South Goa to Pune Cab</Link></li>
// <li><Link to="/goa-airport-to-pune-cab"><i className="fa fa-car darkcolor"></i> Goa Airport to Pune Cab</Link></li>
// <li><Link to="/mopa-airport-to-pune-cab"><i className="fa fa-car darkcolor"></i> Mopa Airport to Pune Cab</Link></li>
// <li><Link to="/dabolim-airport-to-pune-taxi"><i className="fa fa-car darkcolor"></i> Dabolim Airport to Pune Taxi</Link></li>
// <li><Link to="/panjim-to-pune-cab"><i className="fa fa-car darkcolor"></i> Panjim to Pune Cab</Link></li>
// <li><Link to="/calangute-to-pune-cab"><i className="fa fa-car darkcolor"></i> Calangute to Pune Cab</Link></li>
// <li><Link to="/baga-beach-to-pune-cab"><i className="fa fa-car darkcolor"></i> Baga Beach to Pune Cab</Link></li>
// <li><Link to="/madgaon-to-pune-taxi"><i className="fa fa-car darkcolor"></i> Madgaon to Pune Taxi</Link></li>
// <li><Link to="/mapusa-to-pune-cab"><i className="fa fa-car darkcolor"></i> Mapusa to Pune Cab</Link></li>
// <li><Link to="/best-cab-service-from-goa-to-pune"><i className="fa fa-car darkcolor"></i> Best Cab Service from Goa to Pune</Link></li>
// <li><Link to="/cheapest-one-way-cab-from-goa-to-pune"><i className="fa fa-car darkcolor"></i> Cheapest One Way Cab from Goa to Pune</Link></li>
// <li><Link to="/how-much-does-a-taxi-cost-from-goa-to-pune"><i className="fa fa-car darkcolor"></i> How Much Does a Taxi Cost from Goa to Pune</Link></li>
// <li><Link to="/best-taxi-service-from-goa-to-pune-for-family"><i className="fa fa-car darkcolor"></i> Best Taxi Service from Goa to Pune for Family</Link></li>
// <li><Link to="/reliable-cab-service-from-goa-to-pune"><i className="fa fa-car darkcolor"></i> Reliable Cab Service from Goa to Pune</Link></li>
// <li><Link to="/goa-to-pune-cab-booking-with-pickup-and-drop"><i className="fa fa-car darkcolor"></i> Goa to Pune Cab Booking with Pickup and Drop</Link></li>
// <li><Link to="/goa-to-pune-taxi-service-with-fixed-fare"><i className="fa fa-car darkcolor"></i> Goa to Pune Taxi Service with Fixed Fare</Link></li>
// <li><Link to="/best-innova-crysta-cab-from-goa-to-pune"><i className="fa fa-car darkcolor"></i> Best Innova Crysta Cab from Goa to Pune</Link></li>
// <li><Link to="/24-hours-cab-booking-from-goa-to-pune"><i className="fa fa-car darkcolor"></i> 24 Hours Cab Booking from Goa to Pune</Link></li>
//             <li><Link to="/pune-to-goa-cab"><i className="fa fa-car darkcolor"></i> Pune to Goa Cab</Link></li>
// <li><Link to="/pune-to-goa-car-rental"><i className="fa fa-car darkcolor"></i> Pune to Goa Car Rental</Link></li>
// <li><Link to="/pune-to-goa-taxi"><i className="fa fa-car darkcolor"></i> Pune to Goa Taxi</Link></li>
// <li><Link to="/pune-to-goa-taxi-fare"><i className="fa fa-car darkcolor"></i> Pune to Goa Taxi Fare</Link></li>
// <li><Link to="/pune-to-goa-cab-price"><i className="fa fa-car darkcolor"></i> Pune to Goa Cab Price</Link></li>
// <li><Link to="/pune-to-goa-cab-package"><i className="fa fa-car darkcolor"></i> Pune to Goa Cab Package</Link></li>
// <li><Link to="/pune-to-goa-cab-fare"><i className="fa fa-car darkcolor"></i> Pune to Goa Cab Fare</Link></li>
// <li><Link to="/best-cab-service-from-pune-to-goa"><i className="fa fa-car darkcolor"></i> Best Cab Service from Pune to Goa</Link></li>
// <li><Link to="/cab-service-from-pune-to-goa"><i className="fa fa-car darkcolor"></i> Cab Service from Pune to Goa</Link></li>
// <li><Link to="/car-hire-pune-to-goa"><i className="fa fa-car darkcolor"></i> Car Hire Pune to Goa</Link></li>
// <li><Link to="/car-rental-pune-to-goa"><i className="fa fa-car darkcolor"></i> Car Rental Pune to Goa</Link></li>
// <li><Link to="/one-way-cab-from-pune-to-goa"><i className="fa fa-car darkcolor"></i> One Way Cab from Pune to Goa</Link></li>
// <li><Link to="/pune-goa-cab-service"><i className="fa fa-car darkcolor"></i> Pune Goa Cab Service</Link></li>
// <li><Link to="/pune-to-goa-cab-booking"><i className="fa fa-car darkcolor"></i> Pune to Goa Cab Booking</Link></li>
// <li><Link to="/pune-to-goa-cab-charges"><i className="fa fa-car darkcolor"></i> Pune to Goa Cab Charges</Link></li>
// <li><Link to="/pune-to-goa-cab-cost"><i className="fa fa-car darkcolor"></i> Pune to Goa Cab Cost</Link></li>

//                     </ul>
//                   </div>
//                 </div>
//                 <div className="col-lg-4 col-md-6">
//                   <div className="footer-widget footer-menu">
//                     <h5 className="footer-title">Our Services</h5>
//   <ul className="p-0">
                   
                   
                   
                   
//                    <li><Link to="/pune-to-goa-cab-rental"><i className="fa fa-car darkcolor"></i> Pune to Goa Cab Rental</Link></li>
// <li><Link to="/pune-to-goa-cab-service-rates"><i className="fa fa-car darkcolor"></i> Pune to Goa Cab Service Rates</Link></li>
// <li><Link to="/pune-to-goa-cab-service-fare"><i className="fa fa-car darkcolor"></i> Pune to Goa Cab Service Fare</Link></li>
// <li><Link to="/pune-to-goa-car-booking"><i className="fa fa-car darkcolor"></i> Pune to Goa Car Booking</Link></li>
// <li><Link to="/pune-to-goa-car-hire"><i className="fa fa-car darkcolor"></i> Pune to Goa Car Hire</Link></li>
// <li><Link to="/pune-to-goa-car-rental-price"><i className="fa fa-car darkcolor"></i> Pune to Goa Car Rental Price</Link></li>
// <li><Link to="/pune-to-goa-innova-rental"><i className="fa fa-car darkcolor"></i> Pune to Goa Innova Rental</Link></li>
// <li><Link to="/pune-to-goa-one-way-cab"><i className="fa fa-car darkcolor"></i> Pune to Goa One Way Cab</Link></li>
// <li><Link to="/pune-to-goa-one-way-taxi"><i className="fa fa-car darkcolor"></i> Pune to Goa One Way Taxi</Link></li>
// <li><Link to="/pune-to-goa-private-cab"><i className="fa fa-car darkcolor"></i> Pune to Goa Private Cab</Link></li>
// <li><Link to="/pune-to-goa-taxi-fare-one-way"><i className="fa fa-car darkcolor"></i> Pune to Goa Taxi Fare One Way</Link></li>
// <li><Link to="/pune-to-goa-taxi-packages"><i className="fa fa-car darkcolor"></i> Pune to Goa Taxi Packages</Link></li>
// <li><Link to="/pune-to-goa-taxi-price"><i className="fa fa-car darkcolor"></i> Pune to Goa Taxi Price</Link></li>
// <li><Link to="/pune-to-goa-taxi-service"><i className="fa fa-car darkcolor"></i> Pune to Goa Taxi Service</Link></li>
// <li><Link to="/pune-to-lonavala-round-trip-cab"><i className="fa fa-car darkcolor"></i> Pune to Lonavala Round Trip Cab</Link></li>
// <li><Link to="/pune-to-mahabaleshwar-round-trip-cab"><i className="fa fa-car darkcolor"></i> Pune to Mahabaleshwar Round Trip Cab</Link></li>
// <li><Link to="/pune-to-bhimashankar-round-trip-taxi"><i className="fa fa-car darkcolor"></i> Pune to Bhimashankar Round Trip Taxi</Link></li>
// <li><Link to="/pune-to-goa-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Goa Cab Service</Link></li>
// <li><Link to="/pune-to-jyotirlinga-tour-package"><i className="fa fa-car darkcolor"></i> Pune to Jyotirlinga Tour Package</Link></li>
// <li><Link to="/pune-to-konkan-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Konkan Cab Service</Link></li>
// <li><Link to="/pune-to-akkalkot-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Akkalkot Cab Service</Link></li>
// <li><Link to="/pune-to-rajasthan-taxi-service"><i className="fa fa-car darkcolor"></i> Pune to Rajasthan Taxi Service</Link></li>
// <li><Link to="/pune-to-jaipur-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Jaipur Cab Service</Link></li>
// <li><Link to="/pune-to-ujjain-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Ujjain Cab Service</Link></li>
// <li><Link to="/pune-to-kolhapur-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Kolhapur Cab Service</Link></li>
// <li><Link to="/pune-to-pandharpur-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Pandharpur Cab Service</Link></li>
// <li><Link to="/pune-to-jyotiba-temple-cab"><i className="fa fa-car darkcolor"></i> Pune to Jyotiba Temple Cab</Link></li>
// <li><Link to="/pune-to-tuljapur-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Tuljapur Cab Service</Link></li>
// <li><Link to="/pune-outstation-cab-service"><i className="fa fa-car darkcolor"></i> Pune Outstation Cab Service</Link></li>
// <li><Link to="/pune-round-trip-taxi-service"><i className="fa fa-car darkcolor"></i> Pune Round Trip Taxi Service</Link></li>
// <li><Link to="/pune-outstation-car-rental"><i className="fa fa-car darkcolor"></i> Pune Outstation Car Rental</Link></li>
// <li><Link to="/pune-family-tour-package-by-car"><i className="fa fa-car darkcolor"></i> Pune Family Tour Package by Car</Link></li>
// <li><Link to="/pune-religious-tour-cab-service"><i className="fa fa-car darkcolor"></i> Pune Religious Tour Cab Service</Link></li>
// <li><Link to="/pune-pilgrimage-taxi-service"><i className="fa fa-car darkcolor"></i> Pune Pilgrimage Taxi Service</Link></li>
// <li><Link to="/pune-to-temple-darshan-cab"><i className="fa fa-car darkcolor"></i> Pune to Temple Darshan Cab</Link></li>
// <li><Link to="/pune-one-way-and-round-trip-cab"><i className="fa fa-car darkcolor"></i> Pune One Way and Round Trip Cab</Link></li>
// <li><Link to="/affordable-outstation-taxi-in-pune"><i className="fa fa-car darkcolor"></i> Affordable Outstation Taxi in Pune</Link></li>
// <li><Link to="/book-outstation-cab-in-pune"><i className="fa fa-car darkcolor"></i> Book Outstation Cab in Pune</Link></li>
// <li><Link to="/pune-to-mahabaleshwar-cab"><i className="fa fa-car darkcolor"></i> Pune to Mahabaleshwar Cab</Link></li>
// <li><Link to="/pune-to-shirdi-taxi"><i className="fa fa-car darkcolor"></i> Pune to Shirdi Taxi</Link></li>
// <li><Link to="/taxi-service-in-pune"><i className="fa fa-car darkcolor"></i> Taxi Service in Pune</Link></li>
// <li><Link to="/pune-to-bhimashankar-cab"><i className="fa fa-car darkcolor"></i> Pune to Bhimashankar Cab</Link></li>
// <li><Link to="/pune-to-shirdi-cab-charges"><i className="fa fa-car darkcolor"></i> Pune to Shirdi Cab Charges</Link></li>
// <li><Link to="/outstation-cabs-pune"><i className="fa fa-car darkcolor"></i> Outstation Cabs Pune</Link></li>
// <li><Link to="/pune-to-kolhapur-cab"><i className="fa fa-car darkcolor"></i> Pune to Kolhapur Cab</Link></li>
// <li><Link to="/cheapest-cab-service-in-pune"><i className="fa fa-car darkcolor"></i> Cheapest Cab Service in Pune</Link></li>
// <li><Link to="/pune-mumbai-airport-drop"><i className="fa fa-car darkcolor"></i> Pune Mumbai Airport Drop</Link></li>
// <li><Link to="/pune-to-shirdi-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Shirdi Cab Service</Link></li>
// <li><Link to="/taxi-in-pune"><i className="fa fa-car darkcolor"></i> Taxi in Pune</Link></li>
// <li><Link to="/pune-to-aurangabad-cab"><i className="fa fa-car darkcolor"></i> Pune to Aurangabad Cab</Link></li>
// <li><Link to="/pune-to-shirdi-cab-booking-service"><i className="fa fa-car darkcolor"></i> Pune to Shirdi Cab Booking Service</Link></li>
// <li><Link to="/pune-to-shirdi-taxi-drop"><i className="fa fa-car darkcolor"></i> Pune to Shirdi Taxi Drop</Link></li>
// <li><Link to="/best-cab-service-in-pune"><i className="fa fa-car darkcolor"></i> Best Cab Service in Pune</Link></li>
// <li><Link to="/pune-to-ashtavinayak-cabs"><i className="fa fa-car darkcolor"></i> Pune to Ashtavinayak Cabs</Link></li>
// <li><Link to="/pune-to-jyotirlinga-darshan-package"><i className="fa fa-car darkcolor"></i> Pune to Jyotirlinga Darshan Package</Link></li>
// <li><Link to="/pune-to-akkalkot-cabs"><i className="fa fa-car darkcolor"></i> Pune to Akkalkot Cabs</Link></li>
// <li><Link to="/pune-to-grishneshwar-jyotirlinga-cab"><i className="fa fa-car darkcolor"></i> Pune to Grishneshwar Jyotirlinga Cab</Link></li>
// <li><Link to="/pune-to-alibag-cab"><i className="fa fa-car darkcolor"></i> Pune to Alibag Cab</Link></li>
// <li><Link to="/pune-to-jyotiba-cab"><i className="fa fa-car darkcolor"></i> Pune to Jyotiba Cab</Link></li>
// <li><Link to="/pune-to-vidarbha-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Vidarbha Cab Service</Link></li>
//                     </ul>
//                   </div>
//                 </div>
//                 <div className="col-lg-4 col-md-6">
//                   <div className="footer-widget footer-menu">
//                     <h5 className="footer-title">Our Services</h5>
//                     <ul className="p-0">
// <li><Link to="/pune-railway-station-cab-service"><i className="fa fa-car darkcolor"></i> Pune Railway Station Cab Service</Link></li>
// <li><Link to="/pune-to-bangalore-cab"><i className="fa fa-car darkcolor"></i> Pune to Bangalore Cab</Link></li>
// <li><Link to="/pune-to-gujarat-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Gujarat Cab Service</Link></li>
// <li><Link to="/pune-to-nagpur-cab"><i className="fa fa-car darkcolor"></i> Pune to Nagpur Cab</Link></li>
// <li><Link to="/pune-to-ahmednagar-cab"><i className="fa fa-car darkcolor"></i> Pune to Ahmednagar Cab</Link></li>
// <li><Link to="/pune-to-latur-cab"><i className="fa fa-car darkcolor"></i> Pune to Latur Cab</Link></li>
// <li><Link to="/pune-to-satara-cab"><i className="fa fa-car darkcolor"></i> Pune to Satara Cab</Link></li>
// <li><Link to="/pune-to-sangli-cab"><i className="fa fa-car darkcolor"></i> Pune to Sangli Cab</Link></li>
// <li><Link to="/pune-to-solapur-cab"><i className="fa fa-car darkcolor"></i> Pune to Solapur Cab</Link></li>
// <li><Link to="/pune-airport-cab"><i className="fa fa-car darkcolor"></i> Pune Airport Cab</Link></li>
// <li><Link to="/pune-to-outstation-cabs"><i className="fa fa-car darkcolor"></i> Pune to Outstation Cabs</Link></li>
// <li><Link to="/pune-to-rajasthan-cab"><i className="fa fa-car darkcolor"></i> Pune to Rajasthan Cab</Link></li>
// <li><Link to="/pune-to-sambhajinagar-cab"><i className="fa fa-car darkcolor"></i> Pune to Sambhajinagar Cab</Link></li>
// <li><Link to="/pune-to-dhule-cab"><i className="fa fa-car darkcolor"></i> Pune to Dhule Cab</Link></li>
// <li><Link to="/pune-to-jalna-cab"><i className="fa fa-car darkcolor"></i> Pune to Jalna Cab</Link></li>
// <li><Link to="/pune-to-telangana-cab"><i className="fa fa-car darkcolor"></i> Pune to Telangana Cab</Link></li>
// <li><Link to="/pune-to-indore-cab"><i className="fa fa-car darkcolor"></i> Pune to Indore Cab</Link></li>
// <li><Link to="/pune-taxi-service"><i className="fa fa-car darkcolor"></i> Pune Taxi Service</Link></li>
// <li><Link to="/pune-one-way-cab-service"><i className="fa fa-car darkcolor"></i> Pune One Way Cab Service</Link></li>
// <li><Link to="/pune-local-and-outstation-cab"><i className="fa fa-car darkcolor"></i> Pune Local and Outstation Cab</Link></li>
// <li><Link to="/pune-to-jalgaon-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Jalgaon Cab Service</Link></li>
// <li><Link to="/ertiga-hire-in-pune"><i className="fa fa-car darkcolor"></i> Ertiga Hire in Pune</Link></li>
// <li><Link to="/ertiga-on-rent-in-pune"><i className="fa fa-car darkcolor"></i> Ertiga On Rent in Pune</Link></li>
// <li><Link to="/ertiga-on-rent-pune"><i className="fa fa-car darkcolor"></i> Ertiga on rent Pune</Link></li>
// <li><Link to="/ertiga-car-on-rent-in-pune"><i className="fa fa-car darkcolor"></i> Ertiga Car on Rent in Pune</Link></li>
// <li><Link to="/ertiga-cng-on-rent-in-pune"><i className="fa fa-car darkcolor"></i> Ertiga CNG on Rent in Pune</Link></li>
// <li><Link to="/ertiga-rent-in-pune"><i className="fa fa-car darkcolor"></i> Ertiga Rent in Pune</Link></li>
// <li><Link to="/ertiga-rent-per-km-in-pune"><i className="fa fa-car darkcolor"></i> Ertiga Rent per KM in Pune</Link></li>
// <li><Link to="/ertiga-rental-pune"><i className="fa fa-car darkcolor"></i> Ertiga Rental Pune</Link></li>
// <li><Link to="/maruti-ertiga-on-rent-in-pune"><i className="fa fa-car darkcolor"></i> Maruti Ertiga on Rent in Pune</Link></li>
// <li><Link to="/innova-crysta-on-rent-in-pune"><i className="fa fa-car darkcolor"></i> Innova Crysta On Rent in Pune</Link></li>
// <li><Link to="/innova-on-rent-pune"><i className="fa fa-car darkcolor"></i> Innova On Rent Pune</Link></li>
// <li><Link to="/innova-crysta-rental-pune"><i className="fa fa-car darkcolor"></i> Innova Crysta Rental Pune</Link></li>
// <li><Link to="/innova-car-hire-in-pune"><i className="fa fa-car darkcolor"></i> Innova Car Hire in Pune</Link></li>
// <li><Link to="/innova-car-rental-in-pune"><i className="fa fa-car darkcolor"></i> Innova Car Rental in Pune</Link></li>
// <li><Link to="/innova-car-rental-per-km-in-pune"><i className="fa fa-car darkcolor"></i> Innova Car Rental per KM in Pune</Link></li>
// <li><Link to="/innova-crysta-on-rent-pune"><i className="fa fa-car darkcolor"></i> Innova Crysta on Rent Pune</Link></li>
// <li><Link to="/innova-crysta-rent-in-pune"><i className="fa fa-car darkcolor"></i> Innova Crysta Rent in Pune</Link></li>
// <li><Link to="/pune-innova-rental"><i className="fa fa-car darkcolor"></i> Pune Innova Rental</Link></li>
// <li><Link to="/pune-mumbai-innova-rental"><i className="fa fa-car darkcolor"></i> Pune Mumbai Innova Rental</Link></li>
// <li><Link to="/pune-to-nanded-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Nanded Cab Service</Link></li>
// <li><Link to="/pune-to-surat-cab"><i className="fa fa-car darkcolor"></i> Pune to Surat Cab</Link></li>
// <li><Link to="/pune-to-ahmedabad-cab"><i className="fa fa-car darkcolor"></i> Pune to Ahmedabad Cab</Link></li>
// <li><Link to="/pune-to-trimbakeshwar-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Trimbakeshwar Cab Service</Link></li>
// <li><Link to="/pune-to-ashtavinayak-darshan-cab"><i className="fa fa-car darkcolor"></i> Pune to Ashtavinayak Darshan Cab</Link></li>
// <li><Link to="/pune-to-jejuri-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Jejuri Cab Service</Link></li>
// <li><Link to="/pune-to-aundha-nagnath-cab"><i className="fa fa-car darkcolor"></i> Pune to Aundha Nagnath Cab</Link></li>
// <li><Link to="/pune-to-konkan-darshan-cab"><i className="fa fa-car darkcolor"></i> Pune to Konkan Darshan Cab</Link></li>
// <li><Link to="/cab-service-in-pimpri-chinchwad"><i className="fa fa-car darkcolor"></i> Cab Service in Pimpri Chinchwad</Link></li>
// <li><Link to="/best-outstation-cab-service-in-pune"><i className="fa fa-car darkcolor"></i> Best Outstation Cab Service in Pune</Link></li>
// <li><Link to="/pune-to-panchgani-cabs"><i className="fa fa-car darkcolor"></i> Pune to Panchgani Cabs</Link></li>
// <li><Link to="/hinjewadi-cab-service"><i className="fa fa-car darkcolor"></i> Hinjewadi Cab Service</Link></li>
// <li><Link to="/cab-service-in-kharadi"><i className="fa fa-car darkcolor"></i> Cab Service in Kharadi</Link></li>
// <li><Link to="/cab-service-in-wagholi"><i className="fa fa-car darkcolor"></i> Cab Service in Wagholi</Link></li>
// <li><Link to="/cab-service-in-mundhwa"><i className="fa fa-car darkcolor"></i> Cab Service in Mundhwa</Link></li>
// <li><Link to="/cab-service-in-kalyani-nagar"><i className="fa fa-car darkcolor"></i> Cab Service in Kalyani Nagar</Link></li>
// <li><Link to="/cab-service-in-kothrud"><i className="fa fa-car darkcolor"></i> Cab Service in Kothrud</Link></li>
// </ul>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Footer Bottom */}
//       <div className="footer-bottom">
//         <div className="container">
//           <div className="copyright">
//             <div className="row align-items-center row-gap-3 text-center">
//               <div className="col-12">
//                   <p className="copyright-text text-white">
//               All Rights Reserved &copy;  <span className="darkcolorrr">National Tours & Travels</span> <span id="date">{new Date().getFullYear()}</span>{' '}
//                 <span href="#"> Developed By </span> <a href="https://www.dexterintelligence.com/" className='d-inline' target="_blank" rel="noopener noreferrer">
//                 <span className="darkcolorrr">&nbsp;Dexter Intelligence</span>
//               </a> | Hosted By <a href="https://www.urvahosting.com/" className='d-inline ' target="_blank" rel="noopener noreferrer">
//                 <span className="darkcolorrr">&nbsp;Urva Hosting</span>
//               </a>
//               </p>
//               </div>
              
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


