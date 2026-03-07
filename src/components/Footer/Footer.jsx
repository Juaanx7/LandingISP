import "./Footer.scss";
import { HiOutlineMapPin, HiOutlinePhone, HiOutlineEnvelope } from "react-icons/hi2";

function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer__container">
        <div className="footer__brand">
          <div className="footer__logo">
            <span className="footer__logo-icon">📡</span>
            <span className="footer__logo-text">VelocNet</span>
          </div>

          <p>
            Next-generation fiber connectivity for homes and businesses across
            Argentina. Fast, stable and built for modern digital life.
          </p>
        </div>

        <div className="footer__links">
          <h4>Navigation</h4>
          <a href="#plans">Plans</a>
          <a href="#coverage">Coverage</a>
          <a href="#support">Support</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer__links">
          <h4>Company</h4>
          <a href="#about">About us</a>
          <a href="#plans">Pricing</a>
          <a href="#contact">Get started</a>
        </div>

        <div className="footer__contact">
          <h4>Contact</h4>

          <div className="footer__contact-item">
            <HiOutlineMapPin />
            <span>San Marcos Sierras, Córdoba</span>
          </div>

          <div className="footer__contact-item">
            <HiOutlinePhone />
            <span>+54 3549 000000</span>
          </div>

          <div className="footer__contact-item">
            <HiOutlineEnvelope />
            <span>info@velocnet.com</span>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© 2026 VelocNet. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;