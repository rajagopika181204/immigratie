import { useEffect, useState } from "react";
import "../styles/Header.css";
import { FaInstagram, FaFacebookF, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";

const Header = () => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 120);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="navbar-wrapper">

      {/* ===== ROW 1 ===== */}
      <div className="row-one">

        {/* Line 1 */}
        <div className="row-one-top">
          <span>
            <FaEnvelope className="info-icon" />
            info@nimmigrate.com
          </span>

          <span>
            <FaMapMarkerAlt className="info-icon" />
            Chennai, India
          </span>

          <span>
            <FaClock className="info-icon" />
            Mon – Sat: 9AM – 6PM
          </span>
        </div>

        {/* Line 2 */}
        <div className="row-one-bottom">
          <div className="center-group">

            {/* Social Icons */}
            <div className="social-icons">
              <a href="https://instagram.com/yourpage" target="_blank" rel="noopener noreferrer">
                <FaInstagram size={25} />
              </a>
              <a href="https://facebook.com/yourpage" target="_blank" rel="noopener noreferrer">
                <FaFacebookF size={25} />
              </a>
              <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer">
                <FaWhatsapp size={25} />
              </a>
            </div>

            {/* Search */}
            <div className="search-box">
              <input type="text" placeholder="Search" />
            </div>

          </div>
        </div>
      </div>

      {/* ===== ROW 2 (MAIN HEADER) ===== */}
      <nav className={`row-two ${isSticky ? "sticky" : ""}`}>
        <div className="logo">
          <img src="https://n-immigrate.vercel.app/assets/images/logo.png" alt="N-Immigrate" className="logo-img" />
        </div>

        <ul className="nav-links">
          <li>Home</li>
          <li>About</li>
          <li>Coaching</li>
          <li>Countries</li>
          <li>Visa</li>
          <li>Blog</li>
          <li>Contact</li>
        </ul>
      </nav>


    </header>
  );
};

export default Header;