
import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Accordion } from "react-bootstrap";
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Sup() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);

 return (
      <>
        {/* Navbar */}


   <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: '#003636' }}
  data-aos="fade-right"
>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        SOUNDIFY
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-white d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/shop" className="nav-link text-white d-flex align-items-center">Our Shop</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/about" className="nav-link text-white d-flex align-items-center">About Us</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-white d-flex align-items-center">Get in Touch</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/blog" className="nav-link text-white d-flex align-items-center">Blog</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/sup" className="nav-link text-white d-flex align-items-center">Help & Support</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/signin" className="nav-link text-white d-flex align-items-center">Get Started</Link>
        </li>

        {/* Search Bar */}
        <li className="nav-item mx-2 mb-3">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        {/* Cart Icon */}
        <li className="nav-item mx-2 mb-3">
          <Link
            to="/cart"
            className="btn btn-warning fw-bold d-flex align-items-center"
            style={{ fontSize: "1.2rem" }}
          >
            🛒
          </Link>
        </li>

        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
<div className="bg-dark text-light py-5">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="fw-bold text-uppercase text-warning">Help & Support</h2>
          <p className="lead mt-3 text-light">
            We’re here to make sure your experience with{" "}
            <span className="fw-bold text-warning">SOUNDIFY</span> is smooth, simple, and satisfying.
          </p>
        </div>

        {/* Help Categories */}
        <div className="row mb-5" data-aos="fade-up">
          <div className="col-md-4 text-center mb-4">
            <div className="card bg-secondary text-light border-0 shadow-lg p-4 rounded-4 h-100">
              <h5 className="text-warning mb-3">🛒 Orders & Shipping</h5>
              <p>
                Get details about your orders, shipping status, and delivery timelines.
              </p>
            </div>
          </div>
          <div className="col-md-4 text-center mb-4">
            <div className="card bg-secondary text-light border-0 shadow-lg p-4 rounded-4 h-100">
              <h5 className="text-warning mb-3">💳 Payments & Returns</h5>
              <p>
                Learn about accepted payment methods, refunds, and easy return policies.
              </p>
            </div>
          </div>
          <div className="col-md-4 text-center mb-4">
            <div className="card bg-secondary text-light border-0 shadow-lg p-4 rounded-4 h-100">
              <h5 className="text-warning mb-3">🎧 Product Support</h5>
              <p>
                Having trouble with your gear? Find troubleshooting tips and repair options.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-5">
          <h3 className="text-warning fw-bold text-center mb-4">
            Frequently Asked Questions
          </h3>
          <Accordion defaultActiveKey="0" flush>
            <Accordion.Item eventKey="0" className="bg-dark text-light">
              <Accordion.Header>How can I track my order?</Accordion.Header>
              <Accordion.Body className='text-light'>
                Once your order ships, you'll receive a tracking link via email and SMS. 
                You can also check your order status in the “My Orders” section of your account.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="1" className="bg-dark text-light">
              <Accordion.Header>What is your return policy?</Accordion.Header>
              <Accordion.Body className='text-light'>
                We offer a **7-day return policy** on most products. Items must be unused, 
                in original packaging, and accompanied by a valid receipt.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="2" className="bg-dark text-light">
              <Accordion.Header>Do you provide warranty support?</Accordion.Header>
              <Accordion.Body className='text-light'>
                Yes. Most of our products come with a **manufacturer warranty**. 
                Please retain your purchase invoice for warranty claims.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="3" className="bg-dark text-light">
              <Accordion.Header>What payment methods are accepted?</Accordion.Header>
              <Accordion.Body className='text-light'>
                We accept credit/debit cards, UPI, Paytm, Google Pay, and Net Banking.
                EMI options are also available for selected products.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="4" className="bg-dark text-light">
              <Accordion.Header>How can I contact customer support?</Accordion.Header>
              <Accordion.Body className='text-light'>
                You can reach us via the contact form on our website, email us at 
                <strong> support@soundify.com</strong>, or call <strong>+91 9442482810</strong> <br/>
                between 10:00 AM – 8:00 PM, Monday to Saturday.
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </div>

        {/* Support Note */}
        <div className="text-center mt-5" data-aos="zoom-in">
          <p className="lead text-light">
            Still need help? Our friendly support team is just a message away.
          </p>
          <Link to="/contact" className="btn btn-warning fw-bold mt-2">
            Contact Support
          </Link>
        </div>
      </div>
    </div>

    {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               SOUNDIFY
                              </h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Careers</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact Us</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
                <li><a href="#" > Warranty</a></li>
              <li><a href="#" >Categories</a></li>
              <li><a href="#" >Your Account</a></li>
                            <li><a href="#" >Support</a></li>
                            <li><a href="#" >Store Organizers</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>
                            <li><a href="#" >Quality Check</a></li>

            </ul>

            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Stay Updated</h4>
              <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" clasName="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p> Soundify &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default Sup;
  