"use client";

import { useEffect, useState } from "react";

const WHATSAPP_NUMBER = "919839621748"; // 91 (country code) + 9839621748

const lehengas = [
  {
    name: "Royal Red Bridal",
    image: "/assets/bridal-1.jpg",
    color: "Red",
  },
  {
    name: "Elegant Pink Bridal",
    image: "/assets/bridal-2.jpg",
    color: "Pink",
  },
  {
    name: "Golden Bridal Look",
    image: "/assets/bridal-3.jpg",
    color: "Golden",
  },
];

const services = [
  {
    icon: "♕",
    number: "01",
    title: "Bridal Makeup",
    description:
      "Traditional, HD and customized bridal makeup for your special day.",
  },
  {
    icon: "✿",
    number: "02",
    title: "Party Makeup",
    description:
      "Beautiful party, engagement and reception makeup looks.",
  },
  {
    icon: "✧",
    number: "03",
    title: "Hair Styling",
    description:
      "Elegant hairstyles, curls, buns and bridal hair styling.",
  },
  {
    icon: "♡",
    number: "04",
    title: "Facial & Skin Care",
    description:
      "Personalized facial, cleanup and skincare treatments.",
  },
  {
    icon: "❀",
    number: "05",
    title: "Mehendi",
    description:
      "Beautiful mehendi designs for weddings and celebrations.",
  },
  {
    icon: "✦",
    number: "06",
    title: "Pre-Bridal Packages",
    description:
      "Complete beauty preparation before your wedding day.",
  },
];

const gallery = [
  {
    image: "/assets/bridal-1.jpg",
    title: "Royal Bridal",
    className: "tall",
  },
  {
    image: "/assets/bridal-2.jpg",
    title: "Elegant Bride",
  },
  {
    image: "/assets/bridal-3.jpg",
    title: "Golden Glam",
  },
  {
    image: "/assets/salon.jpg",
    title: "Our Studio",
  },
];

const colors = [
  { name: "Red", value: "#a20e27" },
  { name: "Pink", value: "#e9a0b9" },
  { name: "Maroon", value: "#641126" },
  { name: "Golden", value: "#c69b46" },
  { name: "Pastel", value: "#d9c7b8" },
];

const navItems = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Bridal Studio", "#bridal"],
  ["Gallery", "#gallery"],
  ["Contact", "#contact"],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedLehenga, setSelectedLehenga] = useState(lehengas[0]);
  const [selectedColor, setSelectedColor] = useState("Red");
  const [makeupPreference, setMakeupPreference] = useState(
    "Traditional Bridal Makeup"
  );

  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: "",
  });

  const [toast, setToast] = useState("");
  const [showToast, setShowToast] = useState(false);

  /* Scroll reveal animation */
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  /* Mobile menu: body scroll lock, Esc se band, desktop size pe auto close */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    const onResize = () => {
      if (window.innerWidth > 992) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const notify = (message) => {
    setToast(message);
    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  const openWhatsApp = (message) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleBooking = (e) => {
    e.preventDefault();

    const message = `
Hello Galaxy Beauty Parlour!

I want to request an appointment.

Name: ${form.name}
Mobile: ${form.phone}
Service: ${form.service}
Date: ${form.date}
Time: ${form.time}
Additional Message: ${form.message || "Not provided"}

Please contact me for confirmation.
`;

    openWhatsApp(message);
  };

  const handleBridalBooking = () => {
    const message = `
Hello Galaxy Beauty Parlour!

I am interested in booking a bridal look.

Selected Lehenga: ${selectedLehenga.name}
Preferred Colour: ${selectedColor}
Makeup Preference: ${makeupPreference}

Please share details and pricing.
`;

    openWhatsApp(message);
  };

  /* Aaj ki date aur saal - browser me hi calculate hota hai (build error fix) */
  const [today, setToday] = useState("");
  const [year, setYear] = useState("");

  useEffect(() => {
    const now = new Date();
    setToday(
      `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
        2,
        "0"
      )}-${String(now.getDate()).padStart(2, "0")}`
    );
    setYear(String(now.getFullYear()));
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="brand" onClick={() => setMenuOpen(false)}>
          <div className="brand-icon">
            <svg viewBox="0 0 60 60" fill="none">
              <path
                d="M30 3L36 22L55 30L36 38L30 57L24 38L5 30L24 22L30 3Z"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle cx="30" cy="30" r="8" fill="currentColor" />
              <path
                d="M30 12V18M30 42V48M12 30H18M42 30H48"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </div>

          <div className="brand-text">
            <strong>GALAXY</strong>
            <span>BEAUTY PARLOUR</span>
          </div>
        </a>

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav id="main-nav" className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navItems.map(([label, link]) => (
            <a key={label} href={link} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}

          <a
            href="#booking"
            className="nav-book"
            onClick={() => setMenuOpen(false)}
          >
            Book Appointment
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-content reveal">
            <span className="eyebrow">✦ YOUR BEAUTY, OUR PASSION ✦</span>

            <h1>
              Every Bride Deserves
              <span>A Galaxy Of Beauty.</span>
            </h1>

            <p>
              Discover your perfect bridal look with our expert makeup,
              beautiful lehenga collections and personalized beauty
              services.
            </p>

            <div className="hero-actions">
              <a href="#booking" className="btn btn-primary">
                Book Your Appointment
              </a>

              <a href="#bridal" className="btn btn-outline">
                Explore Bridal Looks
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <strong>Bridal</strong>
                <span>Makeup Studio</span>
              </div>

              <div>
                <strong>Custom</strong>
                <span>Lehenga Styling</span>
              </div>

              <div>
                <strong>Special</strong>
                <span>Beauty Care</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-circle"></div>

            <div className="hero-image-card">
              <img
                src="/assets/bridal-hero.jpg"
                alt="Indian bride in beautiful red bridal attire"
              />
            </div>

            <div className="floating-card floating-top">
              <span>✦</span>
              <div>
                <strong>Bridal Beauty</strong>
                <small>Made for your special day</small>
              </div>
            </div>

            <div className="floating-card floating-bottom">
              <span>♥</span>
              <div>
                <strong>Your Dream Look</strong>
                <small>Designed just for you</small>
              </div>
            </div>
          </div>

          <div className="hero-watermark">GALAXY</div>
        </section>

        {/* TRUST STRIP */}
        <section className="trust-strip">
          <div>✦ BRIDAL MAKEUP</div>
          <div>✦ HAIR STYLING</div>
          <div>✦ LEHENGA STYLING</div>
          <div>✦ SKIN CARE</div>
          <div>✦ PARTY MAKEUP</div>
        </section>

        {/* ABOUT */}
        <section className="about section-padding" id="about">
          <div className="about-image reveal">
            <img src="/assets/salon.jpg" alt="Galaxy Beauty Parlour salon" />

            <div className="about-label">
              <span>✦</span>
              Beauty Begins Here
            </div>
          </div>

          <div className="about-content reveal">
            <span className="eyebrow">ABOUT GALAXY</span>

            <h2>
              Where Beauty Meets
              <span>Elegance.</span>
            </h2>

            <p>
              Welcome to Galaxy Beauty Parlour, your destination for
              beauty, elegance and confidence. From beautiful bridal
              transformations to everyday beauty care, we help you
              look and feel your best.
            </p>

            <p>
              Whether you dream of a traditional bridal look, a modern
              makeover or a beautiful lehenga combination, we help you
              create a look that reflects your personality.
            </p>

            <a href="#services" className="text-link">
              Discover Our Services →
            </a>
          </div>
        </section>

        {/* SERVICES */}
        <section className="services section-padding" id="services">
          <div className="section-heading reveal">
            <span className="eyebrow">WHAT WE OFFER</span>
            <h2>
              Our Beauty <span>Services</span>
            </h2>
            <p>Everything you need to feel beautiful and confident.</p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card reveal" key={service.number}>
                <div className="service-icon">{service.icon}</div>
                <span>{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#booking" className="text-link">
                  Book Service →
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* BRIDAL STUDIO */}
        <section className="bridal section-padding" id="bridal">
          <div className="section-heading reveal">
            <span className="eyebrow">YOUR DREAM WEDDING LOOK</span>

            <h2>
              Design Your <span>Bridal Look</span>
            </h2>

            <p>
              Choose your favourite lehenga style and create your
              dream bridal combination.
            </p>
          </div>

          <div className="bridal-layout">
            <div className="bridal-preview reveal">
              <div className="preview-tag">YOUR BRIDAL INSPIRATION</div>

              <img
                id="lehengaPreview"
                src={selectedLehenga.image}
                alt={selectedLehenga.name}
              />

              <div className="preview-footer">
                <div>
                  <small>SELECTED STYLE</small>
                  <h3>{selectedLehenga.name}</h3>
                </div>
                <span>✦ GALAXY</span>
              </div>
            </div>

            <div className="bridal-options reveal">
              <h3>Choose Your Lehenga</h3>
              <p>Explore different colours and bridal styles.</p>

              <div className="option-label">LEHENGA STYLE</div>

              <div className="lehenga-grid">
                {lehengas.map((lehenga) => (
                  <button
                    key={lehenga.name}
                    type="button"
                    className={`lehenga-option ${
                      selectedLehenga.name === lehenga.name ? "active" : ""
                    }`}
                    onClick={() => {
                      setSelectedLehenga(lehenga);
                      setSelectedColor(lehenga.color);
                    }}
                  >
                    <img src={lehenga.image} alt={lehenga.name} />
                    <span>{lehenga.name}</span>
                  </button>
                ))}
              </div>

              <div className="option-label">YOUR PREFERRED COLOUR</div>

              <div className="color-options">
                {colors.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    className={`color-dot ${
                      selectedColor === color.name ? "selected" : ""
                    }`}
                    style={{ "--swatch": color.value }}
                    onClick={() => setSelectedColor(color.name)}
                    aria-label={color.name}
                    title={color.name}
                  />
                ))}
              </div>

              <div className="option-label">MAKEUP PREFERENCE</div>

              <select
                className="custom-select"
                value={makeupPreference}
                onChange={(e) => setMakeupPreference(e.target.value)}
              >
                <option>Traditional Bridal Makeup</option>
                <option>HD Bridal Makeup</option>
                <option>Natural Bridal Makeup</option>
                <option>Glamorous Bridal Makeup</option>
              </select>

              <button
                className="btn btn-primary full-btn"
                type="button"
                onClick={handleBridalBooking}
              >
                Book This Bridal Look
              </button>

              <small className="note">
                * Final designs, availability and pricing can be
                discussed during consultation.
              </small>
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="gallery section-padding" id="gallery">
          <div className="section-heading reveal">
            <span className="eyebrow">OUR BEAUTY WORLD</span>

            <h2>
              Beauty <span>Gallery</span>
            </h2>

            <p>
              A glimpse of beautiful bridal inspirations and
              transformations.
            </p>
          </div>

          <div className="gallery-grid reveal">
            {gallery.map((item) => (
              <div
                className={`gallery-item ${item.className || ""}`}
                key={item.title}
              >
                <img src={item.image} alt={item.title} />
                <span>{item.title}</span>
              </div>
            ))}
          </div>
        </section>

        {/* BOOKING */}
        <section className="booking section-padding" id="booking">
          <div className="booking-content reveal">
            <span className="eyebrow">LET&apos;S MAKE YOU BEAUTIFUL</span>

            <h2>
              Book Your Beauty <span>Experience.</span>
            </h2>

            <p>
              Planning your wedding, engagement or a special
              occasion? Schedule your appointment with Galaxy
              Beauty Parlour.
            </p>

            <div className="booking-perks">
              <div>✦ Personalized beauty consultation</div>
              <div>✦ Bridal look recommendations</div>
              <div>✦ Appointment confirmation on WhatsApp</div>
            </div>
          </div>

          <form className="booking-form reveal" onSubmit={handleBooking}>
            <h3>Appointment Request</h3>
            <p>Fill in your details to get started.</p>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="customerName">Your Name *</label>

                <input
                  type="text"
                  id="customerName"
                  name="name"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleFormChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="customerPhone">Mobile Number *</label>

                <input
                  type="tel"
                  id="customerPhone"
                  name="phone"
                  placeholder="10 digit mobile number"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  inputMode="numeric"
                  value={form.phone}
                  onChange={handleFormChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="bookingService">Select Service *</label>

              <select
                id="bookingService"
                name="service"
                value={form.service}
                onChange={handleFormChange}
                required
              >
                <option value="">Choose a service</option>
                <option>Bridal Makeup</option>
                <option>Party Makeup</option>
                <option>Hair Styling</option>
                <option>Facial & Skin Care</option>
                <option>Mehendi</option>
                <option>Pre-Bridal Package</option>
                <option>Lehenga Consultation</option>
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="bookingDate">Preferred Date *</label>

                <input
                  type="date"
                  id="bookingDate"
                  name="date"
                  min={today}
                  value={form.date}
                  onChange={handleFormChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="bookingTime">Preferred Time *</label>

                <select
                  id="bookingTime"
                  name="time"
                  value={form.time}
                  onChange={handleFormChange}
                  required
                >
                  <option value="">Select time</option>
                  <option>10:00 AM</option>
                  <option>11:00 AM</option>
                  <option>12:00 PM</option>
                  <option>01:00 PM</option>
                  <option>02:00 PM</option>
                  <option>03:00 PM</option>
                  <option>04:00 PM</option>
                  <option>05:00 PM</option>
                  <option>06:00 PM</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="bookingMessage">Additional Message</label>

              <textarea
                id="bookingMessage"
                name="message"
                rows={3}
                placeholder="Tell us about your requirements..."
                value={form.message}
                onChange={handleFormChange}
              />
            </div>

            <button type="submit" className="btn btn-primary full-btn">
              Request Appointment
            </button>

            <small className="form-note">
              Your appointment will be confirmed after our team
              contacts you.
            </small>
          </form>
        </section>

        {/* CONTACT */}
        <section className="contact section-padding" id="contact">
          <div className="section-heading reveal">
            <span className="eyebrow">GET IN TOUCH</span>

            <h2>
              Visit Our <span>Beauty Studio</span>
            </h2>

            <p>We would love to be part of your beautiful moments.</p>
          </div>

          <div className="contact-grid">
            <div className="contact-card">
              <span>⌖</span>
              <h3>Our Location</h3>
              <p>Update your parlour&apos;s complete address here.</p>
            </div>

            <div className="contact-card">
              <span>☎</span>
              <h3>Call Us</h3>
              <p>Update your contact number here.</p>
            </div>

            <div className="contact-card">
              <span>◷</span>
              <h3>Opening Hours</h3>
              <p>
                Monday – Sunday
                <br />
                Update your opening hours.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer" id="footer">
        <div className="footer-main">
          {/* BRAND SECTION */}
          <div className="footer-column footer-about">
            <a href="#home" className="brand footer-brand">
              <div className="brand-icon">✦</div>

              <div className="brand-text">
                <strong>GALAXY</strong>
                <span>BEAUTY PARLOUR</span>
              </div>
            </a>

            <p>
              Where every woman discovers her own kind of beauty.
              Experience luxury beauty treatments, stunning bridal
              makeovers and personalized care with us.
            </p>

            <div className="footer-socials">
              <a href="#" aria-label="Instagram">IG</a>
              <a href="#" aria-label="Facebook">FB</a>
              <a href="#" aria-label="YouTube">YT</a>
              <a href="#" aria-label="WhatsApp">WA</a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="footer-column">
            <h3>Quick Links</h3>
            <div className="footer-links">
              <a href="#home">Home</a>
              <a href="#about">About Us</a>
              <a href="#services">Our Services</a>
              <a href="#bridal">Bridal Studio</a>
              <a href="#gallery">Our Gallery</a>
              <a href="#booking">Book Appointment</a>
            </div>
          </div>

          {/* SERVICES */}
          <div className="footer-column">
            <h3>Our Services</h3>
            <div className="footer-links">
              <a href="#services">Bridal Makeup</a>
              <a href="#services">Party Makeup</a>
              <a href="#services">Hair Styling</a>
              <a href="#services">Skin Care</a>
              <a href="#services">Facial & Cleanup</a>
              <a href="#services">Mehndi Services</a>
            </div>
          </div>

          {/* CONTACT */}
          <div className="footer-column footer-contact">
            <h3>Get In Touch</h3>

            <div className="footer-contact-item">
              <span>📍</span>
              <p>Your Parlour Address, City, India</p>
            </div>

            <div className="footer-contact-item">
              <span>📞</span>
              <a href="tel:+910000000000">+91 00000 00000</a>
            </div>

            <div className="footer-contact-item">
              <span>✉</span>
              <a href="mailto:info@galaxybeauty.com">info@galaxybeauty.com</a>
            </div>

            <div className="footer-contact-item">
              <span>🕒</span>
              <p>Mon – Sun: 10:00 AM – 8:00 PM</p>
            </div>
          </div>
        </div>

        {/* FOOTER BOTTOM */}
        <div className="footer-bottom">
          <p>
            © {year} Galaxy Beauty Parlour. All Rights Reserved.
          </p>

          <p className="footer-tagline">
            Made with <span>♥</span> by Ritesh Mali
          </p>

          <a href="#home" className="back-to-top">
            Back to Top ↑
          </a>
        </div>
      </footer>

      {/* SUCCESS TOAST */}
      <div className={`toast ${showToast ? "show" : ""}`}>
        <span>✓</span>
        <p>{toast}</p>
      </div>
    </>
  );
}
