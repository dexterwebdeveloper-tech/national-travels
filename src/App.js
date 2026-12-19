
import './App.css';
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import "@fortawesome/fontawesome-free/css/all.min.css";
import Header from './components/Header';
import HeroSection from './components/HeroSlider';
import Footer from './components/Footer';
import Goatopunecab from './pages/Goa to Pune Cabs';
import Goatopunecabservice from './pages/Goa to Pune Cab Service';
import Goatopunetaxiservice from './pages/Goa to Pune Taxi Service';
import Goatopunecabbooking from './pages/Goa to Pune Cab Booking';
import Goatopunetaxibooking from './pages/Goa to Pune Taxi Booking';
import Goatopuneonewaycab from './pages/Goa to Pune One Way Cab';
import GoatopuneonewayTaxi from './pages/Goa to Pune One Way Taxi';
import Goatopunecarrental from './pages/Goa to Pune Car Rentals';
import Goatopuneoutstationcab from './pages/Goa to Pune Outstation Cab';
import Goatopunetaxifare from './pages/Goa to Pune Taxi Fare';
import Goatopunecabfare from './pages/Goa to Pune Cab Fare';
import ScrollToTop from './components/ScrollToTop';
import Goatopunecabchange from './pages/Goa to Pune Cab Charges';
import Goatopunetaxiprice from './pages/Goa to Pune Taxi Price';
import Goatopunecheapestcab from './pages/Goa to Pune Cheapest Cab';
import Goatopuneaffordabletaxi from './pages/Goa to Pune Affordable Taxi';
import Goatopunepriatecab from './pages/Goa to Pune Private Cab';
import Goatopuneonlinecabbooking from './pages/Goa to Pune Online Cab Booking';
import Goatopuneaccabservice from './pages/Goa to Pune AC Cab Service';
import Goatopunecarhire from './pages/Goa to Pune Car Hire';
import Goatopuneaoundtripcab from './pages/Goa to Pune Round Trip Cab';
import Goatopuneinnovacrystacab from './pages/Goa to Pune Innova Crysta Cab';
import Goatopuneinnovahycrosscab from './pages/Goa to Pune Innova Hycross Cab';
import Goatpuneinnovataxi from './pages/Goa to Pune Innova Taxi';
import Goatopuneertigacab from './pages/Goa to Pune Ertiga Cab';
import Goatopunesuvcab from './pages/Goa to Pune SUV Cab';
import Goatopunesevanseatercab from './pages/Goa to Pune 7 Seater Cab';
import Goatopuneluxurycab from './pages/Goa to Pune Luxury Cab';
import Northgoatopunecab from './pages/North Goa to Pune Cab';
import Southgoatopunecab from './pages/South Goa to Pune Cab';
import Goaaorporttopunecab from './pages/Goa Airport to Pune Cab';
import Mopaairporttopunecab from './pages/Mopa Airport to Pune Cab';
import Dabolimairporttopunetaxi from './pages/Dabolim Airport to Pune Taxi';
import Panjimtopunecab from './pages/Panjim to Pune Cab';
import Calangutetopunecab from './pages/Calangute to Pune Cab';
import Bagabeachtopunecab from './pages/Baga Beach to Pune Cab';
import Madgaontopunetaxi from './pages/Madgaon to Pune Taxi';
import Mapusatopunecab from './pages/Mapusa to Pune Cab';
import Bestcabservicefromgoatopune from './pages/Best Cab Service from Goa to Pune';
import Cheapestonewaycabfromgoatopune from './pages/Cheapest One Way Cab from Goa to Pune';
import Hoamuchdoesataxicostfromfoatopune from './pages/How Much Does a Taxi Cost from Goa to Pune';
import Besttaxiservicefromgoatopuneforfamiy from './pages/Best Taxi Service from Goa to Pune for Family';
import Reliablecabservicefromgoatopune from './pages/Reliable Cab Service from Goa to Pune';
import Goatopunecabbookingwithpickupanddrop from './pages/Goa to Pune Cab Booking with Pickup and Drop';
import Goatopunetaxiservicewithfixedfare from './pages/Goa to Pune Taxi Service with Fixed Fare';
import Bestinnovacrystacabfromgoatopune from './pages/Best Innova Crysta Cab from Goa to Pune';
import Twofourcabbookingfromgoatopune from './pages/24 Hours Cab Booking from Goa to Pune';
import Punetogoacab from './pages/Pune to Goa Cab';
import Punetogoacarrental from './pages/Pune to Goa Car Rental';
import Punetogoataxi from './pages/Pune to Goa Taxi';
import Punetogoataxifare from './pages/Pune to Goa Taxi Fare';
import Punetogoacabprice from './pages/Pune to Goa Cab Price';
import Punetogoacabpackages from './pages/Pune to Goa Cab Package';
import Punetogoacabfare from './pages/Pune to Goa Cab Fare';
import Bestcabservicefrompunetogoa from './pages/Best Cab Service from Pune to Goa';
import Cabservicefrompunetogoa from './pages/Cab Service from Pune to Goa';
import Carhirepunetogoa from './pages/Car Hire Pune to Goa';
import Carrentalpunetogoa from './pages/Car Rental Pune to Goa';
import Onewaycabfrompunetogoa from './pages/One Way Cab from Pune to Goa';
import Punetogoacabservice from './pages/Pune Goa Cab Service';
import Punetogoacabbooking from './pages/Pune to Goa Cab Booking';
import Punetogoacabcharges from './pages/Pune to Goa Cab Charges';
import Punetogoacabcost from './pages/Pune to Goa Cab Cost';
import Punetogoacabrental from './pages/Pune to Goa Cab Rental';
import Punetogoacabservicerates from './pages/Pune to Goa Cab Service Rates';
import Punetogoacabservicefare from './pages/Pune to Goa Cab Service Fare';
import Punetogoacarbooking from './pages/Pune to Goa Car Booking';
import Punetogoacarhire from './pages/Pune to Goa Car Hire';
import Punetogoacarrentalprice from './pages/Pune to Goa Car Rental Price';
import Punetogoainnovarental from './pages/Pune to Goa Innova Rental';
import Punetogoaonewaycab from './pages/Pune to Goa One Way Cab';
import Punetogoaonewaytaxi from './pages/Pune to Goa One Way Taxi';
import Punetogoaprivatecab from './pages/Pune to Goa Private Cab';
import Punetogoataxifareonway from './pages/Pune to Goa Taxi Fare One Way';
import Punetogoataxipackages from './pages/Pune to Goa Taxi Packages';
import Punetogoataxiprice from './pages/Pune to Goa Taxi Price';
import Punetogoataxiservice from './pages/Pune to Goa Taxi Service';
import Punetolonavalaroundtripcab from './pages/Pune to Lonavala Round Trip Cab';
import Punetomahabaleshwarrounttrip from './pages/Pune to Mahabaleshwar Round Trip Cab';
import Punetobhimashankarroundtrip from './pages/Pune to Bhimashankar Round Trip Taxi';
import Punetogoacabservicee from './pages/Pune to Goa Cab Service';
import Punetojyotilingatourpackages from './pages/Pune to Jyotirlinga Tour Package';
import Punetokonkancabservice from './pages/Pune to Konkan Cab Service';
import Punetoakkalkotcabservice from './pages/Pune to Akkalkot Cab Service';
import Punetorajshthantaxi from './pages/Pune to Rajasthan Taxi Service';
import Punetojaipurcab from './pages/Pune to Jaipur Cab Service';
import Punetoujjaincabservice from './pages/Pune to Ujjain Cab Service';
import Punetokolhapurcabservice from './pages/Pune to Kolhapur Cab Service';
import Punetopandharpurcab from './pages/Pune to Pandharpur Cab Service';
import Punetojyotibatemplecab from './pages/Pune to Jyotiba Temple Cab';
import Punetotuljapurcab from './pages/Pune to Tuljapur Cab Service';
import Puneoutstationcabservice from './pages/Pune Outstation Cab Service';
import Punetoroundtriptaxi from './pages/Pune Round Trip Taxi Service';
import Puneouttstationcarental from './pages/Pune Outstation Car Rental';
import Punefamilytourpackagebycar from './pages/Pune Family Tour Package by Car';
import Punereligiontourcab from './pages/Pune Religious Tour Cab Service';
import Punetopilgrimtaxiservice from './pages/Pune Pilgrimage Taxi Service';
import Punetotempledarshancab from './pages/Pune to Temple Darshan Cab';
import Puneonewayandroundtripcab from './pages/Pune One Way and Round Trip Cab';
import Affordableoutsttaiontaxiinpune from './pages/Affordable Outstation Taxi in Pune';
import Bookouttstaioncabinpune from './pages/Book Outstation Cab in Pune';
import Punetomahabaleshwarcab from './pages/Pune to Mahabaleshwar Cab';
import Punetoshirditaxi from './pages/Pune to Shirdi Taxi';
import Taxiserviceinpune from './pages/Taxi Service in Pune';
import Punetobhimashankarcab from './pages/Pune to Bhimashankar Cab';
import Punetoshirdicab from './pages/Pune to Shirdi Cab Charges';
import Outstationcabspune from './pages/Outstation Cabs Pune';
import Punetokolhapurcab from './pages/Pune to Kolhapur Cab';
import Cheapestcabserviceinpune from './pages/Cheapest Cab Service in Pune';
import Punemumbaiairportdrop from './pages/Pune Mumbai Airport Drop';
import Punetoshirdicabservice from './pages/Pune to Shirdi Cab Service';
import Taxiinpune from './pages/Taxi in Pune';
import Punetoaurangabadcab from './pages/Pune to Aurangabad Cab';
import Punetoshirdicabooking from './pages/Pune to Shirdi Cab Booking Service';
import Punetoshirditaxidrop from './pages/Pune to Shirdi Taxi Drop';
import Bestcabserviceinpune from './pages/Best Cab Service in Pune';
import Punetoashtavinyakcab from './pages/Pune to Ashtavinayak Cabs';
import Punetojyotilingadarshanpackage from './pages/Pune to Jyotirlinga Darshan Package';
import Punetoakkalkotcab from './pages/Pune to Akkalkot Cabs';
import Punetosrishneshwarjyotilinga from './pages/Pune to Grishneshwar Jyotirlinga Cab';
import Punetoalibaugcab from './pages/Pune to Alibag Cab';
import Punetojyotilbacab from './pages/Pune to Jyotiba Cab';
import Punetovidharbhcab from './pages/Pune to Vidarbha Cab Service';
import Punerailwaystationcabservice from './pages/Pune Railway Station Cab Service';
import Punebanglorecab from './pages/Pune to Bangalore Cab';
import Punetogujrajcabservice from './pages/Pune to Gujarat Cab Service';
import Punetonagpurcab from './pages/Pune to Nagpur Cab';
import Punetoahmednagarcab from './pages/Pune to Ahmednagar Cab';
import Punetolaturcab from './pages/Pune to Latur Cab';
import Punetosataracab from './pages/Pune to Satara Cab';
import Punetosanglicab from './pages/Pune to Sangli Cab';
import Punetosolapurcab from './pages/Pune to Solapur Cab';
import Puneairportcab from './pages/Pune Airport Cab';
import Punetooutstationcab from './pages/Pune to Outstation Cabs';
import Punetorajsthancab from './pages/Pune to Rajasthan Cab';
import Punetosambhajinagarcab from './pages/Pune to Sambhajinagar Cab';
import Punetoshulecab from './pages/Pune to Dhule Cab';
import Punetojalnacab from './pages/Pune to Jalna Cab';
import Punetotelanganacab from './pages/Pune to Telangana Cab';
import Punetoindorecab from './pages/Pune to Indore Cab';
import Punetaxiservice from './pages/Pune Taxi Service';
import Puneonewaycabservice from './pages/Pune One Way Cab Service';
import Punelocalandoutstationcab from './pages/Pune Local and Outstation Cab';
import Punetojalgaoncab from './pages/Pune to Jalgaon Cab Service';
import Ertigahireinpune from './pages/Ertiga Hire in Pune';
import Ertigaonrentinpune from './pages/Ertiga On Rent in Pune';
import Ertigaonrentpune from './pages/Ertiga on rent Pune';
import Ertigacaronrentinpune from './pages/Ertiga Car on Rent in Pune';
import Ertigacngonrentinpune from './pages/Ertiga CNG on Rent in Pune';
import Ertigarentinpune from './pages/Ertiga Rent in Pune';
import Ertigarentperkminpune from './pages/Ertiga Rent per KM in Pune';
import Ertigarentalpune from './pages/Ertiga Rental Pune';
import Marutiertigaonrentinpune from './pages/Maruti Ertiga on Rent in Pune';
import Innovacrstaonrentinpune from './pages/Innova Crysta On Rent in Pune';
import Innovaonrentpune from './pages/Innova On Rent Pune';
import Innovacrystarentalpune from './pages/Innova Crysta Rental Pune';
import Innovacarhireinpune from './pages/Innova Car Hire in Pune';
import Innovacarrentalinpune from './pages/Innova Car Rental in Pune';
import Innovacarrentalperkminpune from './pages/Innova Car Rental per KM in Pune';
import Innovacrystaonrentpune from './pages/Innova Crysta on Rent Pune';
import Innovacrystarentinpune from './pages/Innova Crysta Rent in Pune';
import Puneinnovarental from './pages/Pune Innova Rental';
import Punemumbaiinnovarental from './pages/Pune Mumbai Innova Rental';
import Punetonandedcabservice from './pages/Pune to Nanded Cab Service';
import Punetosuratcab from './pages/Pune to Surat Cab';
import Punetoahmedabadcab from './pages/Pune to Ahmedabad Cab';
import Punetotrimbkeshwarcab from './pages/Pune to Trimbakeshwar Cab Service';
import Punetoashtavinayakdarshancab from './pages/Pune to Ashtavinayak Darshan Cab';
import Punetojejuricabservice from './pages/Pune to Jejuri Cab Service';
import Punetoaundhnagnathcab from './pages/Pune to Aundha Nagnath Cab';
import Punetokonkandarshancab from './pages/Pune to Konkan Darshan Cab';
import Cabserviceinpimprichichwad from './pages/Cab Service in Pimpri Chinchwad';
import Bestoutstationcabserviceinpune from './pages/Best Outstation Cab Service in Pune';
import Punetopanchganicabs from './pages/Pune to Panchgani Cabs';
import Hinjewadicabservice from './pages/Hinjewadi Cab Service';
import Cabserviceinkharadi from './pages/Cab Service in Kharadi';
import Cabserviceinwagholi from './pages/Cab Service in Wagholi';
import Cabserviceinmundhwaa from './pages/Cab Service in Mundhwa';
import Cabserviceinkalyaninagar from './pages/Cab Service in Kalyani Nagar';
import Cabserviceinkothrud from './pages/Cab Service in Kothrud';
import TermsConditions from './components/TermsConditions';
import PrivacyPolicy from './components/PrivacyPolicy';
import AboutUs from './pages/AboutUs';
import Fleets from './pages/Fleets';
import OurNetwork from './pages/OurNetwork';
import Career from './components/Career';
import Gallery from './components/Gallery';
import OnlinePayment from './components/OnlinePayment';
import Contact from './components/Contact';
import Enquiry from './components/Enquiry';
import Packages from './pages/Packages';
import Services from './components/Services';
import ContactButtons from './components/ContactButtons';

function App() {
  return (
    <Router>
      <ContactButtons />
      <ScrollToTop />
<Header />
      <Routes>
        <Route path="/" element={<HeroSection />} />
        <Route path="/term-condition" element={<TermsConditions />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/our-fleet" element={<Fleets />} />
        <Route path="/OurNetwork" element={<OurNetwork />} />
        <Route path="/career" element={<Career />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/services" element={<Services />} />
        <Route path="/enquiry" element={<Enquiry />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/Online-Payment" element={<OnlinePayment />} />
        <Route path="/goa-to-pune-cabs" element={<Goatopunecab />} />
        <Route path="/goa-to-pune-cab-service" element={<Goatopunecabservice />} />
<Route path="/goa-to-pune-taxi-service" element={<Goatopunetaxiservice />} />
<Route path="/goa-to-pune-cab-booking" element={<Goatopunecabbooking />} />
<Route path="/goa-to-pune-taxi-booking" element={<Goatopunetaxibooking />} />
<Route path="/goa-to-pune-one-way-cab" element={<Goatopuneonewaycab />} />
<Route path="/goa-to-pune-one-way-taxi" element={<GoatopuneonewayTaxi />} />
<Route path="/goa-to-pune-car-rentals" element={<Goatopunecarrental />} />
<Route path="/goa-to-pune-outstation-cab" element={<Goatopuneoutstationcab />} />
<Route path="/goa-to-pune-taxi-fare" element={<Goatopunetaxifare />} />
<Route path="/goa-to-pune-cab-fare" element={<Goatopunecabfare />} />
<Route path="/goa-to-pune-cab-charges" element={<Goatopunecabchange />} />
<Route path="/goa-to-pune-taxi-price" element={<Goatopunetaxiprice />} />
<Route path="/goa-to-pune-cheapest-cab" element={<Goatopunecheapestcab />} />
<Route path="/goa-to-pune-affordable-taxi" element={<Goatopuneaffordabletaxi />} />
<Route path="/goa-to-pune-private-cab" element={<Goatopunepriatecab />} />
<Route path="/goa-to-pune-online-cab-booking" element={<Goatopuneonlinecabbooking />} />
<Route path="/goa-to-pune-ac-cab-service" element={<Goatopuneaccabservice />} />
<Route path="/goa-to-pune-car-hire" element={<Goatopunecarhire />} />
<Route path="/goa-to-pune-round-trip-cab" element={<Goatopuneaoundtripcab />} />
<Route path="/goa-to-pune-innova-crysta-cab" element={<Goatopuneinnovacrystacab />} />
<Route path="/goa-to-pune-innova-hycross-cab" element={<Goatopuneinnovahycrosscab />} />
<Route path="/goa-to-pune-innova-taxi" element={<Goatpuneinnovataxi />} />
<Route path="/goa-to-pune-ertiga-cab" element={<Goatopuneertigacab />} />
<Route path="/goa-to-pune-suv-cab" element={<Goatopunesuvcab />} />
<Route path="/goa-to-pune-7-seater-cab" element={<Goatopunesevanseatercab />} />
<Route path="/goa-to-pune-luxury-cab" element={<Goatopuneluxurycab />} />

<Route path="/north-goa-to-pune-cab" element={<Northgoatopunecab />} />
<Route path="/south-goa-to-pune-cab" element={<Southgoatopunecab />} />
<Route path="/goa-airport-to-pune-cab" element={<Goaaorporttopunecab />} />
<Route path="/mopa-airport-to-pune-cab" element={<Mopaairporttopunecab />} />
<Route path="/dabolim-airport-to-pune-taxi" element={<Dabolimairporttopunetaxi />} />
<Route path="/panjim-to-pune-cab" element={<Panjimtopunecab />} />
<Route path="/calangute-to-pune-cab" element={<Calangutetopunecab />} />
<Route path="/baga-beach-to-pune-cab" element={<Bagabeachtopunecab />} />
<Route path="/madgaon-to-pune-taxi" element={<Madgaontopunetaxi />} />
<Route path="/mapusa-to-pune-cab" element={<Mapusatopunecab />} />
<Route path="/best-cab-service-from-goa-to-pune" element={<Bestcabservicefromgoatopune />} />
<Route path="/cheapest-one-way-cab-from-goa-to-pune" element={<Cheapestonewaycabfromgoatopune />} />
<Route path="/how-much-does-a-taxi-cost-from-goa-to-pune" element={<Hoamuchdoesataxicostfromfoatopune />} />
<Route path="/best-taxi-service-from-goa-to-pune-for-family" element={<Besttaxiservicefromgoatopuneforfamiy />} />
<Route path="/reliable-cab-service-from-goa-to-pune" element={<Reliablecabservicefromgoatopune />} />
<Route path="/goa-to-pune-cab-booking-with-pickup-and-drop" element={<Goatopunecabbookingwithpickupanddrop />} />
<Route path="/goa-to-pune-taxi-service-with-fixed-fare" element={<Goatopunetaxiservicewithfixedfare />} />
<Route path="/best-innova-crysta-cab-from-goa-to-pune" element={<Bestinnovacrystacabfromgoatopune />} />
<Route path="/24-hours-cab-booking-from-goa-to-pune" element={<Twofourcabbookingfromgoatopune />} />
<Route path="/pune-to-goa-cab" element={<Punetogoacab />} />
<Route path="/pune-to-goa-car-rental" element={<Punetogoacarrental />} />
<Route path="/pune-to-goa-taxi" element={<Punetogoataxi />} />
<Route path="/pune-to-goa-taxi-fare" element={<Punetogoataxifare />} />
<Route path="/pune-to-goa-cab-price" element={<Punetogoacabprice />} />
<Route path="/pune-to-goa-cab-package" element={<Punetogoacabpackages />} />
<Route path="/pune-to-goa-cab-fare" element={<Punetogoacabfare />} />
<Route path="/best-cab-service-from-pune-to-goa" element={<Bestcabservicefrompunetogoa />} />
<Route path="/cab-service-from-pune-to-goa" element={<Cabservicefrompunetogoa />} />
<Route path="/car-hire-pune-to-goa" element={<Carhirepunetogoa />} />
<Route path="/car-rental-pune-to-goa" element={<Carrentalpunetogoa />} />
<Route path="/one-way-cab-from-pune-to-goa" element={<Onewaycabfrompunetogoa />} />
<Route path="/pune-goa-cab-service" element={<Punetogoacabservice />} />
<Route path="/pune-to-goa-cab-booking" element={<Punetogoacabbooking />} />
<Route path="/pune-to-goa-cab-charges" element={<Punetogoacabcharges />} />
<Route path="/pune-to-goa-cab-cost" element={<Punetogoacabcost />} />

<Route path="/pune-to-goa-cab-rental" element={<Punetogoacabrental />} />
<Route path="/pune-to-goa-cab-service-rates" element={<Punetogoacabservicerates />} />
<Route path="/pune-to-goa-cab-service-fare" element={<Punetogoacabservicefare />} />
<Route path="/pune-to-goa-car-booking" element={<Punetogoacarbooking />} />
<Route path="/pune-to-goa-car-hire" element={<Punetogoacarhire />} />
<Route path="/pune-to-goa-car-rental-price" element={<Punetogoacarrentalprice />} />
<Route path="/pune-to-goa-innova-rental" element={<Punetogoainnovarental />} />
<Route path="/pune-to-goa-one-way-cab" element={<Punetogoaonewaycab />} />
<Route path="/pune-to-goa-one-way-taxi" element={<Punetogoaonewaytaxi />} />
<Route path="/pune-to-goa-private-cab" element={<Punetogoaprivatecab />} />
<Route path="/pune-to-goa-taxi-fare-one-way" element={<Punetogoataxifareonway />} />
<Route path="/pune-to-goa-taxi-packages" element={<Punetogoataxipackages />} />
<Route path="/pune-to-goa-taxi-price" element={<Punetogoataxiprice />} />
<Route path="/pune-to-goa-taxi-service" element={<Punetogoataxiservice />} />
<Route path="/pune-to-lonavala-round-trip-cab" element={<Punetolonavalaroundtripcab />} />
<Route path="/pune-to-mahabaleshwar-round-trip-cab" element={<Punetomahabaleshwarrounttrip />} />
<Route path="/pune-to-bhimashankar-round-trip-taxi" element={<Punetobhimashankarroundtrip />} />
<Route path="/pune-to-goa-cab-service" element={<Punetogoacabservicee />} />
<Route path="/pune-to-jyotirlinga-tour-package" element={<Punetojyotilingatourpackages />} />
<Route path="/pune-to-konkan-cab-service" element={<Punetokonkancabservice />} />
<Route path="/pune-to-akkalkot-cab-service" element={<Punetoakkalkotcabservice />} />
<Route path="/pune-to-rajasthan-taxi-service" element={<Punetorajshthantaxi />} />
<Route path="/pune-to-jaipur-cab-service" element={<Punetojaipurcab />} />
<Route path="/pune-to-ujjain-cab-service" element={<Punetoujjaincabservice />} />
<Route path="/pune-to-kolhapur-cab-service" element={<Punetokolhapurcabservice />} />
<Route path="/pune-to-pandharpur-cab-service" element={<Punetopandharpurcab />} />
<Route path="/pune-to-jyotiba-temple-cab" element={<Punetojyotibatemplecab />} />
<Route path="/pune-to-tuljapur-cab-service" element={<Punetotuljapurcab />} />
<Route path="/pune-outstation-cab-service" element={<Puneoutstationcabservice />} />
<Route path="/pune-round-trip-taxi-service" element={<Punetoroundtriptaxi />} />
<Route path="/pune-outstation-car-rental" element={<Puneouttstationcarental />} />
<Route path="/pune-family-tour-package-by-car" element={<Punefamilytourpackagebycar />} />
<Route path="/pune-religious-tour-cab-service" element={<Punereligiontourcab />} />
<Route path="/pune-pilgrimage-taxi-service" element={<Punetopilgrimtaxiservice />} />
<Route path="/pune-to-temple-darshan-cab" element={<Punetotempledarshancab />} />
<Route path="/pune-one-way-and-round-trip-cab" element={<Puneonewayandroundtripcab />} />
<Route path="/affordable-outstation-taxi-in-pune" element={<Affordableoutsttaiontaxiinpune />} />
<Route path="/book-outstation-cab-in-pune" element={<Bookouttstaioncabinpune />} />
<Route path="/pune-to-mahabaleshwar-cab" element={<Punetomahabaleshwarcab />} />
<Route path="/pune-to-shirdi-taxi" element={<Punetoshirditaxi />} />
<Route path="/taxi-service-in-pune" element={<Taxiserviceinpune />} />
<Route path="/pune-to-bhimashankar-cab" element={<Punetobhimashankarcab />} />
<Route path="/pune-to-shirdi-cab-charges" element={<Punetoshirdicab />} />
<Route path="/outstation-cabs-pune" element={<Outstationcabspune />} />
<Route path="/pune-to-kolhapur-cab" element={<Punetokolhapurcab />} />
<Route path="/cheapest-cab-service-in-pune" element={<Cheapestcabserviceinpune />} />
<Route path="/pune-mumbai-airport-drop" element={<Punemumbaiairportdrop />} />
<Route path="/pune-to-shirdi-cab-service" element={<Punetoshirdicabservice />} />
<Route path="/taxi-in-pune" element={<Taxiinpune />} />
<Route path="/pune-to-aurangabad-cab" element={<Punetoaurangabadcab />} />
<Route path="/pune-to-shirdi-cab-booking-service" element={<Punetoshirdicabooking />} />
<Route path="/pune-to-shirdi-taxi-drop" element={<Punetoshirditaxidrop />} />
<Route path="/best-cab-service-in-pune" element={<Bestcabserviceinpune />} />
<Route path="/pune-to-ashtavinayak-cabs" element={<Punetoashtavinyakcab />} />
<Route path="/pune-to-jyotirlinga-darshan-package" element={<Punetojyotilingadarshanpackage />} />
<Route path="/pune-to-akkalkot-cabs" element={<Punetoakkalkotcab />} />
<Route path="/pune-to-grishneshwar-jyotirlinga-cab" element={<Punetosrishneshwarjyotilinga />} />
<Route path="/pune-to-alibag-cab" element={<Punetoalibaugcab />} />
<Route path="/pune-to-jyotiba-cab" element={<Punetojyotilbacab />} />
<Route path="/pune-to-vidarbha-cab-service" element={<Punetovidharbhcab />} />


<Route path="/pune-railway-station-cab-service" element={<Punerailwaystationcabservice />} />
<Route path="/pune-to-bangalore-cab" element={<Punebanglorecab />} />
<Route path="/pune-to-gujarat-cab-service" element={<Punetogujrajcabservice />} />
<Route path="/pune-to-nagpur-cab" element={<Punetonagpurcab />} />
<Route path="/pune-to-ahmednagar-cab" element={<Punetoahmednagarcab />} />
<Route path="/pune-to-latur-cab" element={<Punetolaturcab />} />
<Route path="/pune-to-satara-cab" element={<Punetosataracab />} />
<Route path="/pune-to-sangli-cab" element={<Punetosanglicab />} />
<Route path="/pune-to-solapur-cab" element={<Punetosolapurcab />} />
<Route path="/pune-airport-cab" element={<Puneairportcab />} />
<Route path="/pune-to-outstation-cabs" element={<Punetooutstationcab />} />
<Route path="/pune-to-rajasthan-cab" element={<Punetorajsthancab />} />
<Route path="/pune-to-sambhajinagar-cab" element={<Punetosambhajinagarcab />} />
<Route path="/pune-to-dhule-cab" element={<Punetoshulecab />} />
<Route path="/pune-to-jalna-cab" element={<Punetojalnacab />} />
<Route path="/pune-to-telangana-cab" element={<Punetotelanganacab />} />
<Route path="/pune-to-indore-cab" element={<Punetoindorecab />} />
<Route path="/pune-taxi-service" element={<Punetaxiservice />} />
<Route path="/pune-one-way-cab-service" element={<Puneonewaycabservice />} />
<Route path="/pune-local-and-outstation-cab" element={<Punelocalandoutstationcab />} />
<Route path="/pune-to-jalgaon-cab-service" element={<Punetojalgaoncab />} />
<Route path="/ertiga-hire-in-pune" element={<Ertigahireinpune />} />
<Route path="/ertiga-on-rent-in-pune" element={<Ertigaonrentinpune />} />
<Route path="/ertiga-on-rent-pune" element={<Ertigaonrentpune />} />
<Route path="/ertiga-car-on-rent-in-pune" element={<Ertigacaronrentinpune />} />
<Route path="/ertiga-cng-on-rent-in-pune" element={<Ertigacngonrentinpune />} />
<Route path="/ertiga-rent-in-pune" element={<Ertigarentinpune />} />
<Route path="/ertiga-rent-per-km-in-pune" element={<Ertigarentperkminpune />} />
<Route path="/ertiga-rental-pune" element={<Ertigarentalpune />} />
<Route path="/maruti-ertiga-on-rent-in-pune" element={<Marutiertigaonrentinpune />} />
<Route path="/innova-crysta-on-rent-in-pune" element={<Innovacrstaonrentinpune />} />
<Route path="/innova-on-rent-pune" element={<Innovaonrentpune />} />
<Route path="/innova-crysta-rental-pune" element={<Innovacrystarentalpune />} />
<Route path="/innova-car-hire-in-pune" element={<Innovacarhireinpune />} />
<Route path="/innova-car-rental-in-pune" element={<Innovacarrentalinpune />} />
<Route path="/innova-car-rental-per-km-in-pune" element={<Innovacarrentalperkminpune />} />
<Route path="/innova-crysta-on-rent-pune" element={<Innovacrystaonrentpune />} />
<Route path="/innova-crysta-rent-in-pune" element={<Innovacrystarentinpune />} />
<Route path="/pune-innova-rental" element={<Puneinnovarental />} />
<Route path="/pune-mumbai-innova-rental" element={<Punemumbaiinnovarental />} />
<Route path="/pune-to-nanded-cab-service" element={<Punetonandedcabservice />} />
<Route path="/pune-to-surat-cab" element={<Punetosuratcab />} />
<Route path="/pune-to-ahmedabad-cab" element={<Punetoahmedabadcab />} />
<Route path="/pune-to-trimbakeshwar-cab-service" element={<Punetotrimbkeshwarcab />} />
<Route path="/pune-to-ashtavinayak-darshan-cab" element={<Punetoashtavinayakdarshancab />} />
<Route path="/pune-to-jejuri-cab-service" element={<Punetojejuricabservice />} />
<Route path="/pune-to-aundha-nagnath-cab" element={<Punetoaundhnagnathcab />} />
<Route path="/pune-to-konkan-darshan-cab" element={<Punetokonkandarshancab />} />
<Route path="/cab-service-in-pimpri-chinchwad" element={<Cabserviceinpimprichichwad />} />
<Route path="/best-outstation-cab-service-in-pune" element={<Bestoutstationcabserviceinpune />} />
<Route path="/pune-to-panchgani-cabs" element={<Punetopanchganicabs />} />
<Route path="/hinjewadi-cab-service" element={<Hinjewadicabservice />} />
<Route path="/cab-service-in-kharadi" element={<Cabserviceinkharadi />} />
<Route path="/cab-service-in-wagholi" element={<Cabserviceinwagholi />} />
<Route path="/cab-service-in-mundhwa" element={<Cabserviceinmundhwaa />} />
<Route path="/cab-service-in-kalyani-nagar" element={<Cabserviceinkalyaninagar />} />
<Route path="/cab-service-in-kothrud" element={<Cabserviceinkothrud />} />
      </Routes>



      <Footer />
    </Router>
  );
}

export default App;
