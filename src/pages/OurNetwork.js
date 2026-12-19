import React, { useState } from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  CircleMarker,
  useMap,
} from "react-leaflet";

import L from "leaflet";

import "leaflet/dist/leaflet.css";
import "./OurNetwork.css";

const destinations = [
  {
    id: 1,
    name: "Pune",
    title: "Pune Cab Services",
    position: [18.5204, 73.8567],
    icon: "fas fa-car",
    category: "Local & Outstation",
    description:
      "Book comfortable cabs for Pune local travel, airport transfers, corporate transportation and outstation journeys.",
  },
  {
    id: 2,
    name: "Mumbai",
    title: "Mumbai Outstation Cabs",
    position: [19.076, 72.8777],
    icon: "fas fa-route",
    category: "Outstation Travel",
    description:
      "Convenient Mumbai outstation cab services for family trips, business travel, airport transfers and long-distance journeys.",
  },
  {
    id: 3,
    name: "Mumbai - Pune - Mumbai",
    title: "Mumbai ↔ Pune Cab Service",
    position: [18.7557, 73.4091],
    icon: "fas fa-exchange-alt",
    category: "Two-Way Connectivity",
    description:
      "Comfortable Mumbai to Pune and Pune to Mumbai cab services for one-way trips, round trips and airport transfers.",
  },
  {
    id: 4,
    name: "Nashik",
    title: "Nashik Cab Services",
    position: [19.9975, 73.7898],
    icon: "fas fa-map-marked-alt",
    category: "City & Pilgrimage Tours",
    description:
      "Explore Nashik, Trimbakeshwar and nearby destinations with convenient cab rental services from Pune and Mumbai.",
  },
  {
    id: 5,
    name: "Kolhapur",
    title: "Kolhapur Cab Services",
    position: [16.705, 74.2433],
    icon: "fas fa-gopuram",
    category: "Darshan & Family Tours",
    description:
      "Plan comfortable journeys to Kolhapur for Mahalakshmi Darshan, family vacations, sightseeing and business travel.",
  },
  {
    id: 6,
    name: "Goa",
    title: "Goa Outstation Cabs",
    position: [15.4909, 73.8278],
    icon: "fas fa-umbrella-beach",
    category: "Holiday & Leisure Travel",
    description:
      "Enjoy convenient Goa cab services for beach holidays, family vacations, hotel transfers and weekend road trips.",
  },
  {
    id: 7,
    name: "Chhatrapati Sambhajinagar",
    title: "Sambhajinagar (Aurangabad) Cabs",
    position: [19.8762, 75.3433],
    icon: "fas fa-landmark",
    category: "Heritage & Religious Tours",
    description:
      "Discover Chhatrapati Sambhajinagar, Ajanta Caves, Ellora Caves and Grishneshwar with National Travels.",
  },
  {
    id: 8,
    name: "Shirdi",
    title: "Shirdi Darshan Cabs",
    position: [19.7645, 74.4762],
    icon: "fas fa-gopuram",
    category: "Pilgrimage Travel",
    description:
      "Arrange comfortable cab journeys for Sai Baba Darshan, Shirdi pilgrimage tours and nearby religious destinations.",
  },
  {
    id: 9,
    name: "Mahabaleshwar",
    title: "Mahabaleshwar Cab Services",
    position: [17.9307, 73.6477],
    icon: "fas fa-mountain",
    category: "Weekend & Hill Station Tours",
    description:
      "Travel to Mahabaleshwar and Panchgani for scenic holidays, family outings and relaxing weekend trips.",
  },
  {
    id: 10,
    name: "Nagpur",
    title: "Nagpur Outstation Cabs",
    position: [21.1458, 79.0882],
    icon: "fas fa-car-side",
    category: "Long Distance Travel",
    description:
      "Convenient outstation cab arrangements for Nagpur, Vidarbha and nearby destinations across Maharashtra.",
  },
];

const panIndiaDestinations = [
  {
    name: "Ahmedabad",
    position: [23.0225, 72.5714],
  },
  {
    name: "Surat",
    position: [21.1702, 72.8311],
  },
  {
    name: "Indore",
    position: [22.7196, 75.8577],
  },
  {
    name: "Hyderabad",
    position: [17.385, 78.4867],
  },
  {
    name: "Bengaluru",
    position: [12.9716, 77.5946],
  },
  {
    name: "Chennai",
    position: [13.0827, 80.2707],
  },
  {
    name: "New Delhi",
    position: [28.6139, 77.209],
  },
  {
    name: "Jaipur",
    position: [26.9124, 75.7873],
  },
  {
    name: "Udaipur",
    position: [24.5854, 73.7125],
  },
  {
    name: "Varanasi",
    position: [25.3176, 82.9739],
  },
];

const mumbaiPosition = [19.076, 72.8777];
const punePosition = [18.5204, 73.8567];

const regionalRoutes = [
  [mumbaiPosition, punePosition],
  [mumbaiPosition, [19.9975, 73.7898]],
  [mumbaiPosition, [19.8762, 75.3433]],
  [mumbaiPosition, [15.4909, 73.8278]],
  [punePosition, [19.9975, 73.7898]],
  [punePosition, [16.705, 74.2433]],
  [punePosition, [19.7645, 74.4762]],
  [punePosition, [17.9307, 73.6477]],
  [punePosition, [21.1458, 79.0882]],
  [[16.705, 74.2433], [15.4909, 73.8278]],
];

const createMarkerIcon = (isActive = false) => {
  return L.divIcon({
    className: "nt-custom-marker",
    html: `
      <div class="nt-map-marker ${
        isActive ? "nt-map-marker-active" : ""
      }">
        <i class="fas fa-map-marker-alt"></i>
      </div>
    `,
    iconSize: [42, 42],
    iconAnchor: [21, 38],
    popupAnchor: [0, -38],
  });
};

const MapController = ({ selectedCity, mapMode }) => {
  const map = useMap();

  React.useEffect(() => {
    if (selectedCity) {
      map.flyTo(selectedCity.position, 10, {
        duration: 1.4,
      });
    } else if (mapMode === "india") {
      map.flyTo([22.5, 78.5], 5, {
        duration: 1.4,
      });
    } else {
      map.fitBounds(
        destinations.map((city) => city.position),
        {
          padding: [40, 40],
          maxZoom: 7,
          animate: true,
        }
      );
    }
  }, [selectedCity, mapMode, map]);

  return null;
};

const OurNetwork = () => {
  const [selectedCity, setSelectedCity] = useState(null);
  const [mapMode, setMapMode] = useState("regional");

  const handleCityClick = (city) => {
    setMapMode("regional");
    setSelectedCity(city);
  };

  const handleMapMode = (mode) => {
    setSelectedCity(null);
    setMapMode(mode);
  };

  return (
  <>
  
    <section className="page-header">
        <div
          className="page-header__bg"
          style={{
            backgroundImage:
              "url(/images/page-header-bg.jpg)",
          }}
        ></div>

        <div className="container">
          <div className="page-header__inner">
           <h3> Our Network</h3>
          </div>
        </div>
      </section>

    <section className="nt-network-section">

      <div className="container">

        <div className="nt-network-heading">

          <span className="nt-network-tag">
            <i className="fas fa-map-marked-alt"></i>
            EXPLORE OUR TRAVEL NETWORK
          </span>

          <h2>
            Connecting Maharashtra
            <span> & Beyond</span>
          </h2>

          <div className="nt-network-heading-line"></div>

          <p>
            National Travels connects Pune, Mumbai,
            Nashik, Kolhapur, Goa, Chhatrapati
            Sambhajinagar and major destinations
            across India with convenient local,
            airport and outstation cab services.
          </p>

        </div>

        <div className="nt-network-map-card">

          <div className="nt-network-map-header">

            <div className="nt-network-map-brand">

              <div className="nt-network-map-icon">
                <i className="fas fa-globe-asia"></i>
              </div>

              <div>
                <h3>National Travels Network</h3>

                <p>
                  Maharashtra · Goa · Pan India
                </p>
              </div>

            </div>

            <div className="nt-network-map-filters">

              <button
                type="button"
                className={
                  mapMode === "regional"
                    ? "active"
                    : ""
                }
                aria-pressed={mapMode === "regional"}
                onClick={() =>
                  handleMapMode("regional")
                }
              >
                <i className="fas fa-map"></i>
                Maharashtra & Goa
              </button>

              <button
                type="button"
                className={
                  mapMode === "india"
                    ? "active"
                    : ""
                }
                aria-pressed={mapMode === "india"}
                onClick={() =>
                  handleMapMode("india")
                }
              >
                <i className="fas fa-globe-asia"></i>
                Pan India
              </button>

            </div>

          </div>

          <div className="nt-network-map-wrapper">

            <MapContainer
              center={[18.9, 75.3]}
              zoom={7}
              minZoom={4}
              maxZoom={18}
              scrollWheelZoom={false}
              className="nt-network-map"
            >

              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <MapController
                selectedCity={selectedCity}
                mapMode={mapMode}
              />

              {regionalRoutes.map((route, index) => (
                <React.Fragment key={index}>

                  <Polyline
                    positions={route}
                    pathOptions={{
                      color: "#ffffff",
                      weight: 7,
                      opacity: 0.8,
                    }}
                  />

                  <Polyline
                    positions={route}
                    pathOptions={{
                      color:
                        index === 0
                          ? "#10264d"
                          : "#f26522",
                      weight: 3,
                      opacity: 0.9,
                      dashArray: "9 10",
                      className:
                        "nt-network-route-line",
                    }}
                  />

                </React.Fragment>
              ))}

              {destinations.map((city) => (
                <Marker
                  key={city.id}
                  position={city.position}
                  icon={createMarkerIcon(
                    selectedCity?.id === city.id
                  )}
                  eventHandlers={{
                    click: () =>
                      handleCityClick(city),
                  }}
                >

                  <Popup>

                    <div className="nt-network-popup">

                      <span>{city.category}</span>

                      <h4>{city.title}</h4>

                      <p>{city.description}</p>

                      <strong>National Travels</strong>

                    </div>

                  </Popup>

                </Marker>
              ))}

              {mapMode === "india" &&
                panIndiaDestinations.map((city) => (
                  <React.Fragment key={city.name}>

                    <Polyline
                      positions={[
                        mumbaiPosition,
                        city.position,
                      ]}
                      pathOptions={{
                        color: "#204a87",
                        weight: 2,
                        opacity: 0.75,
                        dashArray: "7 9",
                        className:
                          "nt-network-route-line",
                      }}
                    />

                    <CircleMarker
                      center={city.position}
                      radius={7}
                      pathOptions={{
                        color: "#10264d",
                        fillColor: "#ffc107",
                        fillOpacity: 1,
                        weight: 2,
                      }}
                    >

                      <Popup>
                        <div className="nt-network-popup">

                          <span>
                            PAN INDIA CONNECTIVITY
                          </span>

                          <h4>
                            Mumbai to {city.name}
                          </h4>

                          <p>
                            Outstation cab arrangements
                            with National Travels.
                          </p>

                        </div>
                      </Popup>

                    </CircleMarker>

                  </React.Fragment>
                ))}

            </MapContainer>

          </div>

          <div className="nt-network-map-footer">

            <div className="nt-network-legend">

              <span>
                <i className="nt-legend-dot blue"></i>
                Major Service Locations
              </span>

              <span>
                <i className="nt-legend-dot orange"></i>
                Outstation Connectivity
              </span>

              <span>
                <i className="nt-legend-dot yellow"></i>
                Pan India Destinations
              </span>

            </div>

            <button
              type="button"
              className="nt-network-reset"
              onClick={() =>
                handleMapMode(mapMode)
              }
            >
              <i className="fas fa-sync-alt"></i>
              Reset Map
            </button>

          </div>

        </div>

        <div className="nt-network-destination-heading">

          <div>

            <span>POPULAR TRAVEL LOCATIONS</span>

            <h3>Explore Our Major Cab Destinations</h3>

          </div>

          <p>
            Select a destination to explore its
            location on the map.
          </p>

        </div>

        <div className="nt-network-destination-grid">

          {destinations.map((city, index) => (

            <button
              type="button"
              key={city.id}
              onClick={() =>
                handleCityClick(city)
              }
              aria-pressed={
                selectedCity?.id === city.id
              }
              className={`nt-network-city-card
                nt-network-city-style-${index % 4}
                ${
                  selectedCity?.id === city.id
                    ? "nt-network-city-active"
                    : ""
                }
              `}
            >

              <div className="nt-network-city-icon">
                <i className={city.icon}></i>
              </div>

              <div className="nt-network-city-content">

                <small>{city.category}</small>

                <h4>{city.title}</h4>

              </div>

              <div className="nt-network-city-arrow">
                <i className="fas fa-arrow-right"></i>
              </div>

            </button>

          ))}

        </div>

        {selectedCity && (

          <div
            className="nt-network-selected-city"
            aria-live="polite"
          >

            <div className="nt-network-selected-icon">
              <i className={selectedCity.icon}></i>
            </div>

            <div>

              <span>
                EXPLORE {selectedCity.name.toUpperCase()}
              </span>

              <h3>{selectedCity.title}</h3>

              <p>{selectedCity.description}</p>

            </div>

          </div>

        )}

        <div className="nt-network-pan-india">

          <div className="nt-network-pan-icon">
            <i className="fas fa-globe-asia"></i>
          </div>

          <div className="nt-network-pan-content">

            <span>TRAVEL WITHOUT BOUNDARIES</span>

            <h3>
              Mumbai to Pan India Cab Services
            </h3>

            <p>
              Travel from Mumbai to major destinations
              across India, including Gujarat,
              Rajasthan, Madhya Pradesh, Karnataka,
              Telangana, Tamil Nadu, Delhi and beyond.
              National Travels offers one-way cab
              bookings, round-trip journeys, family
              tours, corporate travel and long-distance
              outstation transportation.
            </p>

            <div className="nt-network-pan-tags">

              <span>One-Way Cabs</span>
              <span>Round Trips</span>
              <span>Corporate Travel</span>
              <span>Outstation Tours</span>

            </div>

          </div>

          <button
            type="button"
            className="nt-network-pan-button"
            onClick={() => {
              handleMapMode("india");

              document
                .querySelector(".nt-network-map-card")
                ?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
            }}
          >
            <i className="fas fa-map-marked-alt"></i>
            Explore Pan India
            <i className="fas fa-arrow-right"></i>
          </button>

        </div>

      </div>

    </section>
  </>
  );
};

export default OurNetwork;