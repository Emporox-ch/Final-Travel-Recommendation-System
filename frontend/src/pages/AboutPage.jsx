import React from 'react';
import { Container, Row, Col } from 'reactstrap';
import CommonServices from '../shared/CommonServices';

const AboutPage = () => {
  return (
    <>
      <CommonServices title="About Us" />

      <section className="pt-5">
        <Container>
          <Row>
            <Col lg="6" md="6">
              <img
                src="/tour-images/tour-img01.jpg"
                alt="About us"
                className="w-100 rounded-4 shadow"
              />
            </Col>

            <Col lg="6" md="6">
              <h2 className="mb-4">Who We Are</h2>
              <p>
                Welcome to our Tour Management System! We specialize in creating unforgettable travel experiences tailored to your preferences.
                Whether you're looking for solo adventures, family vacations, or group tours — we’ve got you covered.
              </p>
              <p>
                Our mission is to connect you with the world through personalized, high-quality tours. With experienced guides, trusted partners,
                and seamless booking, your journey is in safe hands.
              </p>

              <ul style={{ paddingLeft: '1.2rem' }}>
                <li>✅ 1000+ happy travelers</li>
                <li>✅ Verified and trusted tour operators</li>
                <li>✅ Personalized recommendations</li>
                <li>✅ 24/7 customer support</li>
              </ul>
            </Col>
          </Row>

          <Row className="mt-5">
            <Col lg="12" className="text-center">
              <h3 className="mb-3">Our Vision</h3>
              <p className="w-75 mx-auto">
                To be the most customer-centric tour platform that empowers travelers with smart recommendations and smooth planning.
              </p>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default AboutPage;
