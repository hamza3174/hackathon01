import { Col, Row } from "antd";
import React from "react";
import { Link } from "react-router-dom";

const Support = () => {
  return (
    <div className="container my-5">
      <Row gutter={[24, 24]} align="stretch">
        {/* Left Image */}
        <Col xs={24} md={12}>
          <img
            src="https://preview.colorlib.com/theme/chariter/assets/img/gallery/about.jpg.webp"
            alt="About us"
            className="img-fluid rounded w-100 h-100"
            style={{ objectFit: "cover" }}
          />
        </Col>

        {/* Right Content */}
        <Col xs={24} md={12} className="d-flex">
          <div className="d-flex flex-column justify-content-between h-100">
            <div>
              <h1 className="fw-bold">Who we are?</h1>
              <p className="fw-semibold fs-4">
                Sedac odio aliquet, fringilla odio eget, tincidunt nunc. 
                Duis aliquet pulvinar ante tempor etiam lacus eros 
            </p>
            <p className="fs-4">
                The legal definition of a charitable organization (and of
                charity) 
                varies between countries and in some instances regions of the
                country. 
                The regulation, the tax treatment, and the way in which charity{" "}
                
                law affects charitable organizations also vary.
              </p>
            </div>
            <Link className="donate-btn btn btn-sm px-4 py-2 text-white mt-3 align-self-start" to="/about">
              Learn More
            </Link>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default Support;
