import heroImage from "../Images/hero_industrial_machine.png";
import { Link } from "react-router-dom";

const LandingBanner = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <h3 className="hero-subtitle">NEXT-GEN INDUSTRIAL MAINTENANCE</h3>
        <h1 className="hero-title">
          Powering <span className="highlight-text">Industry</span><br />
          With Premium Solutions.
        </h1>
        <p className="hero-description">
          Auronix provides elite hygiene, maintenance, and facility scaling solutions for commercial business partners across the country.
        </p>
        <div className="hero-buttons">
          <Link to="/products" className="btn-primary">View Equipment Catalog</Link>
          <Link to="/contact" className="btn-outline">Contact Corporate Sales</Link>
        </div>
      </div>

      <div className="hero-image-wrapper">
        <div className="hero-backdrop-glow"></div>
        <img src={heroImage} alt="Auronix AXION FS-900 Scrubber" className="hero-industrial-img" />
      </div>
    </section>
  );
};

export default LandingBanner;
