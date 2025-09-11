import React from "react";
import "./Footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-column">
          <h4>UR MICRON</h4>
          <p>
            Premium supplier of soil raw materials. We provide quality soil,
            clay, sand, and other raw materials for construction and
            agriculture.
          </p>
          {/* Add note about raw material here */}
          <p style={{ fontWeight: "bold", marginTop: "1rem" }}>
            Our company provides only one raw material: <br />
            <span style={{ color: "#615dfa" }}>Soda Feldspar Powder</span>
          </p>
        </div>

        <div className="footer-column">
          <h4>PRODUCTS</h4>
          <ul>
            <li>Soda Feldspar Powder</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>CONTACT</h4>
          <ul className="contact-list">
            <li>
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: 0,
                  paddingBottom: "56.25%", // keeps 16:9 ratio
                }}
              >
                <iframe
                  src="https://www.google.com/maps?q=2RH9+863,+Bahadurgadh,+Gujarat+363670&output=embed"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    border: 0,
                  }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps Location"
                ></iframe>
              </div>

            </li>
            {/* <li>
              <span className="icon">✉️</span> info@urmicron.com
            </li> */}
            {/* Two owners' phone numbers */}
            <li>
              <span className="icon">📞</span>
              <a href="tel:+919823244444" className="phone-link">
                Owner 1: +91 98232 44444
              </a>
            </li>
            <li>
              <span className="icon">📞</span>
              <a href="tel:+916353064569" className="phone-link">
                Owner 2: +91 63530 64569
              </a>
            </li>

            <li>
              <span className="icon">📠</span> +91 98232 44444
            </li>
            <li>
              <span className="icon">📠</span> +91 63530 64569
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        ©  {currentYear} Copyright:{" "}
        <a
          href="https://urmicron.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          urmicron.com lav
        </a>
      </div>
    </footer>
  );
}
