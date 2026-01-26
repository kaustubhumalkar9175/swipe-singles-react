import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./header.css";

import logoLight from "../assets/swipe-singles-light-logo.png";
import logoDark from "../assets/swipe-singles-dark-logo.png";

const Header = () => {
  const location = useLocation();
  const lightLogoOnlyPages = ["/faq/"];
  const isLightOnlyPage = lightLogoOnlyPages.includes(location.pathname);

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header id="ss-header" className={scrolled ? "scrolled" : ""}>
      <div className="container">
        <div className="ss-nav-wrapper">

          {/* LOGO */}
          <div className="ss-logo">
            <Link to="/">
              <img
                src={
                  isLightOnlyPage
                    ? logoLight
                    : scrolled
                      ? logoLight
                      : logoDark
                }
                alt="Swipe Singles"
              />
            </Link>
          </div>


          {/* NAVIGATION */}
          <nav className={`ss-navigation ${menuOpen ? "active" : ""}`}>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about/">About Us</Link></li>
              <li><Link to="/datespace/">Datespace</Link></li>

              {/* DROPDOWN */}
              <li className="dropdown">
                <span className="dropdown-toggle">
                  Resources <i className="fas fa-chevron-down"></i>
                </span>
                <ul className="dropdown-menu">
                  <li><Link to="/blog/">Blogs</Link></li>
                  <li><Link to="/insights/">Insights</Link></li>
                  <li><Link to="/faq/">FAQs</Link></li>
                </ul>
              </li>

              <li><Link to="/safety/">Safety</Link></li>
              <li><Link to="/support/">Support</Link></li>
            </ul>
          </nav>

          {/* RIGHT ICONS */}
          <div className="ss-nav-btns">

            {/* INSTAGRAM (EXTERNAL – keep <a>) */}
            <a
              href="https://www.instagram.com/swipesingles/"
              target="_blank"
              rel="noreferrer"
              className="ss-instagram"
            >
              <i className="fab fa-instagram"></i>
            </a>

            {/* HAMBURGER (MOBILE) */}
            <div
              className="ss-menu-icon"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <i className={menuOpen ? "fas fa-times" : "fas fa-bars"}></i>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;
