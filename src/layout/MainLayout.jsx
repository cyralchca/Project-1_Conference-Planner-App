import { useState } from "react";
import '../styles/MainLayout.css'
import ConferenceEvent from "../pages/ConferenceEvent";
import AboutUs from "../component/sections/AboutUs";

function MainLayout() {
  const [showVenue, setShowVenue] = useState(false);

  const handleGetStarted = () => {
    setShowVenue(true);
  };

  return (
    <>
      <header className="hero-section">
        <div className="main-section">
          <div className="hero-content">
            <h1 className="hero-title">Conference Expense Planner</h1>
            <p className="hero-subtitle">Plan your next major event with us!</p>
            <div className="cta-container">
              <button onClick={handleGetStarted} className="cta-button">
                Get Started
              </button>
            </div>
          </div>
          <div className="about-section">
            <AboutUs />
          </div>
        </div>
      </header>

      <div className={`event-list ${showVenue ? "visible" : ""}`}>
        <ConferenceEvent />
      </div>
    </>
  );
}

export default MainLayout;
