import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/public/Services.css";

function Services() {
  const [visibleSections, setVisibleSections] = useState({
    services: false,
    process: false,
    cta: false,
  });
  const servicesRef = useRef(null);
  const processRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const sections = [
      { element: servicesRef.current, name: "services" },
      { element: processRef.current, name: "process" },
      { element: ctaRef.current, name: "cta" },
    ].filter((section) => section.element);

    if (!sections.length || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const section = sections.find(
            (item) => item.element === entry.target
          );

          if (section) {
            setVisibleSections((current) => ({
              ...current,
              [section.name]: entry.isIntersecting,
            }));
          }
        });
      },
      { threshold: 0.15 }
    );

    sections.forEach(({ element }) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="services-page">
      <section className="services-header">
        <div className="services-header-content">
          <p className="services-eyebrow">Built around your goals</p>
          <h1>
            Our <span>Services</span>
          </h1>
          <p className="services-header-copy">
            More than equipment, we help you make confident choices,
            find the right fit and keep moving forward.
          </p>
        </div>
        <div className="services-header-orbit" aria-hidden="true" />
      </section>

      <section
        ref={servicesRef}
        className={`services-section${visibleSections.services ? " is-visible" : ""}`}
      >
        <div className="services-heading">
          <p className="services-eyebrow">How we help</p>
          <h2>Support for every step of your journey</h2>
          <p>
            From your first question to finding the right equipment,
            FitSphere is here to make the process simple.
          </p>
        </div>

        <div className="services-container">
          <div className="service-card">
            <div className="service-icon" aria-hidden="true">01</div>
            <h3>Fitness Equipment Guidance</h3>
            <p>
              Get personalized recommendations based on your training
              level, available space and fitness goals.
            </p>
            <span className="service-link">Expert direction</span>
          </div>

          <div className="service-card">
            <div className="service-icon" aria-hidden="true">02</div>
            <h3>Product Selection Assistance</h3>
            <p>
              Compare features, sizes and specifications with clear,
              practical support from our team.
            </p>
            <span className="service-link">The right choice</span>
          </div>

          <div className="service-card">
            <div className="service-icon" aria-hidden="true">03</div>
            <h3>Customer Support</h3>
            <p>
              Receive helpful answers about product details, availability,
              orders and general enquiries.
            </p>
            <span className="service-link">Friendly support</span>
          </div>

          <div className="service-card">
            <div className="service-icon" aria-hidden="true">04</div>
            <h3>Sports &amp; Gym Recommendations</h3>
            <p>
              Find suitable gear for strength training, cardio,
              team sports and individual recreational activities.
            </p>
            <span className="service-link">Goal-focused picks</span>
          </div>

          <div className="service-card">
            <div className="service-icon" aria-hidden="true">05</div>
            <h3>Bulk Enquiry Assistance</h3>
            <p>
              Plan equipment requirements for gyms, clubs, schools,
              corporate teams and community programs.
            </p>
            <span className="service-link">Flexible solutions</span>
          </div>

          <div className="service-card">
            <div className="service-icon" aria-hidden="true">06</div>
            <h3>Product Information</h3>
            <p>
              Understand key specifications, usage benefits and care
              considerations before adding gear to your routine.
            </p>
            <span className="service-link">Clear details</span>
          </div>
        </div>
      </section>

      <section
        ref={processRef}
        className={`services-process${visibleSections.process ? " is-visible" : ""}`}
      >
        <div className="services-process-heading">
          <p className="services-eyebrow">Simple by design</p>
          <h2>From question to action</h2>
        </div>
        <div className="services-steps">
          <div className="services-step">
            <span>01</span>
            <h3>Share your goals</h3>
            <p>Tell us what you want to train, play or improve.</p>
          </div>
          <div className="services-step">
            <span>02</span>
            <h3>Explore your options</h3>
            <p>Review products and features selected for your needs.</p>
          </div>
          <div className="services-step">
            <span>03</span>
            <h3>Choose with confidence</h3>
            <p>Make an informed decision and start building progress.</p>
          </div>
        </div>
      </section>

      <section
        ref={ctaRef}
        className={`services-cta${visibleSections.cta ? " is-visible" : ""}`}
      >
        <div>
          <p className="services-eyebrow">Ready to get moving?</p>
          <h2>Find equipment that fits your ambition.</h2>
        </div>
        <Link to="/products" className="services-cta-button">
          Explore Products
        </Link>
      </section>
    </div>
  );
}
export default Services;
