import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import "./Gallery.css";

const galleryImages = [
  {
    id: 1,
    image: "/images/fleet/1.jpeg",
    title: "",
  },
   {
    id: 1,
    image: "/images/fleet/2.jpeg",
    title: "",
  },
   {
    id: 1,
    image: "/images/fleet/3.jpeg",
    title: "",
  },
   {
    id: 1,
    image: "/images/fleet/4.jpeg",
    title: "",
  },
   {
    id: 1,
    image: "/images/fleet/5.jpeg",
    title: "",
  },
  {
    id: 2,
    image: "/images/fleet/Maruti-Ertiga.jpg",
    title: "Maruti Suzuki Ertiga",
  },
  {
    id: 3,
    image: "/images/fleet/Toyota-Rumion.jpg",
    title: "Toyota Rumion",
  },
  {
    id: 4,
    image: "/images/fleet/kia.jpg",
    title: "Kia Carens",
  },
  {
    id: 5,
    image: "/images/fleet/innova.jpg",
    title: "Toyota Innova",
  },
  {
    id: 6,
    image: "/images/fleet/Innova-Crysta.jpg",
    title: "Toyota Innova Crysta",
  },
  {
    id: 7,
    image: "/images/fleet/Innova-Hycross.jpg",
    title: "Toyota Innova Hycross",
  },
  // {
  //   id: 8,
  //   image: "/images/fleet/Tempo-Traveller.jpg",
  //   title: "Tempo Traveller",
  // },
  // {
  //   id: 9,
  //   image: "/images/fleet/Mini-Bus.jpg",
  //   title: "Mini Bus",
  // },
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const touchStart = useRef(null);
  const closeButtonRef = useRef(null);
  const lastFocusedElement = useRef(null);
  const thumbnailRefs = useRef([]);

  const totalImages = galleryImages.length;
  const isOpen = activeIndex !== null;

  const openGallery = (index) => {
    lastFocusedElement.current = document.activeElement;
    setActiveIndex(index);
  };

  const closeGallery = () => {
    setActiveIndex(null);
  };

  const nextImage = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % totalImages
    );
  };

  const previousImage = () => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + totalImages) % totalImages
    );
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      }

      if (e.key === "ArrowRight") {
        e.preventDefault();

        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % totalImages
        );
      }

      if (e.key === "ArrowLeft") {
        e.preventDefault();

        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + totalImages) % totalImages
        );
      }

      if (e.key === "Tab") {
        const modal = document.querySelector(
          ".nt-gallery-lightbox"
        );

        const focusable = modal?.querySelectorAll(
          "button:not([disabled])"
        );

        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (
          !e.shiftKey &&
          document.activeElement === last
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      lastFocusedElement.current?.focus();
    };
  }, [isOpen, totalImages]);

  useEffect(() => {
    if (activeIndex !== null) {
      thumbnailRefs.current[activeIndex]?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeIndex]);

  const handleTouchStart = (e) => {
    touchStart.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStart.current === null) return;

    const touchEnd = e.changedTouches[0].clientX;
    const distance = touchStart.current - touchEnd;

    if (distance > 50) {
      nextImage();
    } else if (distance < -50) {
      previousImage();
    }

    touchStart.current = null;
  };

  return (
    <main className="nt-gallery-page">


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
           <h3> Gallery</h3>
          </div>
        </div>
      </section>


    

      <section className="nt-gallery-section">
        <div className="container">

          <div className="nt-gallery-heading">
            <span className="nt-gallery-subtitle">
              <i className="fas fa-camera" />
              NATIONAL TRAVELS GALLERY
            </span>

            <h2>
              Explore Our <span>Travel Gallery</span>
            </h2>

            <div className="nt-gallery-heading-line" />

            <p>
              Discover our fleet, comfortable vehicles and
              memorable travel journeys. Explore National
              Travels through our collection of photographs
              showcasing local cab services, airport transfers,
              Mumbai-Pune journeys and outstation travel across
              India.
            </p>
          </div>

          <div className="nt-gallery-toolbar">
            <div className="nt-gallery-toolbar-title">
              <i className="fas fa-images" />

              <span>Our Photo Collection</span>
            </div>

            <span className="nt-gallery-total">
              {totalImages} Photos
            </span>
          </div>

          <div className="row g-4">
            {galleryImages.map((item, index) => (
              <div
                className="col-12 col-sm-6 col-md-4"
                key={item.id}
              >
                <button
                  type="button"
                  className="nt-gallery-card"
                  onClick={() => openGallery(index)}
                  aria-label={`View ${item.title}`}
                >
                  <div className="nt-gallery-image">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                    />

                    <div className="nt-gallery-overlay">
                      <span className="nt-gallery-zoom">
                        <i className="fas fa-expand" />
                      </span>
                    </div>

                    <span className="nt-gallery-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="nt-gallery-card-bottom">
                    <div>
                      <span>NATIONAL TRAVELS</span>
                      <h3>{item.title}</h3>
                    </div>

                    <span className="nt-gallery-card-arrow">
                      <i className="fas fa-arrow-up-right-from-square" />
                    </span>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {isOpen &&
        createPortal(
          <div
            className="nt-gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="National Travels image gallery"
            onClick={closeGallery}
          >
            <div
              className="nt-gallery-lightbox-inner"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="nt-gallery-lightbox-header">
                <div className="nt-gallery-lightbox-brand">
                  <div className="nt-gallery-lightbox-icon">
                    <i className="fas fa-images" />
                  </div>

                  <div>
                    <h3>National Travels</h3>
                    <span>Photo Gallery</span>
                  </div>
                </div>

                <div className="nt-gallery-lightbox-controls">
                  <span
                    className="nt-gallery-counter"
                    aria-live="polite"
                  >
                    {activeIndex + 1} / {totalImages}
                  </span>

                  <button
                    type="button"
                    ref={closeButtonRef}
                    className="nt-gallery-close"
                    onClick={closeGallery}
                    aria-label="Close gallery"
                  >
                    <i className="fas fa-times" />
                  </button>
                </div>
              </div>

              <div
                className="nt-gallery-slider"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                <button
                  type="button"
                  className="nt-gallery-navigation nt-gallery-prev"
                  onClick={previousImage}
                  aria-label="Previous image"
                >
                  <i className="fas fa-chevron-left" />
                </button>

                <div className="nt-gallery-large-image">
                  <img
                    key={activeIndex}
                    src={galleryImages[activeIndex].image}
                    alt={galleryImages[activeIndex].title}
                    draggable="false"
                  />
                </div>

                <button
                  type="button"
                  className="nt-gallery-navigation nt-gallery-next"
                  onClick={nextImage}
                  aria-label="Next image"
                >
                  <i className="fas fa-chevron-right" />
                </button>
              </div>

              <div
                className="nt-gallery-image-caption"
                aria-live="polite"
              >
                <h3>{galleryImages[activeIndex].title}</h3>

                <p>National Travels Photo Gallery</p>
              </div>

              <div className="nt-gallery-progress">
                <div
                  style={{
                    width: `${
                      ((activeIndex + 1) / totalImages) * 100
                    }%`,
                  }}
                />
              </div>

              <div className="nt-gallery-thumbnails">
                {galleryImages.map((item, index) => (
                  <button
                    type="button"
                    key={item.id}
                    ref={(element) => {
                      thumbnailRefs.current[index] = element;
                    }}
                    className={`nt-gallery-thumbnail ${
                      activeIndex === index ? "active" : ""
                    }`}
                    onClick={() => setActiveIndex(index)}
                    aria-label={`View image ${index + 1}: ${item.title}`}
                    aria-pressed={activeIndex === index}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                    />
                  </button>
                ))}
              </div>

              <div className="nt-gallery-slider-note">
                <i className="fas fa-arrows-alt-h" />

                <span>
                  Swipe or use arrow keys to explore images
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </main>
  );
}