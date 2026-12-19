import React from "react";
import "./LatestBlogs.css";

const LatestBlogs = () => {
  const blogs = [
    {
      id: 1,
      image: "/images/keyword/16.jpg",
      category: "Outstation Cab Service",
      title: "Goa to Pune Private Cab",
      pickup: "Goa",
      destination: "Pune",
      link: "/goa-to-pune-private-cab",
      delay: "100",
      description:
        "Travel comfortably from Goa to Pune with National Travels. Enjoy flexible pickup locations, professional chauffeurs, premium vehicles, and convenient one-way or round-trip cab packages for your return journey.",
    },
    {
      id: 2,
      image: "/images/keyword/74.jpg",
      category: "Holiday Travel",
      title: "Pune to Goa Taxi Fare One Way",
      pickup: "Pune",
      destination: "Goa",
      link: "/pune-to-goa-cab",
      delay: "300",
      description:
        "Plan a memorable Goa vacation with National Travels. Choose comfortable Innova Crysta, Innova Hycross, or Ertiga cabs for scenic road trips, beach holidays, family vacations, and customized Goa travel packages.",
    },
    {
      id: 3,
      image: "/images/keyword/83.jpg",
      category: "Coastal Tour Package",
      title: "Pune to Konkan Cab Service",
      pickup: "Pune",
      destination: "Konkan",
      link: "/pune-to-konkan-cab-service",
      delay: "500",
      description:
        "Discover the natural beauty of Konkan with National Travels. Explore Ganpatipule, Ratnagiri, Tarkarli, Malvan, and beautiful coastal destinations with comfortable vehicles and personalized sightseeing packages.",
    },
  ];

  return (
    <section className="nt-blog-section section">
      <div className="container">

        <div className="nt-blog-heading">

          <span className="nt-blog-subtitle">
            <i className="fa-solid fa-route"></i>
            NATIONAL TRAVELS BLOGS
          </span>

          <h2>
            Explore Our Popular
            <span> Travel Destinations</span>
          </h2>

          <div className="nt-blog-heading-line"></div>

          <p>
            Discover exciting road journeys, popular outstation
            destinations, scenic coastal routes, and personalized
            cab rental services with National Travels. Find the
            perfect travel package for your next adventure.
          </p>

        </div>

        <div className="row g-4">

          {blogs.map((blog, index) => (

            <div
              className="col-12 col-md-4"
              key={blog.id}
            >

              <article
                className={`nt-blog-card nt-blog-theme-${index + 1}`}
                data-aos="fade-up"
                data-aos-delay={blog.delay}
              >

                <div className="nt-blog-image">

                  <a href={blog.link}>

                    <img
                      src={blog.image}
                      alt={`${blog.title} - National Travels`}
                      loading="lazy"
                    />

                  </a>

                  <span className="nt-blog-category">
                    {blog.category}
                  </span>

                  <span className="nt-blog-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                </div>

                <div className="nt-blog-content">

                  <div className="nt-blog-route">

                    <span>
                      <i className="fa-solid fa-location-dot"></i>
                      {blog.pickup}
                    </span>

                    <i className="fa-solid fa-arrow-right-long nt-blog-route-arrow"></i>

                    <span>
                      <i className="fa-solid fa-location-dot"></i>
                      {blog.destination}
                    </span>

                  </div>

                  <h3>
                    <a href={blog.link}>
                      {blog.title}
                    </a>
                  </h3>

                  <div className="nt-blog-title-line"></div>

                  <p>
                    {blog.description}
                  </p>

                  <div className="nt-blog-bottom">

                    <a
                      href={blog.link}
                      className="nt-blog-button"
                    >
                      Read More

                      <i className="fa-solid fa-arrow-right-long"></i>
                    </a>

                  </div>

                </div>

                <div className="nt-blog-color-strip">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

              </article>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default LatestBlogs;