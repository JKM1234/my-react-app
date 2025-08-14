import React, { useState } from "react";
import "./TestimonialSection.css";

const VISIBLE_CARDS = 3; // Number of cards visible at a time

const TestimonialSection = ({ testimonials }) => {
  const [startIndex, setStartIndex] = useState(0);

  // How many positions we can move (example: 4 cards → 2 positions)
  const totalIndicators = testimonials.length - VISIBLE_CARDS + 1;

  const handleIndicatorClick = (idx) => {
    setStartIndex(idx);
  };

  const CARD_WIDTH = 372; // card width (340px) + gap (32px)
  const translateX = -(startIndex * CARD_WIDTH);

  return (
    <section className="testimonial-section">
      <p className="testimonial-label">TESTIMONIALS</p>
      <h2 className="testimonial-title">What our customers say</h2>

      {/* Slider Container */}
      <div className="testimonial-slider-wrapper">
        <div
          className="testimonial-slider"
          style={{
            transform: `translateX(${translateX}px)`,
          }}
        >
          {testimonials.map((t, idx) => {
            let borderColor = "#007bff";
            if (idx % 3 === 1) borderColor = "#7c3aed";
            if (idx % 3 === 2) borderColor = "#ff3c2b";

            return (
              <div className="testimonial-card" key={idx}>
                <div
                  className="testimonial-card-top-border"
                  style={{ background: borderColor }}
                ></div>
                
                <img className="testimonial-img" src={t.image} alt={t.name} />
                <blockquote className="testimonial-quote">“{t.quote}”</blockquote>
                <div className="testimonial-info">
                  <span className="testimonial-name">{t.name}</span>
                  {t.role && <span className="testimonial-role">{t.role}</span>}
                  {t.link && (
                    <a
                      href={t.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="testimonial-link"
                    >
                      {t.linkLabel || t.link}
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Indicators */}
      <div className="testimonial-indicators">
        {Array.from({ length: totalIndicators }).map((_, idx) => (
          <span
            key={idx}
            className={`testimonial-indicator${idx === startIndex ? " active" : ""}`}
            onClick={() => handleIndicatorClick(idx)}
          />
        ))}
      </div>
    </section>
  );
};

export default TestimonialSection;
