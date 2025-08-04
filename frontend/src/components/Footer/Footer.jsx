import React from 'react';
import './footer.css'
import { Container, Row, Col, ListGroupItem,ListGroup } from 'reactstrap';
import { Link } from 'react-router-dom';
import logo from '../../assets/images/logo.png';
const quick_links=[
  {
    path:'/gallery',
    display:"Gallery"
  },
  {
    path:'/login',
    display:'Login'
  },
  {
    path:'/register',
    display:'Register'
  },
];
const quick_links2=[
  {
    path:'./home',
    display:'Home'
  },
  {
    path:'/about',
    display:'About'
  },
  {
    path:'./tour',
    display:'Tours'
  },
];
const Footer=() => {
  const year = new Date().getFullYear()

  return(
  <Container>
    <Row>
      <Col lg= '3'>
      <div className="logo">
        <img src={logo} alt="" />
        <p>Book tour with ease</p>

        <div className="social_links d-flex align-items-centter gap-4">
           <span>
            <Link to='#'><i class="ri-youtube-line"></i></Link>
           </span>
           <span>
            <Link to='#'><i class="ri-github-fill"></i></Link>
           </span>
           <span>
            <Link to='#'><i class="ri-facebook-circle-line"></i></Link>
           </span>
           <span>
            <Link to='#'><i class="ri-instagram-line"></i></Link>
           </span>
        </div>
      </div>
      </Col>
      <Col lg='3'>
        <h5 className="footer_link-title">Discover</h5>

        <ListGroup className="footer_quick-links">
          {
            quick_links.map((item,index)=>(
              <ListGroupItem key={index} className='ps-0 border-0'>
                <Link to={item.path}>{item.display}</Link>
              </ListGroupItem>
            ))
          }

        </ListGroup>
      </Col>
      <Col lg='3'>
      <h5 className="footer_link-title">Quick Links</h5>
      <ListGroup className="footer_quick-links">
          {
            quick_links2.map((item,index)=>(
              <ListGroupItem key={index} className='ps-0 border-0'>
                <Link to={item.path}>{item.display}</Link>
              </ListGroupItem>
            ))
          }
          </ListGroup>
      </Col>
      <Col lg='3'>
      <h5 className="footer_link-title">Contact</h5>
      <ListGroup className="footer_quick-links">
          
              <ListGroupItem  className='ps-0 border-0 d-flex align-items-center gap-3'>
                
                <h6>
                  <span className="mb -0 d-flex align-items-center gap-2">
                  <i class="ri-map-pin-line"></i>
                  Address:
                  </span>
                </h6>
                <p className="mb-0">Kawasoti, Nepal</p>
              </ListGroupItem>
              <ListGroupItem  className='ps-0 border-0 d-flex align-items-center gap-3'>
                
                <h6>
                  <span className="mb -0 d-flex align-items-center gap-2">
                  <i class="ri-mail-line"></i>
                  Email:
                  </span>
                </h6>
                <p className="mb-0">amritchapagain007@gmail.com</p>
              </ListGroupItem>
              <ListGroupItem  className='ps-0 border-0 d-flex align-items-center gap-3'>
                
                <h6>
                  <span className="mb -0 d-flex align-items-center gap-2">
                  <i class="ri-phone-fill"></i>
                  Phone:
                  </span>
                </h6>
                <p className="mb-0">+977-9866140634</p>
              </ListGroupItem>
            
          
          </ListGroup>
      </Col>
      <Col lg='12'className="text-center pt-5">
          <p className="copyright">Copyright {year}, design and develop by Amrit Chapagain. All rights reserved.</p>
      </Col>
    </Row>
  </Container>
  );
}

export default Footer

