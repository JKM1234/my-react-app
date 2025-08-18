import React from "react";
import "./OurValues.css";

const OurValues = () => {
  const valuesData = [
    {
      icon: "🏁",
      title: "Commitment",
      description:
        "Be accountable, work together as a team and communicate clearly.",
    },
    {
      icon: "💡",
      title: "Innovation",
      description:
        "Think outside the box, challenge constructively and act before others do.",
    },
    {
      icon: "👥",
      title: "Community",
      description:
        "Creating a positive place to work and supporting ethical initiatives.",
    },
    {
      icon: "⭐",
      title: "Excellence",
      description:
        "Always deliver exceptional quality, accomplish and improve.",
    },
  ];

  return (
    <div className="our-values-container">
      <section className="values-section">
        <div className="values-content">
          {/* Mission Section */}
          <div className="values-header mission">
            <h2 className="values-title">Our Mission</h2>
            <div className="values-description">
              <p className="description-text">
                To be the global leader in IT Services. Building on our
                technologies, competencies and customer interests, and creating
                value for our stakeholders and customers. We’ll achieve this by
                focusing on the intersection of our client’s emerging needs and
                the acceleration of business and technological change.
              </p>
            </div>
          </div>

          {/* Vision Section */}
          <div className="values-header vision">
            <h2 className="values-title">Our Vission</h2>
            <div className="values-description">
              <p className="description-text">
                Techwarezen will be the first choice solution partner in the
                technology sector providing IT and Communication services to
                businesses throughout the region.
              </p>
              <p className="description-text">
                We will become an integral part of our client’s success,
                collaborating with them to achieve their strategic objectives
                whilst creating long lasting business value through the delivery
                and management of their technology.
              </p>
              <p className="description-text">
                Our team of talented, experienced and motivated industry
                specialists will be recognised as the best in their field. Our
                continued success will be driven by our people who will share in
                it.
              </p>
            </div>
          </div>

          {/* Values Section */}
          <div className="values-header values">
            <h2 className="values-title">Our Values</h2>
            <div className="values-description">
              <p className="description-text">
                Our values are the guiding principles upon which Techwarezen was
                founded and how we strive to conduct our business on a daily
                basis.
              </p>
              <p className="description-text">
                Values establish our view of the world as we shape the future.
                They determine how we treat each other. Our values are to:
              </p>
            </div>
          </div>

          {/* Values Grid */}
          <div className="values-grid">
            {valuesData.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <div className="value-content">
                  <h3 className="value-title">{value.title}</h3>
                  <p className="value-description">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurValues;
