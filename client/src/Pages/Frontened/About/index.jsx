import React from "react";
import { Row, Col, Typography } from "antd";
import { FaHandHoldingHeart } from "react-icons/fa";
import { MdOutlineSupportAgent } from "react-icons/md";
import { TbWhirl } from "react-icons/tb";
import { LiaWhmcs } from "react-icons/lia";

const { Title, Paragraph } = Typography;

const About = () => {
  return (
    <div>
      {/* Banner Image */}
      <div className="">
        <Row>
          <Col span={24}>
            <img
              className="img-fluid"
              src="https://img.freepik.com/free-photo/plant-hands-person-created-with-help-generative-ai-technology_185193-162706.jpg"
              alt="Banner"
              style={{ width: "100%", borderRadius: "8px" }}
            />
          </Col>
        </Row>
      </div>

      {/* About Content */}
      <div className="container my-5">
        <Row gutter={[24, 24]} align="middle">
          <Col xs={24} md={12}>
            <img
              src="https://demo.ovathemewp.com/charihope/wp-content/uploads/2019/05/about_us_img.png"
              alt="About Us"
              style={{ width: "100%", borderRadius: "8px" }}
            />
          </Col>

          <Col xs={24} md={12}>
            <Title level={1}>About Us</Title>
            <Paragraph style={{ fontSize: "18px" }}>
              <span>
                Turpis cursus in hac habitasse platea dictumst iaculis urna id
                volutpat lacus.
              </span>
              <br />
              <span>
                Sit amet risus nullam eget felis eget nunc. Et ligula ullamcor
                malesuada proin libero nunc consequat interdum. Tortor aliquam
                nulla facilisi cras fermentum diam sollicitudin tempor. Feugiat
                in fermentum posuere urna nec tincidunt praesent semper.
                Molestie nunc non blandit massa enim nec dui. Lectus arcu
                bibendum at varius vel pharetra vel turpis nunc.
              </span>
            </Paragraph>
          </Col>
        </Row>
      </div>

      {/* Mission / Program / Support / Volunteer */}
      <div className="container mt-5" style={{ color: "#646060ff" }}>
        <Row gutter={[24, 24]} justify="center">
          <Col xs={24} sm={12} md={6}>
            <div className="text-center">
              <FaHandHoldingHeart
                className="text-dark"
                style={{ fontSize: "clamp(2rem, 6vw, 100px)" }}
              />
              <Paragraph className="fw-bold fs-4">Our Mission</Paragraph>
            </div>
          </Col>

          <Col xs={24} sm={12} md={6}>
            <div className="text-center">
              <MdOutlineSupportAgent
                className="text-dark"
                style={{ fontSize: "clamp(2rem, 6vw, 100px)" }}
              />
              <Paragraph className="fw-bold fs-4">Our Program</Paragraph>
            </div>
          </Col>

          <Col xs={24} sm={12} md={6}>
            <div className="text-center">
              <TbWhirl
                className="text-dark"
                style={{ fontSize: "clamp(2rem, 6vw, 100px)" }}
              />
              <Paragraph className="fw-bold fs-4">Support 24/7</Paragraph>
            </div>
          </Col>

          <Col xs={24} sm={12} md={6}>
            <div className="text-center">
              <LiaWhmcs
                className="text-dark"
                style={{ fontSize: "clamp(2rem, 6vw, 100px)" }}
              />
              <Paragraph className="fw-bold fs-4">Become Volunteer</Paragraph>
            </div>
          </Col>
        </Row>
      </div>

<div className="container my-5 section-padding">
  <Row gutter={[24, 24]} align="middle">
    {/* Left Column */}
    <Col xs={24} md={12}>
      <div>
        <h1>Join with Us</h1>
        <p>
          The legal definition of a charitable <br /> organization (and of
          charity) varies between <br /> countries and in some instances regions
          of <br /> the country. The regulation, the tax treatment, and the way.
        </p>
        <button className="donate-btn btn btn-sm px-4 py-2 text-white">
          Join Now
        </button>
      </div>
    </Col>

    {/* Right Column */}
    <Col xs={24} md={12}>
      <div className="d-flex gap-3">
        <img
          src="https://preview.colorlib.com/theme/chariter/assets/img/gallery/joining1.jpg.webp"
          alt="Join 1"
          className="rounded"
          style={{ width: "60%", height: "auto" }}
        />
        <img
          src="https://preview.colorlib.com/theme/chariter/assets/img/gallery/joining2.jpg.webp"
          alt="Join 2"
          className="rounded"
          style={{ width: "50%", height: "auto" }}
        />
      </div>
    </Col>
  </Row>
</div>


    
    </div>
  );
};

export default About;
