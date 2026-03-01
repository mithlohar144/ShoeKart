import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaPhoneAlt,
} from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <>
      <section className="subscription">
        <div className="subscription-c1">
          <span>Become an Auronix Distribution Partner</span>
          <span>ANNUAL CONTRACTS, VOLUME PRICING & TECHNICAL SUPPORT</span>
        </div>
        <div className="subscription-c2">
          <div>
            <input type="email" name="" placeholder="Enter Your Business Email" id="" />
            <button type="submit">Get Quote</button>
          </div>
        </div>
      </section>
      <section className="footer">
        <div className="footer-main">
          <div className="footer-container">
            <div className="sec aboutus">
              <h2>Auronix Industrial Solutions</h2>
              <p>
                India's trusted B2B partner for industrial hygiene, maintenance
                chemicals, and sanitation systems. Serving hotels, hospitals,
                manufacturing plants, airports, and facility management companies
                since 2010.
              </p>
              <ul className="footer-social">
                <li>
                  <Link to="/" target="_blank" rel="noopener noreferrer">
                    <FaFacebook />
                  </Link>
                </li>
                <li>
                  <Link to="/" target="_blank" rel="noopener noreferrer">
                    <FaTwitter />
                  </Link>
                </li>
                <li>
                  <Link to="/" target="_blank" rel="noopener noreferrer">
                    <FaInstagram />
                  </Link>
                </li>
                <li>
                  <Link to="/" target="_blank" rel="noopener noreferrer">
                    <FaYoutube />
                  </Link>
                </li>
              </ul>
            </div>
            <div className="sec quicklinks">
              <h2>Solutions</h2>
              <ul>
                <li>
                  <Link to="/products" rel="noopener noreferrer">
                    Professional Hygiene
                  </Link>
                </li>
                <li>
                  <Link to="/products" rel="noopener noreferrer">
                    Industrial Maintenance
                  </Link>
                </li>
                <li>
                  <Link to="/products" rel="noopener noreferrer">
                    Transport & Aviation
                  </Link>
                </li>
                <li>
                  <Link to="/products" rel="noopener noreferrer">
                    Dosing Systems
                  </Link>
                </li>
              </ul>
            </div>
            <div className="sec quicklinks">
              <h2>Resources</h2>
              <ul>
                <li>
                  <Link to="/" rel="noopener noreferrer">
                    Safety Data Sheets
                  </Link>
                </li>
                <li>
                  <Link to="/" rel="noopener noreferrer">
                    Technical Documents
                  </Link>
                </li>
                <li>
                  <Link to="/" rel="noopener noreferrer">
                    Compliance & Certifications
                  </Link>
                </li>
                <li>
                  <Link to="/contact" rel="noopener noreferrer">
                    Request a Quote
                  </Link>
                </li>
              </ul>
            </div>
            <div className="sec contact">
              <h2>Corporate Office</h2>
              <ul className="footer-info">
                <li>
                  <span>
                    <FaPhoneAlt />
                  </span>
                  <p>
                    <Link to="tel:+911234567890">+91 123 456 7890</Link>
                  </p>
                </li>
                <li>
                  <span>
                    <IoIosMail />
                  </span>
                  <p>
                    <Link to="mailto:sales@auronix.com">
                      sales@auronix.com
                    </Link>
                  </p>
                </li>
              </ul>
            </div>
          </div>
          <div className="copyrightText">
            <p>Copyright ©{new Date().getFullYear()} Auronix Industrial Solutions Pvt. Ltd.</p>
            <p>
              Made By{" "}
              <Link
                to="https://sumilsuthar.me/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Sumil Suthar
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Footer;
