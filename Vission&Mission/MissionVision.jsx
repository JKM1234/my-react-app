import React from 'react';
import './MissionVision.css';
import OurValues from './OurValues';

const MissionVision = () => {
  const handleFindOutMore = () => {
    alert('Find out more functionality would be implemented here!');
  };

  const handleGetInTouch = () => {
    alert('Contact form would open here!');
  };

  const handleNavClick = (section) => {
    console.log(`Navigate to ${section}`);
  };

  return (
   <div>
     <div className="mission-vision-container">

      {/* Main Content */}
      <main className="main-content">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <h1 className="page-title">Mission, Vision & Values</h1>
            <p className="hero-description">
              We connect with our clients, our communities, and our company. It makes us<br className="desktop-break" />
              different. It makes us better.
            </p>
          </div>
        </section>

        {/* Mission Vision Cards Section */}
        <section className="cards-section">
          <div className="background-images">
            <div className="bg-image bg-image-left"></div>
            <div className="bg-image bg-image-right"></div>
          </div>
          
          <div className="cards-container">
            {/* Our Culture Card */}
            <div className="card culture-card">
              <h2 className="card-title">Our Culture</h2>
              <div className="card-content">
                <div className="point">
                  <div className="checkmark">✓</div>
                  <p>We communicate clearly, because in a world crowded with over-the-top marketing, simple wins.</p>
                </div>
                <div className="point">
                  <div className="checkmark">✓</div>
                  <p>We are not rock stars, ninjas or any other disingenuous buzz term. We are creative professionals.</p>
                </div>
                <div className="point">
                  <div className="checkmark">✓</div>
                  <p>Before you can market a business, you need to know its story.</p>
                </div>
              </div>
              <button className="card-button culture-button" onClick={handleFindOutMore}>
                Find out more
              </button>
            </div>

            {/* Our Commitment Card */}
            <div className="card commitment-card">
              <h2 className="card-title">Our Commitment</h2>
              <div className="card-content">
                <div className="point">
                  <div className="checkmark">✓</div>
                  <p>We're the trusted partner that takes a proactive approach to your technology.</p>
                </div>
                <div className="point">
                  <div className="checkmark">✓</div>
                  <p>We're the fellow small business owner that understand your day-to-day needs.</p>
                </div>
                <div className="point">
                  <div className="checkmark">✓</div>
                  <p>We're the built-in IT support staff that's always there when you need us.</p>
                </div>
              </div>
              <button className="card-button commitment-button" onClick={handleGetInTouch}>
                Get in touch
              </button>
            </div>
          </div>
        </section>

        {/* Bottom Navigation */}
        <section className="bottom-nav-section">
          <nav className="bottom-nav">
            <a href="#" onClick={() => handleNavClick('company')} className="nav-item">Company</a>
            <a href="#" onClick={() => handleNavClick('about')} className="nav-item">About</a>
            <a href="#" onClick={() => handleNavClick('leadership')} className="nav-item">Leadership</a>
            <a href="#" onClick={() => handleNavClick('careers')} className="nav-item">Careers</a>
            <a href="#" onClick={() => handleNavClick('mission')} className="nav-item active">Mission</a>
            <a href="#" onClick={() => handleNavClick('faq')} className="nav-item">FAQ</a>
            <a href="#" onClick={() => handleNavClick('locations')} className="nav-item">Locations</a>
            <a href="#" onClick={() => handleNavClick('why-choose')} className="nav-item">Why Choose Us</a>
          </nav>
        </section>
      </main>

      {/* Chat Widget */}
      <div className="chat-widget" onClick={handleGetInTouch}>
        <span>💬</span>
      </div>
    </div>
    <OurValues/>
   </div>
  );
};

export default MissionVision;