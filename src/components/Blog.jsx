
import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import image1 from '../assets/images/b1.jpg';
import image2 from '../assets/images/b2.jpg';
import image3 from '../assets/images/b3.jpg';
import image4 from '../assets/images/b4.jpg';
import image5 from '../assets/images/b5.jpg';
import image6 from '../assets/images/b6.jpg';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Blog() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
   const blogs = [
    {
      id: 1,
      title: "Top 5 Studio Headphones for Pure Sound Quality",
      image:
        image1,
      date: "October 7, 2025",
      author: "Admin",
      desc: "Looking for the perfect studio headphones? Explore our top picks that offer incredible clarity, comfort, and balance — whether you're mixing, mastering, or just listening to your favorite tracks.",
    },
    {
      id: 2,
      title: "How to Build the Perfect Home Audio Setup",
      image:
        image2,
      date: "September 28, 2025",
      author: "Audio Expert Team",
      desc: "Transform your living room into a sound paradise! Learn how to choose the right amplifiers, speakers, and cables for an immersive audio experience at home.",
    },
    {
      id: 3,
      title: "Wireless vs Wired: Which Sound System Is Better?",
      image:
        image3,
      date: "September 14, 2025",
      author: "Sound Analyst",
      desc: "We break down the pros and cons of wireless and wired systems so you can make the right choice for your music room, home theatre, or studio setup.",
    },
    {
      id: 4,
      title: "Beginner’s Guide to Studio Microphones",
      image:
        image4,
      date: "August 29, 2025",
      author: "Studio Gear Team",
      desc: "Not sure which microphone suits your voice or instrument? This guide explains dynamic, condenser, and ribbon mics — and how to pick the best one for your sound style.",
    },
    {
      id: 5,
      title: "5 Common Audio Mistakes and How to Avoid Them",
      image:
        image5,
      date: "August 10, 2025",
      author: "Mix Engineer",
      desc: "Avoid poor acoustics, mismatched cables, and incorrect gain levels. We reveal the top audio setup mistakes — and how to fix them for a professional result every time.",
    },
    {
      id: 6,
      title: "Upcoming Trends in Audio Technology for 2026",
      image:
        image6,
      date: "July 30, 2025",
      author: "Tech Insider",
      desc: "Get ready for the future of sound! Explore AI-based mixing tools, 3D immersive audio, and next-gen wireless systems redefining how we listen to and produce sound.",
    },
  ];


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
          <h2 className="fw-bold text-uppercase text-warning">Our Blog</h2>
          <p className="lead mt-3 text-light">
            Explore the latest trends, gear reviews, and expert audio advice from{" "}
            <span className="text-warning fw-bold">SOUNDIFY</span>.  
            Stay inspired, stay tuned.
          </p>
        </div>

        {/* Blog Cards */}
        <div className="row">
          {blogs.map((post) => (
            <div className="col-md-4 mb-4" key={post.id} data-aos="zoom-in">
              <div className="card bg-secondary text-light border-0 shadow-lg rounded-4 h-100">
                <img
                  src={post.image}
                  className="img-fluid rounded-top-4"
                  alt={post.title}
                  style={{ height: "230px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title text-warning fw-bold">
                    {post.title}
                  </h5>
                  <p className="card-text-dark">
                    <i className="bi bi-calendar-date text-dark"></i> {post.date} |{" "}
                    <i className="bi bi-person"></i> {post.author}
                  </p>
                  <p className="card-text">{post.desc}</p>
                  <a href="#" className="btn btn-warning btn-sm fw-bold">
                    Read More
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="text-center mt-5" data-aos="fade-up">
          <h4 className="fw-bold text-warning mb-3">
            🎧 Subscribe for Audio Insights
          </h4>
          <p className="text-light mb-3">
            Join our community of audio lovers and receive expert tips,
            exclusive deals, and product news directly to your inbox.
          </p>
          <form className="d-flex justify-content-center">
            <input
              type="email"
              className="form-control w-50  text-light border-0 me-2"
              placeholder="Enter your email"
              required
            />
            <button type="submit" className="btn btn-warning fw-bold">
              Subscribe
            </button>
          </form>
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
  
  export default Blog;
  