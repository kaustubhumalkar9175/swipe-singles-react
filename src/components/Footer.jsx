import "./footer.css";
import { Link } from "react-router-dom";

import logo from "../assets/swipe-singles-light-logo.png";
import paymentImg from "../assets/paypal.png"; // single combined image
import googlePlay from "../assets/google-Play.gif";
import appStore from "../assets/app-store-black.gif";

const Footer = () => {
  return (
    <footer className="ss-footer">
      <div className="container">

        {/* TOP FOOTER */}
        <div className="footer-top">

          {/* BRAND */}
          <div className="footer-brand">
            <img src={logo} alt="Swipe Singles" />
            <p>Dating for people who still believe in connection.</p>

            <div className="footer-payments">
              <img src={paymentImg} alt="Payment Methods" />
            </div>
          </div>

          {/* QUICK LINKS – COLUMN 1 */}
          <div className="footer-links">
            <h5>Quick Links:</h5>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/datespace/">Datespace</Link></li>
              <li><Link to="/blog/">Blogs</Link></li>
              <li><Link to="/faq/">FAQ</Link></li>
            </ul>
          </div>

          {/* QUICK LINKS – COLUMN 2 */}
          <div className="footer-links">
            <h5>&nbsp;</h5>
            <ul>
              <li><Link to="/about/">About Us</Link></li>
              <li><Link to="/insights/">Insights</Link></li>
              <li><Link to="/safety/">Safety</Link></li>
              <li><Link to="/support/">Support</Link></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="footer-contact">
            <h5>Contact:</h5>
            <p>
              Dubai Silicon Oasis, DDP,<br />
              Building A1, Dubai,<br />
              United Arab Emirates
            </p>

            <div className="footer-apps">
              <a href="https://play.google.com/store/apps/details?id=com.twinemain.app" target="_blank"><img src={googlePlay} alt="Google Play" /></a>
              <a href=""><img src={appStore} alt="App Store" /></a>
            </div>

            <a
              href="https://www.instagram.com/swipesingles/"
              target="_blank"
              rel="noreferrer"
              className="footer-instagram"
            >
              <i className="fab fa-instagram"></i>
            </a>
          </div>

        </div>

        {/* BOTTOM FOOTER */}
        <div className="footer-bottom">
          <p>© 2026 Swipe Singles</p>

          <ul>
            <li><Link to="/privacy-policy/">Privacy Policy</Link></li>
            <li><Link to="/terms/">Terms & Conditions</Link></li>
            <li><Link to="/support/">Contact Us</Link></li>
            <li>
              <Link to="/child-safety/">
                Child Safety Standards Policy
              </Link>
            </li>
          </ul>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
