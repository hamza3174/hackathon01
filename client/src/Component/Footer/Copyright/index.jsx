import { Col, Row } from "antd";
import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaPhoneAlt } from "react-icons/fa";
import { FaInstagram, FaLocationDot } from "react-icons/fa6";

const Copyright = () => {
  return (
    <div className="Contant-section text-light">
      <Row gutter={[24, 24]}>
        {/* Logo + About */}
        <Col xs={24} sm={12} md={12} lg={6}>
          <div>
            <p className="footer-logo-text mt-3">
              It helps designers plan out where <br /> the content will sit, the
              content <br /> to be written and approved.
            </p>
          </div>
          <div className="d-flex gap-4 mt-4 justify-content-center justify-content-lg-start">
            <FaFacebookF className="footer-logo" />
            <FaTwitter className="footer-logo" />
            <FaLinkedinIn className="footer-logo" />
            <FaInstagram className="footer-logo" />
          </div>
        </Col>

        {/* Services */}
        <Col xs={24} sm={12} md={12} lg={6}>
          <div>
            <h2>Services</h2>
            <ul className="footer-ul">
              <li>Log In</li>
              <li>Wishlist</li>
              <li>Return Policy</li>
              <li>Privacy Policy</li>
              <li>Shopping FAQS</li>
            </ul>
          </div>
        </Col>

        {/* Company */}
        <Col xs={24} sm={12} md={12} lg={6}>
          <div>
            <h2>Company</h2>
            <ul className="footer-ul">
              <li>Home</li>
              <li>About us</li>
              <li>Pages</li>
              <li>Blog</li>
              <li>Contact us</li>
            </ul>
          </div>
        </Col>

        {/* Contact Info */}
        <Col xs={24} sm={12} md={12} lg={6}>
          <div>
            <h2>Contact</h2>
            <p className="footer-address-text mt-4">
              4517 Washington Ave.
              <br /> Manchester, Kentucky 39495
            </p>

            <div className="d-flex gap-3">
              <FaLocationDot className="footer-logo" />
              <p className="footer-time text-light">711-2880 Nulla St.</p>
            </div>

            <div className="footer-info-item d-flex align-items-start footer-info mt-3">
              <div className="footer-info-icon mr-20">
                <span>
                  <FaPhoneAlt className="footer-logo mt-2" />
                </span>
              </div>
              <div className="footer-info-text">
                <a className="footer-number" href="#">
                  +964 742 44 763
                </a>
                <p className="footer-time">Mon - Sat: 9 AM - 5 PM</p>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default Copyright;
